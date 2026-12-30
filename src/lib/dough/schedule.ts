import { computeIngredients } from './bakers';
import { flourWindowHours } from './flour';
import {
	freshEquivalentPercent,
	idealMixWaterTempC,
	prefermentDurationHours,
	prefermentRefHours,
	saltAdjustmentFor,
	temperatureFactor,
	YEAST_PCT_HIGH,
	YEAST_PCT_LOW,
	yeastPercentForPhases,
	type FermentPhase
} from './fermentation';
import type {
	ComputedSchedule,
	DoughInputs,
	FermentMode,
	MixingMethod,
	PreFermentSpec,
	ScheduleStep,
	ScheduleStepKind,
	ScheduleWarning
} from './types';

export const PREP_MIN = 15;
// Spiral matches the pre-v4.1 fixed 15 min ("machine"), so old share links
// keep their exact step times. A stand mixer's planetary hook develops gluten
// less efficiently and needs roughly a third longer; hand kneading needs the
// knead-rest-knead cycles that replace a mixer's work entirely.
export const MIX_MIN_SPIRAL = 15;
export const MIX_MIN_STAND = 20;
export const MIX_MIN_HAND = 25;
export const DIVIDE_MIN = 15;
// Flour + water rest before salt and yeast go in. 30 min is the conventional
// short autolyse — long enough for the flour to hydrate and gluten to start
// linking passively, short enough that the fixed rest barely dents the ferment
// budget. Only inserted when no pre-ferment is used (a biga/poolish already
// rests the flour). It carries no yeast, so it is NOT a fermentation leg — it
// shifts the ferment budget deterministically, exactly like the mix minutes do.
export const AUTOLYSE_MIN = 30;

export function mixMin(method: MixingMethod): number {
	switch (method) {
		case 'spiral':
			return MIX_MIN_SPIRAL;
		case 'stand':
			return MIX_MIN_STAND;
		case 'hand':
			return MIX_MIN_HAND;
	}
}
export const COLD_INITIAL_BULK_MIN = 60;
// In cold mode the balls come out of the fridge and sit on the counter through
// warm-up + finish proof — from the baker's perspective one "balls resting"
// phase, not two distinct ones. The 240 min equals the previous warmup (180)
// + final-proof (60); the yeast equivalent-hours sum is unchanged because both
// phases were at room temperature already.
export const COLD_FINAL_PROOF_MIN = 240;
export const COLD_BULK_FLOOR_MIN = 12 * 60;
export const COLD_BULK_CEIL_MIN = 48 * 60;

export const COLD_MODE_THRESHOLD_MIN = 16 * 60;

// Where the cold switch sits for a recipe, in hours of window after the
// pre-ferment reserve. With no fridge there is no switch at all: Infinity
// keeps every caller (the schedule here, the flour zones on the slider and the
// re-pick) on the room side of the same comparison, so none of them needs a
// branch of its own.
export function coldSwitchHours(noFridge: boolean): number {
	return noFridge ? Infinity : COLD_MODE_THRESHOLD_MIN / 60;
}
export const ROOM_MIN_TOTAL_MIN = 3 * 60;

// No baker-action steps may start during [NIGHT_START_HOUR, NIGHT_END_HOUR) of
// local time — the calculator shifts the schedule to keep mixes/divides out of
// the middle of the night. Bounds are read against the browser's local timezone.
export const NIGHT_START_HOUR = 22;
export const NIGHT_END_HOUR = 8;

// The room temperature a Neapolitan dough is comfortable in. One band, two
// readers: the too-cold / too-warm warnings here and the fit score's
// room-temp-off factor in quality.ts, which used to carry its own copy of 14
// and 30 with nothing tying the two together.
export const ROOM_TEMP_LOW_C = 14;
export const ROOM_TEMP_HIGH_C = 30;

// Sum of every fixed-duration step around the variable bulk-cold leg
// (prep + autolyse + mix + initial bulk-room + divide + final proof). Lets the
// night-window adjuster map a candidate coldMin back to a prepAt without
// rebuilding the step list. autolyseMin is 0 whenever no autolyse is scheduled.
function coldPrePostOffsetMin(mixDurationMin: number, autolyseMin: number): number {
	return (
		COLD_FINAL_PROOF_MIN +
		DIVIDE_MIN +
		COLD_INITIAL_BULK_MIN +
		mixDurationMin +
		autolyseMin +
		PREP_MIN
	);
}

