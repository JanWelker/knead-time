import { readFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';
import {
	chooseInMenu,
	dateField,
	openAdjust,
	openForm,
	openLibrary,
	openMenu,
	openRecipe,
	region,
	sheet,
	sheetField,
	timeField,
	waitForHydration
} from './helpers';

// A 9 h 15 min window leaves exactly eight hours of fermentation at 22 °C.
// At the default 3% salt either setting would give the same yeast dose.
const DIRECT = 'n=6&b=280&h=70&y=f&t=22&sa=2026-09-05T09:45:00Z&r=2026-09-05T19:00:00Z';
const ADJUSTED = `v=10&${DIRECT}&s=2`;
const checkbox = (page: Page) =>
	sheet(page).getByRole('checkbox', { name: 'Adjust yeast for salt', exact: true });
const status = (page: Page) =>
	sheet(page).locator('#salt-adjustment-description').getByRole('status');
const yeast = (page: Page) =>
	region(page, 'Ingredients')
		.getByRole('row', { name: /Fresh yeast/ })
		.getByRole('cell');

test('a fresh recipe adjusts the yeast as soon as it qualifies, without touching the checkbox', async ({
	page
}) => {
	// Start without a query: a v10 link would exercise the decoder instead of the form defaults.
	await openRecipe(page);
	await page.getByRole('button', { name: 'Skip to the plan' }).click();
	const ticket = region(page, 'Ingredients');
	await expect(ticket).not.toContainText('Salt adjustment');
	const form = await openAdjust(page);
	await form.getByRole('button', { name: 'All options', exact: true }).click();
	await expect(checkbox(page)).toBeChecked();
	await expect(status(page)).toContainText('Salt adjustment paused');
	await dateField(page, 'start').fill('2026-09-02');
	await timeField(page, 'start').fill('09:45');
	await sheetField(page, 'Salt (% of flour)').fill('2');
	await expect(status(page)).toHaveText('Salt adjustment: 1.84 g of yeast.');
	await page.keyboard.press('Escape');
	await expect(yeast(page)).toHaveText('1.84 g');
	await expect(ticket).toContainText('Salt adjustment: 1.84 g of yeast.');
	const query = new URL(page.url()).searchParams;
	expect(query.get('v')).toBe('10');
	expect(query.getAll('sm')).toEqual(['1']);
});

test('turning salt adjustment off survives a reload and a return to the last recipe', async ({
	page
}) => {
	await openForm(page, ADJUSTED);
	await expect(checkbox(page)).toBeChecked();
	await checkbox(page).uncheck();
	await expect(page).toHaveURL(/[?&]sm=0&/);
	await page.reload();
	await waitForHydration(page);
	await expect(yeast(page)).toHaveText('1.95 g');
	// Returning without a link restores recipe memory in the default simple view.
	await page.goto('/');
	await waitForHydration(page);
	const form = await openAdjust(page);
	await form.getByRole('button', { name: 'All options', exact: true }).click();
	await expect(checkbox(page)).not.toBeChecked();
	await expect(sheetField(page, 'Salt (% of flour)')).toHaveValue('2');
});

test('returning to a v9 recipe without sm keeps the original dose in memory and in the recipe book', async ({
	page
}) => {
	// In v9 omitting sm meant off. Restoring the form defaults for a missing
	// setting would silently adjust old doughs the next time the baker uses them.
	const previous = `v=9&${DIRECT}&s=2`;
	await page.addInitScript((search) => {
		localStorage.setItem('kneadtime:lastRecipe', search);
		localStorage.setItem(
			'kneadtime:recipes',
			JSON.stringify([{ name: 'Saturday', search, savedAt: '2026-08-31T09:00:00Z' }])
		);
	}, previous);
	await openRecipe(page);
	await expect(page).toHaveURL(/[?&]sm=0&/);
	// Memory discards stale dates. Restore the original window to compare grams.
	const form = await openAdjust(page);
	await form.getByRole('button', { name: 'All options', exact: true }).click();
	await expect(checkbox(page)).not.toBeChecked();
	await dateField(page, 'start').fill('2026-09-02');
	await timeField(page, 'start').fill('09:45');
	await page.keyboard.press('Escape');
	await expect(yeast(page)).toHaveText('1.95 g');

	await openLibrary(page);
	await region(page, 'My recipes').getByRole('link', { name: 'Open', exact: true }).click();
	await waitForHydration(page);
	await expect(page).toHaveURL(/[?&]sm=0&/);
	await expect(yeast(page)).toHaveText('1.95 g');
});

test('a 3% dough keeps the same dose without an adjustment note on the ticket or printout', async ({
	page
}) => {
	// The neutral factor is the most common recipe. A note here would suggest the dose changed.
	const query = `v=10&${DIRECT}&s=3`;
	await openRecipe(page, query);
	await expect(yeast(page)).toHaveText('1.94 g');
	await expect(region(page, 'Ingredients')).not.toContainText('Salt adjustment');
	await page.addInitScript(() => {
		window.print = () => {};
	});
	await page.goto(`/print/en?${query}`);
	await expect(page.locator('.printpage-ingredients')).toContainText('1.94 g');
	await expect(page.locator('.printpage-header')).not.toContainText('Salt adjustment');
});

test('a v8 recipe ignores sm=1 and opting in changes the yeast dose without moving a step', async ({
	page
}) => {
	// v8 already understood nf=1, but predated the salt adjustment.
	await openRecipe(page, `v=8&${DIRECT}&s=2&md=b&nf=1&sm=1`);
	await expect(yeast(page)).toHaveText('1.95 g');
	const times = region(page, 'Schedule').locator('ol > li > div:nth-child(2)');
	const expectedTimes = [
		'09:45 AM',
		'10:00 AM',
		'10:30 AM',
		'10:45 AM',
		'05:15 PM',
		'05:30 PM',
		'07:00 PM'
	];
	await expect(times).toHaveText(expectedTimes);
	const form = await openAdjust(page);
	await expect(checkbox(page)).toHaveCount(0);
	await form.getByRole('button', { name: 'All options', exact: true }).click();
	await expect(form.getByRole('checkbox', { name: /Keep it out of the fridge/ })).toBeChecked();
	await expect(checkbox(page)).not.toBeChecked();
	await expect(status(page)).toHaveText('');
	expect(new URL(page.url()).searchParams.getAll('sm')).toEqual(['0']);

	await checkbox(page).check();
	await expect(status(page)).toContainText('1.84 g');
	await expect(checkbox(page)).toHaveAccessibleDescription(/3% salt.*1\.84 g/);
	await page.keyboard.press('Escape');
	await expect(yeast(page)).toHaveText('1.84 g');
	await expect(times).toHaveText(expectedTimes);
	const link = new URL(page.url());
	expect(link.searchParams.get('v')).toBe('10');
	expect(link.searchParams.get('nf')).toBe('1');
	expect(link.searchParams.getAll('sm')).toEqual(['1']);

	await page.reload();
	await waitForHydration(page);
	await expect(yeast(page)).toHaveText('1.84 g');
	await openAdjust(page);
	await checkbox(page).uncheck();
	await expect(status(page)).toHaveText('');
	await page.keyboard.press('Escape');
	await expect(yeast(page)).toHaveText('1.95 g');
	expect(new URL(page.url()).searchParams.getAll('sm')).toEqual(['0']);
	expect(new URL(page.url()).searchParams.get('nf')).toBe('1');
});

test('a paused adjustment survives saving, then resumes when the recipe qualifies', async ({
	page
}) => {
	await openForm(page, ADJUSTED);
	await sheetField(page, 'Oil (% of flour)').fill('2');
	await expect(status(page)).toContainText('Salt adjustment paused');
	await expect(checkbox(page)).toBeChecked();
	await page.keyboard.press('Escape');
	await expect(region(page, 'Ingredients')).not.toContainText('Salt adjustment');
	await openMenu(page);
	await page.getByRole('menuitem', { name: 'Save recipe' }).click();
	const dialog = page.getByRole('dialog', { name: 'Save recipe' });
	await dialog.getByRole('textbox').fill('Saturday');
	await dialog.getByRole('button', { name: 'Save' }).click();
	await page.getByRole('button', { name: 'Recipes', exact: true }).click();
	const saved = region(page, 'My recipes').getByRole('link', { name: 'Open', exact: true });
	await expect(saved).toHaveAttribute('href', /[?&]v=10&/);
	await expect(saved).toHaveAttribute('href', /[?&]sm=1(&|$)/);
	await saved.click();
	await waitForHydration(page);
	await openAdjust(page);
	await expect(checkbox(page)).toBeChecked();
	await expect(status(page)).toContainText('Salt adjustment paused');
	await sheetField(page, 'Oil (% of flour)').fill('0');
	await expect(status(page)).toContainText('1.84 g');
});

test('switching to cold fermentation pauses the adjustment without clearing it', async ({
	page
}) => {
	const form = await openForm(page, ADJUSTED);
	const start = timeField(page, 'start');
	await start.fill('03:00');
	await expect(status(page)).toContainText('Salt adjustment paused');
	expect(new URL(page.url()).searchParams.get('sm')).toBe('1');

	// The same 16 h window qualifies when the dough stays on the counter.
	const noFridge = form.getByRole('checkbox', { name: /Keep it out of the fridge/ });
	await noFridge.check();
	await expect(status(page)).toContainText('1.00 g');
	await noFridge.uncheck();
	await expect(status(page)).toContainText('Salt adjustment paused');
	await start.fill('09:45');
	await expect(status(page)).toContainText('1.84 g');
});

test('the adjustment limit is localized and the full salt amount stays on the ticket', async ({
	page
}) => {
	await openForm(page, ADJUSTED);
	const salt = sheetField(page, 'Salt (% of flour)');
	await salt.fill('1');
	await expect(status(page)).toContainText('capped at 2%');
	await salt.fill('3');
	await expect(status(page)).toContainText('1.94 g');
	await expect(status(page)).not.toContainText('capped');
	await salt.fill('4');
	await expect(status(page)).toContainText('capped at 3.5%');
	await page.keyboard.press('Escape');
	const ticket = region(page, 'Ingredients');
	await expect(ticket.getByRole('row', { name: /Salt/ }).getByRole('cell')).toHaveText('39 g');
	await expect(yeast(page)).toHaveText('1.99 g');
	expect(new URL(page.url()).searchParams.get('s')).toBe('4');
	await chooseInMenu(page, 'Deutsch');
	await expect(region(page, 'Zutaten')).toContainText(/1,99\s*g Hefe.*3,5\s*%/);
});

test('the ticket, mix step, calendar and print sheet agree to a hundredth of a gram', async ({
	page
}) => {
	// At 2.5% salt, both the old and adjusted weights used to round to 1.9 g.
	await openRecipe(page, `v=9&${DIRECT}&s=2.5&sm=1`);
	await expect(yeast(page)).toHaveText('1.89 g');
	const mix = region(page, 'Schedule')
		.locator('ol > li')
		.filter({
			has: page.getByRole('heading', { name: 'Mix dough', exact: true })
		});
	await expect(mix.getByText('1.89 g', { exact: true })).toHaveCount(1);
	await openMenu(page);
	const download = page.waitForEvent('download');
	await page.getByRole('menuitem', { name: 'Download .ics' }).click();
	const file = await download;
	const calendar = await readFile(await file.path(), 'utf8');
	expect(calendar.replace(/\r\n /g, '')).toContain('1.89 g Fresh yeast');

	await page.context().addInitScript(() => {
		window.print = () => {};
	});
	await openMenu(page);
	const popup = page.waitForEvent('popup');
	await page.getByRole('menuitem', { name: /Print/ }).click();
	const print = await popup;
	await expect(print.locator('.printpage-ingredients')).toContainText('1.89 g');
	await expect(print.locator('.printpage-schedule tr', { hasText: 'Mix dough' })).toContainText(
		'1.89 g Fresh yeast'
	);
	await expect(print.locator('.printpage-header')).toContainText(
		'Salt adjustment: 1.89 g of yeast.'
	);
	expect(new URL(print.url()).searchParams.get('v')).toBe('10');
	expect(new URL(print.url()).searchParams.get('sm')).toBe('1');
});
