<script lang="ts">
	import type { ComputedSchedule } from '#lib/dough/types.js';
	import { formatPercent, formatYeastGrams } from '#lib/format.js';
	import { i18n } from '#lib/i18n/i18n.svelte.js';
	import { interpolate } from '#lib/i18n/interpolate.js';

	let { schedule, saltPercent }: { schedule: ComputedSchedule; saltPercent: number } = $props();
	const adjustment = $derived(schedule.saltAdjustment);
	const t = $derived(i18n.t.form);
</script>

{#if adjustment}
	{interpolate(t.saltAdjustment_active, {
		amount: formatYeastGrams(schedule.ingredients.yeast, schedule.yeastType, i18n.locale)
	})}
	{#if adjustment.saltPercent !== saltPercent}
		{interpolate(t.saltAdjustment_capped, {
			limit: formatPercent(adjustment.saltPercent, i18n.locale)
		})}
	{/if}
{:else}
	{t.saltAdjustment_inactive}
{/if}
