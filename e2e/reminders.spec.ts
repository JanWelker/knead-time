import { expect, test, type Page, type Route } from '@playwright/test';
import { openAdjust, openMenu, openRecipe, resetDevice, sheetField } from './helpers';

const RECIPE =
	'v=7&n=6&b=280&h=70&s=3&y=f&t=22&ft=4&fw=265&r=2026-09-05T17%3A00%3A00.000Z&sa=2026-09-04T09%3A00%3A00.000Z';
// Keep the encoder's key order: older reminders stored the exact recipe query.
const DIRECT =
	'r=2026-09-05T19%3A00%3A00.000Z&sa=2026-09-05T09%3A45%3A00.000Z&n=6&b=280&h=70&s=2&y=f&t=22&ft=4';
const STALE = 'The reminders on this device are for an earlier version of this plan.';

const SERVICE = 'https://kneadtime.k8s.wlkr.ch';
const ENDPOINT = 'https://web.push.apple.com/fake-endpoint';
// A 65-byte P-256 point, base64url, as the service serves it.
const VAPID = 'B' + 'A'.repeat(85) + 'Q';

// Reminders are the one thing the app cannot do alone: iOS wakes a service
// worker only for a server-sent push, so the page hands the schedule to the
// reminder service (push/) — and hands it over on an explicit tap, never on
// load. Chromium cannot subscribe to a real push service headlessly and has no
// way to deliver a push, so PushManager is stubbed and the service is answered
// by the test; what this pins is the wiring between them: which requests one
// tap makes, what they carry, and what the plan says afterwards.

interface Seen {
	method: string;
	path: string;
	body: unknown;
}

