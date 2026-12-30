<script lang="ts">
	import { browser } from '$app/env';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { onMount } from 'svelte';

	import { defaultInputs } from '#lib/dough/defaults.js';
	import { computeSchedule } from '#lib/dough/schedule.js';
	import type { DoughInputs } from '#lib/dough/types.js';
	import { decodeInputs, encodeInputs } from '#lib/dough/urlState.js';
	import {
		formatBallWeightGrams,
		formatDateTime,
		formatDuration,
		formatPercent,
		formatTemperature
	} from '#lib/format.js';
	import { i18n } from '#lib/i18n/i18n.svelte.js';
	import { interpolate } from '#lib/i18n/interpolate.js';
	import { isLocale, type Locale } from '#lib/i18n/messages.js';
	import { ingredientSections } from '#lib/ingredientRows.js';
	import { qrCode } from '#lib/qr.js';
	import { stepDescription, stepIngredients, stepTitle } from '#lib/stepCopy.js';
	import { yeastLabel as yeastTypeLabelFor } from '#lib/components/recipeLabels.js';
	import SaltAdjustmentNote from '#lib/components/SaltAdjustmentNote.svelte';

	// Locale lives in the URL path so each language can ship its own prerendered
	// HTML; the root layout skips its navigator-based detection on this route.
	const pageLocale: Locale = isLocale(page.params.locale) ? page.params.locale : 'en';
	// persist: false — this route owns its locale via the URL path; opening a
	// foreign-language print link must not overwrite the stored app language.
	i18n.set(pageLocale, { persist: false });

	const DEFAULT_INPUTS: DoughInputs = defaultInputs();

	// Decode synchronously on the client so the first paint after hydration
	// already shows the user's recipe. SSR'd HTML ships with DEFAULT_INPUTS as
	// a skeleton — irrelevant in the user's real browser where JS runs.
	let inputs: DoughInputs = $state(
		browser ? { ...DEFAULT_INPUTS, ...decodeInputs(window.location.search) } : DEFAULT_INPUTS
	);
	const schedule = $derived(computeSchedule(inputs));
	const t = $derived(i18n.t);
	const locale = $derived(i18n.locale);
	const appVersion = __APP_VERSION__;
	const currentYear = new Date().getFullYear();

	const shareUrl = $derived(
		browser ? `${window.location.origin}${resolve(`?${encodeInputs(inputs)}`)}` : ''
	);
	const qr = $derived(shareUrl ? qrCode(shareUrl) : null);
	const sections = $derived(
		ingredientSections(
			schedule.ingredients,
			inputs.yeastType,
			schedule.yeastPercent,
			inputs.flourW,
			t,
			locale
		)
	);
	const yeastTypeLabel = $derived(yeastTypeLabelFor(inputs, t));
	const preFermentLabel = $derived(
		schedule.preFerments.length > 0
			? schedule.preFerments
					.map((pf) => (pf.type === 'biga' ? t.form.preFerment_biga : t.form.preFerment_poolish))
					.join(' + ')
			: null
	);

	onMount(() => {
		// Auto-trigger the print dialog so the Print button → new tab → dialog
		// flow is one click. Small delay lets the QR canvas paint first.
		const id = setTimeout(() => window.print(), 200);
		return () => clearTimeout(id);
	});
</script>

