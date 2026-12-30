// Fermentation model: ferment "units" = yeast% × hours × temperatureFactor(T)
// A target unit count must be reached for the dough to fully ferment.
//
// References (commonly cited Neapolitan rules of thumb):
//   - Fresh yeast 0.2% at 22 °C: full ferment in ~8 h (≈6 h bulk + 2 h proof)
//   - Sourdough starter 20% at 22 °C: full ferment in ~8 h
// Temperature factor follows a Q10 = 2 model (rate doubles every 10 °C).

import type { DoughInputs, FermentMode, MixingMethod, SaltAdjustment, YeastType } from './types';

export const REF_TEMP_C = 22;
export const Q10 = 2;

// Calibration constants — units of (yeast_pct × hours) at reference temperature.
// Fresh: 0.2% yeast × ~8 h at 22 °C = 1.6 units (matches the bench rule of thumb).
export const TARGET_UNITS_FRESH = 1.6;
// Sourdough: 20% starter × ~8 h at 22 °C = 160 units (~100× fresh — starter is far less active per gram).
export const TARGET_UNITS_SOURDOUGH = 160;

// Grams of each yeast type per gram of fresh yeast for the same leavening
// power. The whole model solves in fresh-equivalent percent and converts at
// the end: instant dry (IDY) is the classic 3:1, active dry (ADY) 2.5:1, and
// sourdough starter ~100× (which is exactly TARGET_UNITS_SOURDOUGH ÷ FRESH —
// one factor expresses both dry-yeast conversion and the starter's activity).
// The AVPN disciplinare names one dry yeast at 1:3 and does not tell the two
// apart; instant matches it, active dry stays at 2.5:1 on purpose because it
// carries more dead cells per gram and needs more mass for the same rise
// (issue #422).
export function yeastMassFactor(type: YeastType): number {
	switch (type) {
		case 'fresh':
			return 1;
		case 'instant':
			return 1 / 3;
		case 'active-dry':
			return 0.4;
		case 'sourdough':
			return TARGET_UNITS_SOURDOUGH / TARGET_UNITS_FRESH;
	}
}

// Pre-ferment reference fermentation loads (equivalent-hours at 22 °C). A biga
// is stiffer and traditionally sits cooler/longer, so we credit it slightly
// more equivalent hours than a poolish.
export const PREFERMENT_REF_HOURS_BIGA = 14;
export const PREFERMENT_REF_HOURS_POOLISH = 12;

// Wall-clock clamps for the pre-ferment. Below 8 h a biga/poolish won't build
// enough flavour; above 24 h it's likely to collapse. Outside this window the
// equivalent-hours target is approximated rather than exact.
export const PREFERMENT_MIN_HOURS = 8;
export const PREFERMENT_MAX_HOURS = 24;

// The fresh-equivalent percent band a Neapolitan dough is comfortable in.
// Below 0.05 % the amount is hard to weigh on a kitchen scale and the ferment
// is running on fumes; above 1.5 % it is a bread dough in a hurry, not a pizza.
// One band, two readers: the yeast-tiny / yeast-large warnings in schedule.ts
// and the fit score's yeast-extreme factor in quality.ts. The warnings used to
// carry their own copy (0.02 / 2) with nothing tying the two together, so a
// 1.8 % recipe lost a star for being "extreme" while no warning fired.
export const YEAST_PCT_LOW = 0.05;
export const YEAST_PCT_HIGH = 1.5;

// These limits bound only the yeast estimate. Recipe fit uses the AVPN salt
// band independently. Keep the reference fixed for shared recipes.
export const SALT_ADJUSTMENT_MIN = 2;
export const SALT_ADJUSTMENT_MAX = 3.5;
export const SALT_REFERENCE = 3;
export const SALT_COEFFICIENT = 5;

export function saltAdjustmentFor(
	inputs: DoughInputs,
	mode: FermentMode,
	feasible: boolean
): SaltAdjustment | null {
	// All the yeast in a biga/poolish recipe goes into the unsalted pre-dough.
	// Changing the dose for the final mix would change its maturation too.
	if (
		!inputs.saltAdjustment ||
		!feasible ||
		mode !== 'room' ||
		inputs.yeastType === 'sourdough' ||
		inputs.preFerments.length > 0 ||
		inputs.oilPercent > 0 ||
		inputs.sugarPercent > 0
	)
		return null;

	// Japi's 1 + (grams of salt per litre of water) / 200, relative to the
	// same hydration at 3% salt. In baker's percentages the coefficient is
	// 1000 / 200. Only this estimate uses the bounded salt percentage.
	const saltPercent = Math.min(
		SALT_ADJUSTMENT_MAX,
		Math.max(SALT_ADJUSTMENT_MIN, inputs.saltPercent)
	);
	const factor =
		(inputs.hydration + SALT_COEFFICIENT * saltPercent) /
		(inputs.hydration + SALT_COEFFICIENT * SALT_REFERENCE);
	return { saltPercent, factor };
}