// Steps that require the baker to be active. 'final-proof' is passive (balls
// just sit on the counter) and 'ready' is the user-chosen bake moment, so
// neither participates in night-window checks. The pre-ferment mix is brief
// active work at the start of a multi-hour maturation block, so it counts as
// a night-aware action even though the maturation itself is passive.
export const ACTIVE_NIGHT_KINDS: ReadonlySet<ScheduleStepKind> = new Set([
	'preferment-mix',
	'prep',
	'mix',
	'bulk-room',
	'bulk-cold',
	'divide',
	// Loading the divided balls into the fridge is the same wall-clock-bound
	// action as loading the bulk.
	'proof-cold'
]);

// Single source for the night predicate — quality.ts judges steps against
// exactly the window the scheduler dodges.
export function isAtNight(d: Date): boolean {
	const h = d.getHours();
	return h >= NIGHT_START_HOUR || h < NIGHT_END_HOUR;
}

function clusterClean(
	prepAt: Date,
	prefermentOffsetsMin: number[],
	mixDurationMin: number,
	autolyseMin: number,
	ballProofCold: boolean
): boolean {
	// The autolyse rest sits between prep and mix, so it pushes mix and
	// everything after it later by autolyseMin (0 when no autolyse).
	const preMix = PREP_MIN + autolyseMin;
	const offsets = [
		...prefermentOffsetsMin.map((m) => -m),
		0,
		preMix,
		preMix + mixDurationMin,
		preMix + mixDurationMin + COLD_INITIAL_BULK_MIN
	];
	// With a cold ball proof, divide and the fridge-loading moment both sit in
	// the pre-cold cluster (nothing active remains after the cold leg).
	if (ballProofCold) {
		offsets.push(preMix + mixDurationMin + COLD_INITIAL_BULK_MIN + DIVIDE_MIN);
	}
	for (const o of offsets) {
		if (isAtNight(new Date(prepAt.getTime() + o * 60_000))) return false;
	}
	return true;
}

// Find a cold-bulk duration in [0, naturalColdMin] that keeps every pre-cold
// action step out of the night window, preferring the candidate closest to the
// natural value. The search never extends above naturalColdMin — that would
// pull the first step before startAt, which the schedule contract forbids.
// Returns the natural value untouched if no clean coldMin exists.
function adjustColdMinForNight(
	readyBy: Date,
	naturalColdMin: number,
	prefermentOffsetsMin: number[],
	mixDurationMin: number,
	autolyseMin: number,
	ballProofCold: boolean
): number {
	// The fixed minutes around the variable cold leg sum identically for both
	// cold-leg positions — only the order of divide and the leg differs.
	const prepAtFor = (cm: number) =>
		new Date(readyBy.getTime() - (coldPrePostOffsetMin(mixDurationMin, autolyseMin) + cm) * 60_000);

	for (let cm = naturalColdMin; cm >= 0; cm--) {
		if (
			clusterClean(prepAtFor(cm), prefermentOffsetsMin, mixDurationMin, autolyseMin, ballProofCold)
		)
			return cm;
	}
	return naturalColdMin;
}

// Sourdough recipes use the starter itself as their pre-ferment — adding a
// biga/poolish on top would stack two cultures, which is not what the user
// wants. Centralising this rule here keeps the bakers' module and UI from
// having to repeat the same check.
export function effectivePreFerments(inputs: DoughInputs): PreFermentSpec[] {
	if (inputs.yeastType === 'sourdough') return [];
	return inputs.preFerments;
}

/** One pre-ferment's wall-clock duration, as the schedule reserves it. */
interface PrefermentDuration {
	type: PreFermentSpec['type'];
	min: number;
}

// Everything both legs need to work out. Assembled once by computeSchedule,
// which owns the reading of the inputs; the legs only decide how the time is
// spent, which is the part that differs between them.
interface PlanArgs {
	inputs: DoughInputs;
	totalAvailableMin: number;
	prefermentDurationsMin: PrefermentDuration[];
	/** The longest pre-ferment — they mature in parallel and all end at prep. */
	naturalPrefermentMin: number;
	/** Flour-share-weighted fermentation phases for a set of pre-ferment durations. */
	prefermentPhases: (durations: PrefermentDuration[]) => FermentPhase[];
	mixDurationMin: number;
	autolyseMin: number;
}