<svelte:head>
	<title>{t.app.title} — {t.print.recipe_heading}</title>
	<!-- Inline styles so the printed page is independent of the main app's
	     gradient background and dark-mode rules. Class names are `.printpage-`
	     prefixed to namespace against the unloaded Tailwind layout sheet. -->
	<style>
		html,
		body {
			background: #ffffff !important;
			color: #000000 !important;
			margin: 0;
		}
		/* app.html gives the body `min-h-screen` for the app's views. A sheet
		   about to be paginated has no use for a viewport-tall body, and how a
		   print engine resolves 100vh is its own business — whatever it picks, a
		   body taller than its content is a candidate for a trailing blank page. */
		body {
			min-height: 0 !important;
		}
		/* This sheet has no dark half — it is black on white and it is about to
		   be printed. The boot script in app.html stamps `dark` on the element
		   before first paint on a dark system, which would otherwise bring
		   app.css's `color-scheme: dark` with it and render the browser's own
		   widgets and scrollbars against a page that forces white. Unlayered, so
		   it beats that rule regardless of the class; the layout also strips the
		   class itself once it mounts. */
		html {
			color-scheme: light;
		}
		@page {
			size: auto;
			margin: 9mm 10mm;
		}
		.printpage {
			font-family:
				ui-sans-serif,
				system-ui,
				-apple-system,
				sans-serif;
			color: #000;
			background: #fff;
			max-width: 190mm;
			margin: 0 auto;
			/* No padding of its own: the @page margin is already the sheet's edge,
			   and 6 mm top and bottom on top of it is what pushed the footer of a
			   pre-ferment recipe onto a second page that carried nothing else
			   (issue #424). Two mm at the sides only, so the screen preview of the
			   tab does not sit flush against the window. */
			padding: 0 2mm;
			font-size: 9pt;
			line-height: 1.35;
		}
		/* app.css sets h1-h3 in Anton from its base layer. Anton ships one weight,
		   so the 700 below was synthesised on top of an already heavy face and
		   the titles printed fat (issue #424). The sheet takes no web face at
		   all: its headings inherit the system stack, which has a real bold, and
		   because nothing on the page then asks for Anton or Archivo neither
		   .woff2 is ever fetched for printing. font-synthesis: none keeps a
		   missing bold from being faked again should the stack ever change. */
		.printpage h1,
		.printpage h2,
		.printpage h3 {
			margin: 0;
			font-family: inherit;
			font-weight: 700;
			font-synthesis: none;
			letter-spacing: -0.01em;
		}
		.printpage h1 {
			font-size: 18pt;
		}
		.printpage h2 {
			font-size: 12pt;
			margin-bottom: 2mm;
		}
		.printpage h3 {
			font-size: 9.5pt;
			margin-bottom: 1mm;
		}
		.printpage-header {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 6mm;
			margin-bottom: 3mm;
			padding-bottom: 2mm;
			border-bottom: 1px solid #000;
		}
		.printpage-summary,
		.printpage-ingredients {
			width: 100%;
			border-collapse: collapse;
			font-variant-numeric: tabular-nums;
		}
		/* A label that wraps costs a whole row on a sheet with none to spare:
		   "Room temperature (°C)" broke over three lines beside a value that
		   needed a third of the width. The value side wraps instead. */
		.printpage-summary th {
			text-align: left;
			white-space: nowrap;
			font-weight: 400;
			padding: 0.8mm 3mm 0.8mm 0;
			color: #333;
		}
		.printpage-summary td {
			text-align: right;
			font-weight: 500;
			padding: 0.8mm 0;
		}
		.printpage-ingredients th {
			text-align: left;
			padding: 0.8mm 0;
			font-weight: 500;
		}
		/* A weight never breaks: in the narrow columns a pre-ferment recipe gets
		   (.printpage-split) "1680 g" otherwise put its unit on a line alone. */
		.printpage-ingredients td {
			text-align: right;
			white-space: nowrap;
			padding: 0.8mm 0 0.8mm 2mm;
		}
		.printpage-ingredients tr.printpage-total th,
		.printpage-ingredients tr.printpage-total td {
			font-weight: 700;
			border-top: 1px solid #000;
			padding-top: 1.2mm;
		}
		.printpage-ingredients-section {
			margin-bottom: 3mm;
			break-inside: avoid;
		}
		/* A pre-ferment recipe weighs in up to four sections (each pre-dough, the
		   main dough, the totals), and stacked in one column they made the header
		   the tallest thing on the sheet: biga + poolish ran to a second page on
		   A4 and Letter alike (issue #424). Side by side they take half the
		   height. A flat recipe is one table and keeps the full width. */
		.printpage-split {
			columns: 2;
			column-gap: 5mm;
		}
		.printpage-schedule {
			width: 100%;
			border-collapse: collapse;
			font-variant-numeric: tabular-nums;
		}
		.printpage-schedule thead th {
			font-size: 8pt;
			text-transform: uppercase;
			letter-spacing: 0.05em;
			font-weight: 600;
			text-align: left;
			border-bottom: 1px solid #000;
			padding: 1mm 3mm 1mm 0;
		}
		.printpage-schedule tbody td {
			padding: 0.8mm 3mm 0.8mm 0;
			vertical-align: top;
			border-bottom: 1px solid #ccc;
		}
		.printpage-schedule tbody tr:last-child td {
			border-bottom: none;
		}
		.printpage-when {
			white-space: nowrap;
			font-weight: 500;
		}
		.printpage-duration {
			white-space: nowrap;
			text-align: right;
		}
		.printpage-step-title {
			font-weight: 600;
		}
		.printpage-step-ingredients {
			font-size: 8pt;
			margin-top: 0.5mm;
		}
		.printpage-ing:not(:last-child)::after {
			content: ' · ';
			color: #888;
		}
		.printpage-step-desc {
			font-size: 8pt;
			color: #444;
			margin-top: 0.5mm;
		}
		.printpage-schedule tr.printpage-ready .printpage-step-title {
			font-weight: 700;
		}
		.printpage-footer {
			margin-top: 3mm;
			padding-top: 2mm;
			border-top: 1px solid #000;
			display: flex;
			justify-content: space-between;
			align-items: flex-end;
			gap: 8mm;
			font-size: 7.5pt;
			color: #333;
		}
		.printpage-footer p {
			margin: 0 0 0.5mm 0;
		}
		/* Caption beside the code rather than under it: the footer is the last
		   thing on the sheet, so every millimetre it stands taller is the one
		   that tips a long schedule onto a second page. */
		.printpage-qr {
			display: flex;
			align-items: flex-end;
			gap: 2mm;
			flex-shrink: 0;
		}
		.printpage-qr svg {
			width: 20mm;
			height: 20mm;
		}
		.printpage-qr-caption {
			font-size: 7pt;
			max-width: 24mm;
		}
	</style>
