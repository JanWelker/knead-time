<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { buildIcs } from '#lib/dough/ics.js';
	import { encodeInputs } from '#lib/dough/urlState.js';
	import {
		formatBallWeight,
		formatDateTime,
		formatDuration,
		formatTemperature
	} from '#lib/format.js';
	import { i18n } from '#lib/i18n/i18n.svelte.js';
	import { interpolate } from '#lib/i18n/interpolate.js';
	import { uiMode } from '#lib/mode.svelte.js';
	import type { SourceTiming } from '#lib/pizzerias/pizzerias.js';
	import { sameReminderRecipe } from '#lib/push/stored.js';
	import type { FormState } from '#lib/state.svelte.js';
	import { stepDetailText, stepTitle } from '#lib/stepCopy.js';
	import { scheduleVerbosity } from '#lib/verbosity.svelte.js';
	import FitScore from './FitScore.svelte';
	import Ingredients from './Ingredients.svelte';
	import Masthead from './Masthead.svelte';
	import MastheadMenu from './MastheadMenu.svelte';
	import ModeBadge from './ModeBadge.svelte';
	import RemindersDialog, { type RemindersState } from './RemindersDialog.svelte';
	import SaltAdjustmentNote from './SaltAdjustmentNote.svelte';
	import SaveRecipeDialog from './SaveRecipeDialog.svelte';
	import ScheduleTable from './ScheduleTable.svelte';
	import Warnings from './Warnings.svelte';

	// The destination: the job ticket the kitchen works off. This is the screen
	// a baker opens at 07:00 with flour on their hands, so it is the calm one —
	// the questions shout, the ticket is set to be read.
	//
	// Nothing here is an input. Every value that can change is a blank on the
	// ticket (`.chip-field`): its name stamped above a ruled line, the answer
	// written on it, and tapping it opens the adjust sheet on that exact field.
	// That is what keeps a form from creeping back onto the page.
	let {
		form,
		sourceTiming,
		onadjust,
		onlibrary,
		onrestart,
		onsaverecipe
	}: {
		form: FormState;
		sourceTiming?: SourceTiming;
		onadjust: (fieldId?: string) => void;
		onlibrary: () => void;
		onrestart: () => void;
		onsaverecipe: (name: string) => void;
	} = $props();

	const t = $derived(i18n.t);
	const locale = $derived(i18n.locale);

	let copied = $state<'share' | 'failed' | null>(null);
	// The "Copied" note clears itself on a timer. Held so the timer can be
	// cancelled when the view goes away — a copy immediately before leaving the
	// plan left a callback writing to a destroyed component's state.
	let copiedTimer: ReturnType<typeof setTimeout> | undefined;
	onMount(() => () => clearTimeout(copiedTimer));
	let saveDialog = $state<ReturnType<typeof SaveRecipeDialog>>();
	let remindersDialog = $state<ReturnType<typeof RemindersDialog>>();

	// The recipe as the share link writes it: what the reminders are set for,
	// and what they are compared against once the plan moves on.
	const fingerprint = $derived(encodeInputs(form.serializable()));
	let reminders = $state<RemindersState>({ subscribed: false, fingerprint: null });
	const remindersStale = $derived(
		reminders.subscribed &&
			reminders.fingerprint !== null &&
			!sameReminderRecipe(reminders.fingerprint, fingerprint)
	);

	function printPage() {
		// Dedicated print route owns its stylesheet and auto-triggers print().
		window.open(resolve(`print/${locale}?${encodeInputs(form.serializable())}`), '_blank');
	}

	function downloadIcs() {
		const ics = buildIcs(
			form.schedule.steps,
			(step) => ({
				summary: stepTitle(step, t),
				description: stepDetailText(step, t, form.schedule, {
					includeDetail: scheduleVerbosity.current === 'descriptive',
					// The calendar event has to match the on-page step verbatim,
					// weights included.
					locale
				})
			}),
			new Date()
		);
		const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'kneadtime.ics';
		document.body.appendChild(a);
		a.click();
		a.remove();
		URL.revokeObjectURL(url);
	}

	async function copyShareLink() {
		try {
			await navigator.clipboard.writeText(window.location.href);
			copied = 'share';
			clearTimeout(copiedTimer);
			copiedTimer = setTimeout(() => (copied = null), 1500);
		} catch {
			// A denied clipboard used to be swallowed here. The reasoning was that
			// the URL is in the address bar anyway — true, but the user has just
			// pressed a button and been given no reason to think it did nothing.
			// Say so, and say where the link is. Stays until the next attempt.
			copied = 'failed';
		}
	}

	// The simple view's way out, written as one more blank on the ticket: the
	// chips are where a reader looks for "what can I change", so the answer
	// "more than this" belongs at the end of them. It switches the view first
	// (a deliberate choice, remembered) and then opens the sheet on the first
	// field that switch revealed, which waits a tick for it to exist.
	async function moreOptions() {
		uiMode.set('expert');
		await tick();
		onadjust('field-ballWeight');
	}

	// The blanks are the values a bake succeeds or fails on that nothing else on
	// the plan shows: how many balls, how long the dough ferments (which sets the
	// yeast and whether it goes in the fridge), and the kitchen the yeast amount
	// was solved for — a 26 °C room overproofs a dough timed for 22 °C. Flour,
	// hydration and salt are already on the ticket (the flour by name, the other
	// two in grams), so a blank for them repeated it. One row whatever the view
	// mode: two people opening one link see the same ticket (issue #315).
	type Chip = { label: string; value: string; field: string };
	const chips = $derived<Chip[]>([
		{
			label: t.form.pizzaCount,
			value: interpolate(t.plan.batch, {
				n: form.inputs.pizzaCount,
				weight: formatBallWeight(form.inputs.ballWeight, locale)
			}),
			field: 'field-pizzaCount'
		},
		{
			label: t.schedule.window_label,
			value: formatDuration(form.fermentWindowHours * 60, locale),
			field: 'field-window'
		},
		{
			label: t.form.roomTemp,
			value: formatTemperature(form.inputs.roomTempC, locale),
			field: 'field-roomTemp'
		}
	]);