/** Answer the reminder service locally and record what reached it. */
async function fakeService(page: Page, putStatus = 200) {
	const seen: Seen[] = [];
	await page.route(`${SERVICE}/**`, (route: Route) => {
		const request = route.request();
		const method = request.method();
		const cors = {
			// The page's own origin, whatever port E2E_PORT put the build on.
			'Access-Control-Allow-Origin': request.headers()['origin'] ?? 'http://localhost:4173',
			'Access-Control-Allow-Methods': 'GET, PUT, DELETE',
			'Access-Control-Allow-Headers': 'Content-Type',
			'Content-Type': 'application/json'
		};
		if (method === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
		const url = new URL(request.url());
		const raw = request.postData();
		seen.push({ method, path: url.pathname + url.search, body: raw ? JSON.parse(raw) : null });
		if (method === 'GET') {
			return route.fulfill({
				status: 200,
				headers: cors,
				body: JSON.stringify({ publicKey: VAPID })
			});
		}
		if (method === 'PUT') {
			const reminders = (seen.at(-1)?.body as { reminders: unknown[] }).reminders.length;
			return route.fulfill({
				status: putStatus,
				headers: cors,
				body: JSON.stringify(
					putStatus === 200
						? { scheduled: reminders, dropped: 0, receipt: true }
						: { detail: 'the push service refused this subscription' }
				)
			});
		}
		return route.fulfill({ status: 204, headers: cors });
	});
	return seen;
}

/**
 * A PushManager that hands out one fake subscription per page load, and a
 * Notification that says yes: headless Chromium answers `denied` whatever the
 * context was granted, because it has nowhere to show one.
 */
async function openPlan(page: Page, recipe = RECIPE, { remindersFor = '' } = {}) {
	const device = { endpoint: ENDPOINT, remindersFor };
	await page.addInitScript(({ endpoint, remindersFor }) => {
		Object.defineProperty(Notification, 'permission', { get: () => 'granted' });
		Notification.requestPermission = async () => 'granted';
		const state: { sub: PushSubscription | null; options: unknown } = { sub: null, options: null };
		const fake = () =>
			({
				endpoint,
				toJSON: () => ({ endpoint, keys: { p256dh: 'BFake', auth: 'fake' } }),
				unsubscribe: async () => {
					state.sub = null;
					// Session storage outlives the reload a device reset ends in,
					// where this page's own state does not.
					sessionStorage.setItem('fake-push:unsubscribed', endpoint);
					return true;
				}
			}) as unknown as PushSubscription;
		// The dialog checks the subscription on mount. Seeding it after navigation
		// raced that check in CI: the pending null result erased the old recipe.
		if (remindersFor) {
			state.sub = fake();
			localStorage.setItem('kneadtime:reminders', remindersFor);
		}
		PushManager.prototype.subscribe = async function (options) {
			state.options = options;
			state.sub = fake();
			return state.sub;
		};
		PushManager.prototype.getSubscription = async () => state.sub;
		(window as unknown as { __push: typeof state }).__push = state;
	}, device);
	await openRecipe(page, recipe);
}

async function openDialog(page: Page) {
	await openMenu(page);
	await page.getByRole('menuitem', { name: 'Remind me on this device…' }).click();
	const dialog = page.locator('dialog[open]', {
		has: page.getByRole('heading', { name: 'Step reminders on this device' })
	});
	await expect(dialog).toBeVisible();
	return dialog;
}

function status(page: Page) {
	return page.locator('dialog[open] p[role="status"]');
}

test('one tap asks permission, subscribes and hands the schedule over — and nothing before it', async ({
	page
}) => {
	const seen = await fakeService(page);
	await openPlan(page);
	const dialog = await openDialog(page);
	// Six hands-on steps in a cold no-pre-ferment plan: prep, mix, into the
	// fridge, divide, out of the fridge, bake. Autolyse and the room bulk start
	// on their own and get no reminder.
	await expect(dialog.getByTestId('reminders-summary')).toContainText('6 reminders, the first for');
	expect(seen).toEqual([]);

	await dialog.getByRole('button', { name: 'Set reminders' }).click();
	await expect(status(page)).toHaveText('Reminders set. A test notification is on its way.');

	expect(seen.map((s) => `${s.method} ${s.path}`)).toEqual(['GET /v1/vapid', 'PUT /v1/schedules']);
	const put = seen[1].body as {
		subscription: { endpoint: string; keys: { p256dh: string; auth: string } };
		receipt: { title: string; body: string };
		reminders: { uid: string; at: string; title: string; body: string }[];
	};
	expect(put.subscription).toEqual({ endpoint: ENDPOINT, keys: { p256dh: 'BFake', auth: 'fake' } });
	expect(put.receipt.title).toBe('Reminders set');
	expect(put.reminders.map((r) => r.uid)).toEqual([
		'prep',
		'mix',
		'bulk-cold',
		'divide',
		'final-proof',
		'ready'
	]);
	expect(put.reminders[0].title).toBe('Weigh & prep');
	// The time first, then the weights, then the method, in the page's locale.
	expect(put.reminders[0].body).toMatch(/^09:00 AM · 970 g Flour, 679 g Water · Weigh/);
	expect(put.reminders[0].body.length).toBeLessThanOrEqual(240);
	for (const r of put.reminders) expect(new Date(r.at).toISOString()).toBe(r.at);

	// The subscription was taken with the served key, as a raw 65-byte point.
	const options = await page.evaluate(() => {
		const { options } = (window as unknown as { __push: { options: PushSubscriptionOptionsInit } })
			.__push;
		return {
			userVisibleOnly: options.userVisibleOnly,
			keyLength: (options.applicationServerKey as Uint8Array).byteLength
		};
	});
	expect(options).toEqual({ userVisibleOnly: true, keyLength: 65 });

	// The plan the reminders were set for is remembered on the device.
	expect(await page.evaluate(() => localStorage.getItem('kneadtime:reminders'))).toBe(
		new URL(page.url()).search.slice(1)
	);
	await expect(dialog.getByRole('button', { name: 'Update reminders' })).toBeVisible();
	await expect(dialog.getByRole('button', { name: 'Turn off' })).toBeVisible();
});

test('editing the plan flags the reminders as stale until they are updated', async ({ page }) => {
	const seen = await fakeService(page);
	await openPlan(page);
	const dialog = await openDialog(page);
	await dialog.getByRole('button', { name: 'Set reminders' }).click();
	await expect(status(page)).toContainText('Reminders set');
	await dialog.getByRole('button', { name: 'Close' }).click();

	const notice = page.getByText(STALE);
	await expect(notice).toHaveCount(0);

	await openAdjust(page);
	await sheetField(page, 'Pizzas').fill('7');
	await page.getByRole('button', { name: 'Done', exact: true }).click();
	await expect(notice).toBeVisible();
	// Only the tap talks to the service: an edit does not.
	expect(seen).toHaveLength(2);

	await page.getByRole('button', { name: 'Update reminders' }).click();
	await page.locator('dialog[open]').getByRole('button', { name: 'Update reminders' }).click();
	await expect(status(page)).toContainText('Reminders set');
	await expect(notice).toHaveCount(0);
	// A returning device sends no second GET: the browser still holds the subscription.
	expect(seen.map((s) => `${s.method} ${s.path}`)).toEqual([
		'GET /v1/vapid',
		'PUT /v1/schedules',
		'PUT /v1/schedules'
	]);
});

for (const version of [7, 8, 9]) {
	test(`v${version} reminders warn about a new yeast dose only after opting in`, async ({
		page
	}) => {
		// Comparing the whole query made a version bump alone look like an edit.
		// Keep v8's no-fridge choice in its original position in the fingerprint.
		const seen = await fakeService(page);
		const previous = `v=${version}&${DIRECT}${version === 8 ? '&nf=1' : ''}`;
		await openPlan(page, previous, { remindersFor: previous });
		await expect
			.poll(() => new URL(page.url()).search.slice(1))
			.toBe(previous.replace(`v=${version}`, 'v=10').replace('&s=2&', '&s=2&sm=0&'));
		const dialog = await openDialog(page);
		await expect(dialog.getByRole('button', { name: 'Update reminders' })).toBeVisible();
		expect(await page.evaluate(() => localStorage.getItem('kneadtime:reminders'))).toBe(previous);
		await dialog.getByRole('button', { name: 'Close' }).click();
		const notice = page.getByText(STALE);
		await expect(notice).toHaveCount(0);

		const form = await openAdjust(page);
		await form.getByRole('checkbox', { name: /Adjust yeast for salt/ }).check();
		await page.keyboard.press('Escape');
		await expect(notice).toBeVisible();
		expect(seen).toEqual([]);
		await page.getByRole('button', { name: 'Update reminders' }).click();
		await dialog.getByRole('button', { name: 'Update reminders' }).click();
		await expect(status(page)).toContainText('Reminders set');
		await expect(notice).toHaveCount(0);
		expect(seen.map((request) => request.method)).toEqual(['PUT']);
		const put = seen[0].body as { reminders: { uid: string; body: string }[] };
		expect(put.reminders.find((r) => r.uid === 'mix')?.body).toContain('1.84 g Fresh yeast');
	});
}

test('v9 reminders with salt adjustment still match the new default dose', async ({ page }) => {
	// Opening a v10 link that leaves sm to the default must restore the same
	// dose as an explicit v9 opt-in. Only a real edit should flag reminders.
	const seen = await fakeService(page);
	const previous = `v=9&${DIRECT.replace('&s=2&', '&s=2&sm=1&')}`;
	await openPlan(page, `v=10&${DIRECT}`, { remindersFor: previous });
	const dialog = await openDialog(page);
	await expect(dialog.getByRole('button', { name: 'Update reminders' })).toBeVisible();
	await dialog.getByRole('button', { name: 'Close' }).click();
	const notice = page.getByText(STALE);
	await expect(notice).toHaveCount(0);
	const form = await openAdjust(page);
	await form.getByRole('checkbox', { name: /Adjust yeast for salt/ }).uncheck();
	await page.keyboard.press('Escape');
	await expect(notice).toBeVisible();
	expect(seen).toEqual([]);
});

test('an adjusted link warns about the previous yeast dose before opening the reminder dialog', async ({
	page
}) => {
	// Opening the dialog checks the subscription again and could mask a lost
	// fingerprint on the first check. A returning baker must see the warning on load.
	const seen = await fakeService(page);
	await openPlan(page, `v=9&${DIRECT}&sm=1`, { remindersFor: `v=8&${DIRECT}` });
	const notice = page.getByText(STALE);
	await expect(notice).toBeVisible();
	const form = await openAdjust(page);
	await form.getByRole('checkbox', { name: /Adjust yeast for salt/ }).uncheck();
	await page.keyboard.press('Escape');
	await expect(form).toBeHidden();
	await expect(notice).toHaveCount(0);
	expect(seen).toEqual([]);
});

test('turning reminders off forgets the device on the service and in the browser', async ({
	page
}) => {
	const seen = await fakeService(page);
	await openPlan(page);
	const dialog = await openDialog(page);
	await dialog.getByRole('button', { name: 'Set reminders' }).click();
	await expect(status(page)).toContainText('Reminders set');

	await dialog.getByRole('button', { name: 'Turn off' }).click();
	await expect(status(page)).toHaveText('Reminders turned off.');
	expect(seen.at(-1)).toEqual({
		method: 'DELETE',
		path: `/v1/schedules?endpoint=${encodeURIComponent(ENDPOINT)}`,
		body: null
	});
	await expect(dialog.getByRole('button', { name: 'Turn off' })).toHaveCount(0);
	await expect(dialog.getByRole('button', { name: 'Set reminders' })).toBeVisible();
	expect(await page.evaluate(() => localStorage.getItem('kneadtime:reminders'))).toBeNull();
	expect(
		await page.evaluate(() => (window as unknown as { __push: { sub: unknown } }).__push.sub)
	).toBeNull();
});

test('a subscription the browser dropped is reported, not pretended', async ({ page }) => {
	await fakeService(page);
	await openPlan(page);
	const dialog = await openDialog(page);
	await dialog.getByRole('button', { name: 'Set reminders' }).click();
	await expect(status(page)).toContainText('Reminders set');

	// A reload is what iOS does to the subscription when the icon leaves the
	// Home Screen: the fake PushManager starts empty, the fingerprint is still stored.
	await page.reload();
	await openDialog(page);
	await expect(status(page)).toContainText('This browser has dropped its subscription');
	expect(await page.evaluate(() => localStorage.getItem('kneadtime:reminders'))).toBeNull();
	await expect(
		page.locator('dialog[open]').getByRole('button', { name: 'Set reminders' })
	).toBeVisible();
});

test('a refusal from the service names its reason through the locale', async ({ page }) => {
	await fakeService(page, 410);
	await openPlan(page);
	const dialog = await openDialog(page);
	await dialog.getByRole('button', { name: 'Set reminders' }).click();
	await expect(status(page)).toHaveText(
		'Could not set reminders: the push service refused this subscription'
	);
	// 410 means the browser's copy is dead too: it is dropped, so the next tap subscribes afresh.
	expect(
		await page.evaluate(() => (window as unknown as { __push: { sub: unknown } }).__push.sub)
	).toBeNull();
	await expect(dialog.getByRole('button', { name: 'Set reminders' })).toBeVisible();
});

test('the menu item waits for a plan that is feasible', async ({ page }) => {
	// A zero-length window: nothing to remind anyone of.
	await openPlan(
		page,
		'v=7&n=6&b=280&h=70&s=3&y=f&t=22&ft=4&fw=265&r=2026-09-05T17%3A00%3A00.000Z&sa=2026-09-05T17%3A00%3A00.000Z'
	);
	await openMenu(page);
	await expect(page.getByRole('menuitem', { name: 'Remind me on this device…' })).toBeDisabled();
});

test('the schedule wears a "Remind me" plaque that opens the same dialog', async ({ page }) => {
	// The menu item was the only way in, one press behind a summary on the far
	// side of the page from the steps it acts on. The plaque sits on the
	// schedule's own band, the way "Round numbers" sits on the ticket's.
	await openPlan(page);
	const schedule = page.locator('section.card-loud').filter({ hasText: 'Schedule' });
	const plaque = schedule.locator('.card-header').getByRole('button', { name: 'Remind me' });
	await expect(plaque).toBeEnabled();
	await plaque.click();
	const dialog = page.locator('dialog[open]', {
		has: page.getByRole('heading', { name: 'Step reminders on this device' })
	});
	await expect(dialog).toBeVisible();
	await expect(dialog.getByTestId('reminders-summary')).toContainText('6 reminders, the first for');
});

test('the schedule plaque waits for a feasible plan like the menu item', async ({ page }) => {
	await openPlan(
		page,
		'v=7&n=6&b=280&h=70&s=3&y=f&t=22&ft=4&fw=265&r=2026-09-05T17%3A00%3A00.000Z&sa=2026-09-05T17%3A00%3A00.000Z'
	);
	await expect(page.getByRole('button', { name: 'Remind me', exact: true })).toBeDisabled();
});

// A device reset (issue #469) has to forget the reminders on the service too:
// clearing the stored fingerprint alone leaves the schedule there, and the
// service keeps sending. It is the one request the reset makes, and only
// because the user tapped it — the same footing as "Remind me".
test('a device reset drops the schedule on the service and unsubscribes the browser', async ({
	page
}) => {
	const seen = await fakeService(page);
	await openPlan(page);
	const dialog = await openDialog(page);
	await dialog.getByRole('button', { name: 'Set reminders' }).click();
	await expect(status(page)).toContainText('Reminders set');
	await dialog.getByRole('button', { name: 'Close' }).click();

	await resetDevice(page);

	expect(seen.map((s) => `${s.method} ${s.path}`)).toEqual([
		'GET /v1/vapid',
		'PUT /v1/schedules',
		`DELETE /v1/schedules?endpoint=${encodeURIComponent(ENDPOINT)}`
	]);
	expect(await page.evaluate(() => sessionStorage.getItem('fake-push:unsubscribed'))).toBe(
		ENDPOINT
	);
	expect(await page.evaluate(() => localStorage.getItem('kneadtime:reminders'))).toBeNull();
});

test('a device reset on a device without reminders makes no request at all', async ({ page }) => {
	const seen = await fakeService(page);
	await openPlan(page);
	await resetDevice(page);
	expect(seen).toEqual([]);
});