</svelte:head>

<div class="printpage">
	<header class="printpage-header">
		<div>
			<h1>{t.app.title}</h1>
			<h2 style="margin-top: 3mm;">{t.print.recipe_heading}</h2>
			<table class="printpage-summary">
				<tbody>
					<tr>
						<th scope="row">{t.form.readyBy}</th>
						<td>{formatDateTime(inputs.readyBy, locale)}</td>
					</tr>
					<tr>
						<th scope="row">{t.form.pizzaCount}</th>
						<td>{inputs.pizzaCount} × {formatBallWeightGrams(inputs.ballWeight, locale)}</td>
					</tr>
					<tr>
						<th scope="row">{t.form.hydration}</th><td>
							{formatPercent(inputs.hydration, locale)}
						</td>
					</tr>
					<tr>
						<th scope="row">{t.form.salt}</th><td>{formatPercent(inputs.saltPercent, locale)}</td>
					</tr>
					<tr><th scope="row">{t.form.yeastType}</th><td>{yeastTypeLabel}</td></tr>
					<tr>
						<th scope="row">{t.form.roomTemp}</th><td>
							{formatTemperature(inputs.roomTempC, locale)}
						</td>
					</tr>
					{#if schedule.mode === 'cold'}
						<tr>
							<th scope="row">{t.form.fridgeTemp}</th><td>
								{formatTemperature(inputs.fridgeTempC, locale)}
							</td>
						</tr>
					{/if}
					{#if preFermentLabel}
						<tr><th scope="row">{t.form.preFerment}</th><td>{preFermentLabel}</td></tr>
					{/if}
				</tbody>
			</table>
		</div>
		<div>
			<h2>{t.ingredients.heading}</h2>
			<!-- Same list the screen renders (src/lib/ingredientRows.ts), so the
			     printout cannot quietly disagree with what the app showed. The
			     section help lines are dropped — no room, and the reader has
			     already seen them. -->
			<div class="printpage-ingredients-sections" class:printpage-split={sections.length > 1}>
				{#each sections as section (section.key)}
					<section class="printpage-ingredients-section">
						{#if section.heading}<h3>{section.heading}</h3>{/if}
						<table class="printpage-ingredients">
							<tbody>
								{#each section.rows as row (row.label)}
									<tr>
										<th scope="row">
											{row.label}{#if row.hint}&nbsp;({row.hint}){/if}
										</th>
										<td>{row.amount}</td>
									</tr>
								{/each}
								{#if section.total}
									<tr class="printpage-total">
										<th scope="row">{section.total.label}</th>
										<td>{section.total.amount}</td>
									</tr>
								{/if}
							</tbody>
						</table>
					</section>
				{/each}
			</div>
			{#if schedule.saltAdjustment && schedule.saltAdjustment.factor !== 1}
				<p><SaltAdjustmentNote {schedule} saltPercent={inputs.saltPercent} /></p>
			{/if}
		</div>
	</header>

	<section>
		<h2>{t.schedule.heading}</h2>
		<table class="printpage-schedule">
			<thead>
				<tr>
					<th scope="col">{t.schedule.col_when}</th>
					<th scope="col">{t.schedule.col_step}</th>
					<th scope="col" class="printpage-duration">{t.schedule.col_duration}</th>
				</tr>
			</thead>
			<tbody>
				<!-- preFermentType disambiguates the two parallel pre-ferment mixes,
				     which can share a start time when both shrink to the wall budget. -->
				{#each schedule.steps as step (step.kind + (step.preFermentType ?? '') + '-' + step.at.getTime())}
					{@const isReady = step.kind === 'ready'}
					{@const ingredients = stepIngredients(step, t, schedule, locale)}
					<tr class:printpage-ready={isReady}>
						<td class="printpage-when">{formatDateTime(step.at, locale)}</td>
						<td>
							<div class="printpage-step-title">{stepTitle(step, t)}</div>
							{#if ingredients.length > 0}
								<div class="printpage-step-ingredients">
									{#each ingredients as ing (ing.name)}
										<span class="printpage-ing"><strong>{ing.amount}</strong> {ing.name}</span>
									{/each}
								</div>
							{/if}
							<div class="printpage-step-desc">{stepDescription(step, t, schedule, locale)}</div>
						</td>
						<td class="printpage-duration">
							{step.durationMinutes > 0 ? formatDuration(step.durationMinutes, locale) : '—'}
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</section>

	<footer class="printpage-footer">
		<div>
			<p>{t.footer.about}</p>
			<p>{interpolate(t.footer.license, { year: currentYear })} · v{appVersion}</p>
		</div>
		{#if qr}
			<div class="printpage-qr">
				<svg viewBox="0 0 {qr.size} {qr.size}" aria-hidden="true">
					<!-- Explicit black: currentColor would inherit the footer's #333
					     and cost scan contrast on faded B&W printouts. -->
					<path d={qr.path} fill="#000" />
				</svg>
				<p class="printpage-qr-caption">{t.print.scan_to_open}</p>
			</div>
		{/if}
	</footer>
</div>