</script>

<!-- Everything that is not "edit the recipe": where to go, and what to do with
     the plan you are looking at. Three of the five actions need a feasible
     schedule — there is nothing to export, print or remind about when the window
     is too short to be a plan at all. Sharing a link to a broken recipe is still
     meaningful; that is how you ask someone what went wrong. -->
{#snippet planMenu(close: () => void)}
	<div role="group" class="menu-group">
		<button
			type="button"
			role="menuitem"
			class="menu-item"
			onclick={() => {
				close();
				onlibrary();
			}}
		>
			{t.nav.library}
		</button>
	</div>

	<div role="group" aria-label={t.actions.menu} class="menu-group">
		<p class="menu-heading" aria-hidden="true">{t.actions.menu}</p>
		<button
			type="button"
			role="menuitem"
			class="menu-item"
			disabled={!form.schedule.feasible}
			onclick={() => {
				close();
				downloadIcs();
			}}
		>
			{t.actions.download_ics}
		</button>
		<button
			type="button"
			role="menuitem"
			class="menu-item"
			disabled={!form.schedule.feasible}
			onclick={() => {
				close();
				printPage();
			}}
		>
			{t.actions.print}
		</button>
		<button
			type="button"
			role="menuitem"
			class="menu-item"
			onclick={() => {
				close();
				copyShareLink();
			}}
		>
			{copied === 'share' ? t.actions.copied : t.actions.share}
		</button>
		<button
			type="button"
			role="menuitem"
			aria-haspopup="dialog"
			class="menu-item"
			onclick={() => {
				close();
				saveDialog?.open();
			}}
		>
			{t.actions.save_recipe}
		</button>
		<button
			type="button"
			role="menuitem"
			aria-haspopup="dialog"
			class="menu-item"
			disabled={!form.schedule.feasible}
			onclick={() => {
				close();
				remindersDialog?.open();
			}}
		>
			{t.reminders.menu_item}
		</button>
	</div>
{/snippet}

<div class="view" data-view="plan">
	<Masthead />

	<!-- The modals live outside the role="menu" container: a dialog is invalid
	     ARIA-menu content, and the menu closes before it opens. -->
	<SaveRecipeDialog bind:this={saveDialog} onsave={onsaverecipe} />
	<RemindersDialog
		bind:this={remindersDialog}
		schedule={form.schedule}
		{fingerprint}
		{locale}
		onstate={(state) => (reminders = state)}
	/>

	<main class="view-pad flex-1 pt-6 pb-6 sm:pt-8">
		<div class="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-10">
			<!-- The bake moment is the app's whole premise, so it is set as the sign
			     on the ticket: its name reversed out of an ink band, the moment
			     itself in the sign painter's face underneath. It is also the control
			     that changes it. -->
			<div class="card block-shadow inline-block self-start">
				<h1>
					<span class="card-header card-header-title text-sm sm:text-base">
						{t.plan.ready_label}
					</span>
					<button
						type="button"
						class="hover:text-accent-ink block w-full px-5 py-3 text-left sm:px-6"
						onclick={() => onadjust('field-readyBy')}
						aria-haspopup="dialog"
					>
						<span class="data block text-[clamp(1.9rem,5.5vw,3.25rem)] leading-none">
							{formatDateTime(form.readyBy, locale)}
						</span>
					</button>
				</h1>
				<!-- The timing and the kitchen warnings hang off the foot of the bake
				     box: every one of them is about this moment (move it, or the window
				     that leads to it, or the room it was timed for). They used to be a
				     full-width banner between the header and the cards, belonging to
				     nothing. `w-0 min-w-full` keeps a long sentence from widening the
				     box past its date — the strip wraps to the box instead. -->
				<div class="w-0 min-w-full">
					<Warnings
						warnings={form.schedule.warnings}
						place="window"
						variant="strip"
						onfix={(field) => onadjust(field)}
					/>
					<Warnings
						warnings={form.schedule.warnings}
						place="temperature"
						variant="strip"
						onfix={(field) => onadjust(field)}
					/>
				</div>
			</div>

			<div class="min-w-0 lg:pt-2">
				<!-- The ways into the app, in one aligned row at the top of the
				     block, with the values they act on underneath. Right-aligned and
				     ordered quiet to loud — Guide me and Recipes leave the plan, Edit
				     recipe changes it, and the menu holds everything else. They were
				     staggered at three heights for a while to echo the ragged rows
				     below; at three buttons that reads as scattered rather than as
				     hand-placed, and it squeezed the values into one narrow column. -->
				<div class="mb-6 flex flex-wrap items-center justify-end gap-3">
					<button type="button" class="btn-guide" onclick={onrestart}>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
							<circle cx="12" cy="12" r="4" />
						</svg>
						{t.nav.restart}
					</button>
					<!-- The library leaves the plan too, so it wears the same ruled
					     plaque. It is in the menu as well; out here it is one press,
					     which is what an entry point to a known recipe has to be. -->
					<button type="button" class="btn-guide" onclick={onlibrary}>
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
							<path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
						</svg>
						{t.nav.library}
					</button>
					<button type="button" class="btn-edit" onclick={() => onadjust()} aria-haspopup="dialog">
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M12 20h9" />
							<path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
						</svg>
						{t.nav.adjust}
					</button>
					<MastheadMenu items={planMenu} />
				</div>
				<div class="flex flex-wrap items-end gap-x-6 gap-y-4">
					{#each chips as chip (chip.field)}
						<button
							type="button"
							class="chip-field"
							onclick={() => onadjust(chip.field)}
							aria-haspopup="dialog"
						>
							<span class="label-caps text-ink-soft">{chip.label}</span>
							<span class="data text-lg leading-none">{chip.value}</span>
						</button>
					{/each}
					{#if uiMode.current === 'beginner'}
						<button type="button" class="chip-field" onclick={moreOptions} aria-haspopup="dialog">
							<span class="label-caps text-ink-soft">{t.plan.more_options_label}</span>
							<span class="data text-accent-ink text-lg leading-none">{t.plan.more_options}</span>
						</button>
					{/if}
				</div>
				<p class="text-ink-soft mt-4 text-xs">{t.plan.edit_hint}</p>
			</div>
		</div>

		<!-- Always in the DOM, so the live region exists before it has anything to
		     say — one created together with its first message is not announced by
		     most screen readers. Success is visible already (the menu item reads
		     "Copied!"), so it stays sr-only; a refusal has no other signal at all,
		     so it becomes visible. -->
		<p
			id="share-status"
			role="status"
			class={copied === 'failed' ? 'notice notice-danger mt-4' : 'sr-only'}
		>
			{#if copied === 'share'}{t.actions.copied}{:else if copied === 'failed'}{t.actions
					.copy_failed}{/if}
		</p>

		<!-- The reminders on this device were set for a plan that has since
		     changed. Info, not danger: nothing is wrong yet, but a buzz for a
		     step that moved is worth a line, and the fix is one tap away. -->
		{#if remindersStale}
			<p class="notice notice-info mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
				<span>{t.reminders.stale}</span>
				<button
					type="button"
					class="link-action"
					aria-haspopup="dialog"
					onclick={() => remindersDialog?.open()}
				>
					{t.reminders.update}
				</button>
			</p>
		{/if}

		<!-- The ticket is the narrow column and the schedule the wide one, and
		     the ticket comes first: on a phone this is one column, and what you
		     reach for at 07:00 is the weights — the schedule is what you come
		     back to between steps. Source order IS the order at every width, so
		     nothing has to be placed against the grid and reading order can
		     never disagree with what is on screen. -->
		<div class="mt-10 grid gap-8 xl:grid-cols-[21rem_minmax(0,1fr)] xl:gap-10">
			<aside class="card card-loud min-w-0 self-start xl:sticky xl:top-6">
				<div class="card-header justify-between">
					<h2 class="card-header-title">{t.ingredients.heading}</h2>
					<button
						type="button"
						class="btn-edit-sm"
						onclick={() => form.roundBallWeight()}
						title={t.form.ballWeight_round_help}
					>
						<span aria-hidden="true">↻</span>
						{t.form.ballWeight_round}
					</button>
				</div>
				<div class="card-body">
					<Ingredients
						ingredients={form.schedule.ingredients}
						yeastType={form.yeastType}
						yeastPercent={form.schedule.yeastPercent}
						flourW={form.flourW}
					/>
					<!-- The editor explains paused settings. Only annotate a dose that changed. -->
					{#if form.schedule.saltAdjustment && form.schedule.saltAdjustment.factor !== 1}
						<p class="text-ink mt-3 text-sm font-medium">
							<SaltAdjustmentNote schedule={form.schedule} saltPercent={form.inputs.saltPercent} />
						</p>
					{/if}
					<!-- The yeast warnings are about the number you weigh out ("measure
					     carefully", "double-check the inputs"), so they belong with the
					     weights. Visible in the simple view too, where the yeast field
					     itself is hidden but the window can still reach both extremes. -->
					<div class="mt-5">
						<Warnings warnings={form.schedule.warnings} place="ingredients" />
					</div>
				</div>
			</aside>
			<!-- The one surface allowed to shout: an offset block of ink behind the
			     sheet, the way a second pass sits beside the first when the plate is
			     out of register. The schedule is what the app is FOR. -->
			<section class="card card-loud min-w-0">
				<!-- Both marks are facts about this schedule, so they are pressed onto
				     its own band rather than floating in a status row above it. -->
				<div class="card-header">
					<h2 class="card-header-title">{t.schedule.heading}</h2>
					<!-- The two band controls wrap as a pair and stay right-aligned: on a
					     phone in German or French they do not fit beside the heading, and
					     letting them break one at a time left Remind me alone on the left. -->
					<div class="ml-auto flex flex-wrap items-center justify-end gap-2">
						<!-- How much each step explains is a reading preference of this card
						     and nothing else, so it sits on the card it changes: one press,
						     with the effect right underneath. It used to be a radio pair in the
						     plan's menu — three taps away and found by nobody. One button with
						     aria-pressed rather than a two-segment switch, which this design
						     retired; set() remembers it on the device, never in the link. -->
						<button
							type="button"
							class="btn-band-toggle"
							aria-pressed={scheduleVerbosity.current === 'descriptive'}
							title={t.schedule.verbosity_label}
							onclick={() =>
								scheduleVerbosity.set(
									scheduleVerbosity.current === 'descriptive' ? 'short' : 'descriptive'
								)}
						>
							<span class="toggle-mark" aria-hidden="true"></span>
							{t.schedule.verbosity_descriptive}
						</button>
						<!-- The same plaque "Round numbers" wears on the ticket: the one
						     action the schedule itself invites is being told when each step
						     comes due. The menu item stays for anyone who looks there first;
						     both open the same dialog, and the tap remains the only trigger. -->
						<button
							type="button"
							class="btn-edit-sm"
							aria-haspopup="dialog"
							disabled={!form.schedule.feasible}
							onclick={() => remindersDialog?.open()}
							title={t.reminders.button_help}
						>
							<span aria-hidden="true">◷</span>
							{t.reminders.button}
						</button>
					</div>
				</div>
				<div class="card-body">
					<!-- The lede: what the maths chose and why, directly under the stamp
					     that names it. It had been left behind in a strip above the card
					     when the stamp moved onto the band, a sentence with nothing
					     around it and nothing to attach to. -->
					<!-- Two marks, and each opens what it means. The mode's sentence used
					     to sit beside them as running prose, which made the row a caption
					     with two icons rather than two seals; it reads the same way the
					     fit's factors do now. The row is the panels' containing block,
					     not either seal: a panel hung from the second seal started half
					     a phone in and ran off the right edge (issue #468). -->
					<div class="relative mb-6 flex flex-wrap items-center gap-x-7 gap-y-4">
						<ModeBadge mode={form.schedule.mode} explain />
						<FitScore schedule={form.schedule} inputs={form.serializable()} />
					</div>
					<ScheduleTable
						schedule={form.schedule}
						{sourceTiming}
						verbosity={scheduleVerbosity.current}
					/>
				</div>
			</section>
		</div>
	</main>
</div>