// Each mode chooses the fermentation phases and where every step falls. The two
// cold-bulk figures are the pre-shift, pre-clamp values the recipe-fit score
// measures the delivered schedule against — room mode has no cold leg, so it
// reports null for both.
interface FermentPlan {
	phases: FermentPhase[];
	steps: ScheduleStep[];
	naturalColdBulkMin: number | null;
	desiredColdBulkMin: number | null;
}

// Cold: a fixed frame — prep, autolyse, mix, an hour of room bulk, divide, and
// four hours on the counter at the end — with one variable leg in the fridge
// soaking up whatever time is left.
function coldSchedule({
	inputs,
	totalAvailableMin,
	prefermentDurationsMin,
	naturalPrefermentMin,
	prefermentPhases,
	mixDurationMin,
	autolyseMin
}: PlanArgs): FermentPlan {
	const fixedMin =
		PREP_MIN +
		autolyseMin +
		mixDurationMin +
		COLD_INITIAL_BULK_MIN +
		DIVIDE_MIN +
		COLD_FINAL_PROOF_MIN;
	// Cold mode is only entered when totalAvailable − naturalPreferment ≥ 16 h,
	// so this is always ≥ ~10 h — the pre-ferment-overflow branch room mode
	// carries cannot fire here.
	const desired = totalAvailableMin - fixedMin - naturalPrefermentMin;
	// Cap cold-bulk at the 48 h ceiling. We do NOT clamp UP to the 12 h floor —
	// that would pull the schedule's first step before startAt, which the
	// contract forbids. Sub-floor cold-bulk is allowed, and flagged by the
	// recipe-fit score instead.
	const naturalColdMin = Math.min(COLD_BULK_CEIL_MIN, desired);
	const ballProofCold = inputs.ballProof === 'cold';
	const coldMin = adjustColdMinForNight(
		inputs.readyBy,
		naturalColdMin,
		prefermentDurationsMin.map((d) => d.min),
		mixDurationMin,
		autolyseMin,
		ballProofCold
	);

	return {
		phases: [
			...prefermentPhases(prefermentDurationsMin),
			{ hours: (COLD_INITIAL_BULK_MIN + COLD_FINAL_PROOF_MIN) / 60, tempC: inputs.roomTempC },
			{ hours: coldMin / 60, tempC: inputs.fridgeTempC }
		],
		steps: buildSteps({
			readyBy: inputs.readyBy,
			prefermentDurationsMin,
			mixDurationMin,
			bulkRoomMin: COLD_INITIAL_BULK_MIN,
			bulkColdMin: coldMin,
			ballProofCold,
			finalProofMin: COLD_FINAL_PROOF_MIN,
			autolyseMin
		}),
		naturalColdBulkMin: naturalColdMin,
		desiredColdBulkMin: desired
	};
}