export function temperatureFactor(tempC: number): number {
	return Math.pow(Q10, (tempC - REF_TEMP_C) / 10);
}

// Target final dough temperature for contemporary Neapolitan dough — 1 °C below
// the 24 °C cap commonly cited as the safe upper bound during long room ferments.
export const TARGET_FDT_C = 23;
// Heat the dough picks up during mixing. Spiral: calibrated against an
// observed run — 10 min on a spiral with 4 °C water in a 22 °C kitchen lands
// the dough at 24 °C; back-solving the desired-temp formula gives friction
// ≈ 24 °C. A stand mixer's planetary hook works the dough less efficiently:
// it kneads longer for the same development yet puts less total energy into
// the dough — commonly cited desired-dough-temperature friction ≈ 18 °C.
// Hand kneading transfers the least by far, ~5 °C.
const KNEAD_FRICTION_SPIRAL_C = 24;
const KNEAD_FRICTION_STAND_C = 18;
const KNEAD_FRICTION_HAND_C = 5;
// Below ~4 °C the recipe is asking for an ice bath; above ~35 °C the water
// itself starts to stress fresh yeast. Clamp the recommendation to that band.
const MIX_WATER_MIN_C = 4;
const MIX_WATER_MAX_C = 35;

// Recommended mix-water temperature so the kneaded dough lands at TARGET_FDT_C.
// Hamelman-style desired-temperature formula, assuming flour ≈ room temperature:
//   FDT = (flour + room + water + friction) / 3  →  water = 3·FDT − 2·room − friction
export function idealMixWaterTempC(roomTempC: number, method: MixingMethod): number {
	const friction =
		method === 'spiral'
			? KNEAD_FRICTION_SPIRAL_C
			: method === 'stand'
				? KNEAD_FRICTION_STAND_C
				: KNEAD_FRICTION_HAND_C;
	const raw = 3 * TARGET_FDT_C - 2 * roomTempC - friction;
	return Math.round(Math.min(MIX_WATER_MAX_C, Math.max(MIX_WATER_MIN_C, raw)));
}

export function prefermentRefHours(type: 'biga' | 'poolish'): number {
	return type === 'biga' ? PREFERMENT_REF_HOURS_BIGA : PREFERMENT_REF_HOURS_POOLISH;
}

// Wall-clock duration for a pre-ferment at the given ambient temperature.
// Solves refHours = wallHours · f(T) for wallHours, then clamps to a sane band.
// Below the clamp the math wants an unrealistically short rest; above, it asks
// for a multi-day ferment that would overproof.
export function prefermentDurationHours(type: 'biga' | 'poolish', tempC: number): number {
	const refHours = prefermentRefHours(type);
	const wall = refHours / temperatureFactor(tempC);
	if (wall < PREFERMENT_MIN_HOURS) return PREFERMENT_MIN_HOURS;
	if (wall > PREFERMENT_MAX_HOURS) return PREFERMENT_MAX_HOURS;
	return wall;
}

// A fermentation phase as the yeast solve sees it. `hours` may already be
// flour-share-weighted (a pre-ferment leg only works for the yeast fraction
// it carries) — weighting hours is equivalent to weighting the whole term.
export interface FermentPhase {
	hours: number;
	tempC: number;
}

function equivalentHoursAtRef(phases: FermentPhase[]): number {
	return phases.reduce((sum, p) => sum + p.hours * temperatureFactor(p.tempC), 0);
}

// Solve in fresh-equivalent percent, adjust once for salt where applicable,
// then convert to the carrier's gram scale.
// Equivalent hours can hit 0 when the window is so short that every
// fermentation phase shrinks to nothing — the schedule is already infeasible
// in that case, so callers see the warning rather than an Infinity %.
export function yeastPercentForPhases(
	yeastType: YeastType,
	phases: FermentPhase[],
	saltFactor = 1
): number {
	const eq = equivalentHoursAtRef(phases);
	if (eq <= 0) return 0;
	return (TARGET_UNITS_FRESH / eq) * saltFactor * yeastMassFactor(yeastType);
}

// Sanity bands and the fit score judge leavening power, not the carrier's
// gram scale (0.5 g IDY ≈ 1.5 g fresh) — one conversion, shared by both.
export function freshEquivalentPercent(yeastPct: number, yeastType: YeastType): number {
	return yeastPct / yeastMassFactor(yeastType);
}