// Room: no fridge leg, so the whole window minus the hands-on steps and the
// pre-ferments is fermentation, split between bulk and final proof.
function roomSchedule({
	inputs,
	totalAvailableMin,
	prefermentDurationsMin,
	naturalPrefermentMin,
	prefermentPhases,
	mixDurationMin,
	autolyseMin
}: PlanArgs): FermentPlan {
	const roomFixedMin = PREP_MIN + autolyseMin + mixDurationMin + DIVIDE_MIN;
	const fermentBudget = totalAvailableMin - roomFixedMin - naturalPrefermentMin;

	let durations = prefermentDurationsMin;
	let bulkMin: number;
	let finalProofMin: number;

	if (fermentBudget >= 0) {
		// Pre-ferments fit; the rest goes to bulk + final-proof in roughly a 2:1
		// ratio. Both can shrink to 0 if the window is very tight.
		finalProofMin = Math.min(90, Math.floor(fermentBudget / 3));
		bulkMin = fermentBudget - finalProofMin;
	} else {
		// The longest pre-ferment alone overflows. Cap every pre-ferment at the
		// wall budget so first-step >= startAt still holds — shorter ones may fit
		// untouched. Bulk and final-proof are 0.
		//
		// Degenerate exception: when the window is shorter than the fixed hands-on
		// steps themselves (totalAvailableMin < roomFixedMin — 45–55 min, or 75–85
		// with the autolyse rest in front of the mix), the budget bottoms out at 0
		// but prep (+ autolyse) + mix + divide keep their physical durations
		// anchored to readyBy — the first step lands BEFORE startAt. We never
		// compress fixed steps or slip readyBy; instead the schedule is honest about
		// being infeasible: roomFixedMin is always well below ROOM_MIN_TOTAL_MIN, so
		// the 'too-short' warning (feasible = false, quality.ts's 'infeasible' factor)
		// has already fired by the time this runs.
		const budget = Math.max(0, totalAvailableMin - roomFixedMin);
		durations = durations.map((d) => ({ ...d, min: Math.min(d.min, budget) }));
		bulkMin = 0;
		finalProofMin = 0;
	}

	return {
		phases: [
			...prefermentPhases(durations),
			{ hours: (bulkMin + finalProofMin) / 60, tempC: inputs.roomTempC }
		],
		steps: buildSteps({
			readyBy: inputs.readyBy,
			prefermentDurationsMin: durations,
			mixDurationMin,
			bulkRoomMin: bulkMin,
			bulkColdMin: null,
			ballProofCold: false,
			finalProofMin,
			autolyseMin
		}),
		naturalColdBulkMin: null,
		desiredColdBulkMin: null
	};
}

export function computeSchedule(inputs: DoughInputs): ComputedSchedule {
	const preFerments = effectivePreFerments(inputs);
	const mixDurationMin = mixMin(inputs.mixingMethod);
	// Autolyse applies only with no pre-ferment (a biga/poolish already rests
	// the flour). It's a fixed non-fermenting rest between prep and mix, so like
	// the mix minutes it reduces the ferment budget deterministically — the
	// yeast solve compensates. 0 means no autolyse step is emitted.
	const autolyseMin = preFerments.length === 0 && inputs.autolyse ? AUTOLYSE_MIN : 0;
	const totalAvailableMin = Math.floor(
		(inputs.readyBy.getTime() - inputs.startAt.getTime()) / 60_000
	);
	// Temperature-driven wall-clock duration per pre-ferment, clamped to the
	// [8, 24] h band in fermentation.prefermentDurationHours. All pre-ferments
	// mature in parallel and end at prep, so the schedule only reserves the
	// longest one; shorter ones start later inside that window. Durations may
	// still be shrunk below the natural values if the wall-clock window can't
	// accommodate them (see the room-mode overflow branch).
	// Pre-ferments mature wherever the user says they do — a 17 °C cellar
	// biga runs much longer than a countertop one. null follows the room.
	const prefermentTempC = inputs.preFermentTempC ?? inputs.roomTempC;
	const prefermentDurationsMin: PrefermentDuration[] = preFerments.map((pf) => ({
		type: pf.type,
		min: Math.round(prefermentDurationHours(pf.type, prefermentTempC) * 60)
	}));
	const naturalPrefermentMin = prefermentDurationsMin.reduce((max, d) => Math.max(max, d.min), 0);
	// Yeast splits across the pre-ferments proportional to flour share, so
	// each pre-ferment's equivalent hours count only for the yeast fraction
	// it carries: eq = Σ wᵢ · hoursᵢ · f(T). With a single pre-ferment w = 1,
	// which reproduces the pre-v4 solve exactly.
	const totalShare = preFerments.reduce((sum, pf) => sum + pf.flourPercent, 0);
	const prefermentPhases = (durations: PrefermentDuration[]): FermentPhase[] =>
		durations.map((d, i) => ({
			hours: (preFerments[i].flourPercent / totalShare) * (d.min / 60),
			tempC: prefermentTempC
		}));
	const warnings: ScheduleWarning[] = [];

	if (inputs.roomTempC < ROOM_TEMP_LOW_C) warnings.push('too-cold');
	if (inputs.roomTempC > ROOM_TEMP_HIGH_C) warnings.push('too-warm');

	// Cold mode is gated on the time available AFTER the natural pre-ferment
	// fits — a 17 h window with a 12 h poolish leaves 5 h, well in room-mode
	// territory. Below the threshold the math also doesn't try to schedule a
	// cold ferment that wouldn't develop properly. With no fridge the whole
	// window stays on the counter however long it is — the AVPN disciplinare's
	// 24 h dough — and the yeast solve simply runs room legs for all of it.
	const availableMin = totalAvailableMin - naturalPrefermentMin;
	const useCold = availableMin / 60 >= coldSwitchHours(inputs.noFridge);
	const mode: FermentMode = useCold ? 'cold' : 'room';
	const feasible = totalAvailableMin >= ROOM_MIN_TOTAL_MIN;
	if (!feasible) warnings.push('too-short');

	// Flour-strength tolerance. Advisory: the band is compared against the
	// window the user already chose and never feeds back into the solve, so
	// the schedule (and every gram of every ingredient) is identical whether a
	// flour is stated or not. null = no flour stated, no opinion.
	//
	// Judged on the hours AFTER the final mix, not the whole window (issue
	// #397). The bands are calibrated on the mills' published windows, which are
	// direct-dough figures and so run from the mix; and the flour that sees a
	// biga's hours is the biga's own portion, not the bag the rest of the dough
	// is made from. Italian practice quotes the two separately for that reason
	// ("biga 16 h, poi 6 h"). The pre-ferment flour is not judged at all: the
	// app does not ask which flour goes into it.
	if (inputs.flourW !== null) {
		const band = flourWindowHours(inputs.flourW, mode);
		const windowHours = Math.max(0, availableMin) / 60;
		if (windowHours > band.max) warnings.push('flour-window-long');
		else if (windowHours < band.min) warnings.push('flour-window-short');
	}

	// Which leg spends the window is the one real fork in the schedule, and it is
	// now the whole of it: everything above is reading the inputs, everything
	// below is assembling the answer.
	const plan = (mode === 'cold' ? coldSchedule : roomSchedule)({
		inputs,
		totalAvailableMin,
		prefermentDurationsMin,
		naturalPrefermentMin,
		prefermentPhases,
		mixDurationMin,
		autolyseMin
	});
	const { steps, phases } = plan;
	const saltAdjustment = saltAdjustmentFor(inputs, mode, feasible);
	const yeastPct = yeastPercentForPhases(inputs.yeastType, phases, saltAdjustment?.factor);

	const freshEquivalentPct = freshEquivalentPercent(yeastPct, inputs.yeastType);
	if (freshEquivalentPct > 0 && freshEquivalentPct < YEAST_PCT_LOW) warnings.push('yeast-tiny');
	if (freshEquivalentPct > YEAST_PCT_HIGH) warnings.push('yeast-large');

	// Cold mode shifts coldMin to avoid the night window for the pre-cold
	// cluster, but the post-cold divide is anchored to readyBy and room mode
	// has no slack — warn if anything still lands at night.
	if (steps.some((s) => ACTIVE_NIGHT_KINDS.has(s.kind) && isAtNight(s.at))) {
		warnings.push('night-step');
	}

	const ingredients = computeIngredients({
		pizzaCount: inputs.pizzaCount,
		ballWeight: inputs.ballWeight,
		hydration: inputs.hydration,
		saltPercent: inputs.saltPercent,
		oilPercent: inputs.oilPercent,
		sugarPercent: inputs.sugarPercent,
		yeastPercent: yeastPct,
		yeastType: inputs.yeastType,
		starterHydration: inputs.starterHydration,
		preFerments
	});

	// Unclamped pre-ferment durations the math wanted at this temperature — the
	// "natural" values the [8, 24] h clamp may have pulled in. Quality scoring
	// uses the gap between these and the actual step durations, matched by type.
	const naturalPreferments = preFerments.map((pf) => ({
		type: pf.type,
		naturalHours: prefermentRefHours(pf.type) / temperatureFactor(prefermentTempC)
	}));

	return {
		mode,
		steps,
		ingredients,
		feasible,
		yeastPercent: yeastPct,
		saltAdjustment,
		yeastType: inputs.yeastType,
		preFerments,
		warnings,
		pizzaCount: inputs.pizzaCount,
		ballWeight: inputs.ballWeight,
		mixingMethod: inputs.mixingMethod,
		preFermentTempC: preFerments.length > 0 ? inputs.preFermentTempC : null,
		idealWaterTempC: idealMixWaterTempC(inputs.roomTempC, inputs.mixingMethod),
		naturalColdBulkMin: plan.naturalColdBulkMin,
		desiredColdBulkMin: plan.desiredColdBulkMin,
		naturalPreferments,
		prefermentReserveMin: naturalPrefermentMin
	};
}

function subMin(d: Date, min: number): Date {
	return new Date(d.getTime() - min * 60_000);
}

interface BuildArgs {
	readyBy: Date;
	prefermentDurationsMin: Array<{ type: PreFermentSpec['type']; min: number }>;
	mixDurationMin: number;
	bulkRoomMin: number;
	// `null` ⇒ room-only schedule (no cold leg). Non-null ⇒ a cold leg either
	// as bulk-cold before divide (classic) or as proof-cold after divide
	// (ballProofCold) — same length, different position.
	bulkColdMin: number | null;
	ballProofCold: boolean;
	finalProofMin: number;
	// Flour + water rest between prep and mix. 0 ⇒ no autolyse step is emitted.
	autolyseMin: number;
}

function buildSteps({
	readyBy,
	prefermentDurationsMin,
	mixDurationMin,
	bulkRoomMin,
	bulkColdMin,
	ballProofCold,
	finalProofMin,
	autolyseMin
}: BuildArgs): ScheduleStep[] {
	const finalProofAt = subMin(readyBy, finalProofMin);
	// Cold ball proof slides the cold leg to the other side of divide; every
	// other distance stays identical, so prep lands on the same minute either
	// way and the yeast solve is untouched.
	const proofColdAt =
		bulkColdMin !== null && ballProofCold ? subMin(finalProofAt, bulkColdMin) : null;
	const divideAt = subMin(proofColdAt ?? finalProofAt, DIVIDE_MIN);
	const bulkColdAt = bulkColdMin !== null && !ballProofCold ? subMin(divideAt, bulkColdMin) : null;
	const bulkRoomAt = subMin(bulkColdAt ?? divideAt, bulkRoomMin);
	const mixAt = subMin(bulkRoomAt, mixDurationMin);
	// Autolyse rests between prep and mix; prep slides earlier to make room.
	const autolyseAt = autolyseMin > 0 ? subMin(mixAt, autolyseMin) : mixAt;
	const prepAt = subMin(autolyseAt, PREP_MIN);

	const steps: ScheduleStep[] = [];
	// One row per pre-ferment covers the brief active mixing plus the long
	// maturation — the schedule table reads "until prep at HH:MM" from the
	// duration. All end at prep, so the longest starts first; emitting
	// longest-first keeps the list in forward time order (the sort is stable,
	// preserving canonical biga-first order on equal durations).
	for (const d of [...prefermentDurationsMin].sort((a, b) => b.min - a.min)) {
		steps.push({
			kind: 'preferment-mix',
			at: subMin(prepAt, d.min),
			durationMinutes: d.min,
			preFermentType: d.type
		});
	}
	steps.push({ kind: 'prep', at: prepAt, durationMinutes: PREP_MIN });
	if (autolyseMin > 0) {
		steps.push({ kind: 'autolyse', at: autolyseAt, durationMinutes: autolyseMin });
	}
	steps.push({ kind: 'mix', at: mixAt, durationMinutes: mixDurationMin });
	steps.push({ kind: 'bulk-room', at: bulkRoomAt, durationMinutes: bulkRoomMin });
	if (bulkColdAt !== null && bulkColdMin !== null) {
		steps.push({ kind: 'bulk-cold', at: bulkColdAt, durationMinutes: bulkColdMin });
	}
	steps.push({ kind: 'divide', at: divideAt, durationMinutes: DIVIDE_MIN });
	if (proofColdAt !== null && bulkColdMin !== null) {
		steps.push({ kind: 'proof-cold', at: proofColdAt, durationMinutes: bulkColdMin });
	}
	steps.push({ kind: 'final-proof', at: finalProofAt, durationMinutes: finalProofMin });
	steps.push({ kind: 'ready', at: readyBy, durationMinutes: 0 });
	return steps;
}
