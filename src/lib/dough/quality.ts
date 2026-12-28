import {
	freshEquivalentPercent,
	PREFERMENT_MAX_HOURS,
	PREFERMENT_MIN_HOURS,
	YEAST_PCT_HIGH,
	YEAST_PCT_LOW
} from './fermentation';
import { flourWindowHours } from './flour';
import {
	ACTIVE_NIGHT_KINDS,
	COLD_BULK_CEIL_MIN,
	COLD_BULK_FLOOR_MIN,
	isAtNight,
	ROOM_TEMP_HIGH_C,
	ROOM_TEMP_LOW_C
} from './schedule';
import type { ComputedSchedule, DoughInputs, ScheduleStep } from './types';

// Schedule-imperfection penalties (0–100 scale). The UI renders the score as
// 0–5 stars (one star per 20 points), so rates are tuned generously — 2 h
// shaved off the cold bulk by the night guard costs ~6 points and still reads
// as 5 stars; only real stacking of problems pulls a recipe below 4. A
// residual night-step warning is a bigger ding because nothing the math did
// managed to dodge it.
// Infeasibility is the largest penalty: the dough literally can't ferment in
// the window.
const SHIFT_PCT_PER_HOUR = 3;
const CLAMP_PCT_PER_HOUR = 4;
const NIGHT_STEP_PENALTY = 20;
const INFEASIBLE_PENALTY = 60;
const MAX_SHIFT_DEDUCT = 20;
const MAX_CLAMP_DEDUCT = 20;

// KPI bands. Inputs inside the band score 100; each unit outside subtracts the
// per-unit rate, capped at the factor's max deduction so one extreme input
// can't pin the score to 0 by itself. Salt and ball weight are the AVPN
// disciplinare's (2024, issue #422); hydration and the temperatures describe
// contemporary Neapolitan practice and differ from it on purpose. The defaults
// from docs/implementation.md (280 g / 70 % / 3 % salt / 22 °C / 4 °C) all sit inside their
// band — 280 g on the ball band's top edge — so a defaults-only recipe scores
// 100.
const HYDRATION_LOW = 60;
const HYDRATION_HIGH = 80;
const HYDRATION_PCT_PER_POINT = 1;
const HYDRATION_MAX_DEDUCT = 10;

// 40–60 g of salt per litre of water against 1.6–1.8 kg of flour: 40/1800 is
// 2.22 %, rounded to 2.2 as the disciplinare's readers quote it; 60/1600 is
// exactly 3.75 %.
const SALT_LOW = 2.2;
const SALT_HIGH = 3.75;
const SALT_PCT_PER_POINT = 4;
const SALT_MAX_DEDUCT = 10;

const BALL_LOW = 200;
const BALL_HIGH = 280;
const BALL_PCT_PER_GRAM = 0.1;
const BALL_MAX_DEDUCT = 8;

// The room band is schedule.ts's ROOM_TEMP_{LOW,HIGH}_C — the same edges the
// too-cold / too-warm warnings fire on, imported so the two can't drift apart.
const ROOM_TEMP_PCT_PER_DEGREE = 1.5;
const ROOM_TEMP_MAX_DEDUCT = 8;

const FRIDGE_TEMP_LOW = 2;
const FRIDGE_TEMP_HIGH = 8;
const FRIDGE_TEMP_PCT_PER_DEGREE = 1.5;
const FRIDGE_TEMP_MAX_DEDUCT = 8;

// Hours of window outside what the stated flour strength tolerates. Rated
// below the temperature factors: the tolerance table its anchors come from is
// itself "a very broad and general reference", so a couple of hours over the
// edge should not cost a star on its own. Null flourW skips the factor.
const FLOUR_WINDOW_PCT_PER_HOUR = 1.5;
const FLOUR_WINDOW_MAX_DEDUCT = 12;

// The yeast band is fermentation.ts's YEAST_PCT_{LOW,HIGH} — the same edges
// the yeast-tiny / yeast-large warnings fire on, imported so the score cannot
// deduct where no warning shows.
const YEAST_EXTREME_PENALTY = 8;

// Sub-minute drift between natural and actual is rounding noise, not a real
// deviation; below this we don't flag or deduct.
const SHIFT_NOISE_FLOOR_MIN = 1;
// Same floor for the pre-ferment clamp deltas, which are measured in hours —
// a fraction-of-a-minute band overshoot must not emit a ≈ 0.001 h factor row.
const PREFERMENT_CLAMP_NOISE_FLOOR_HOURS = SHIFT_NOISE_FLOOR_MIN / 60;

export type StepQualityFlag =
	| 'night'
	| 'cold-bulk-shifted'
	| 'cold-bulk-clamped-short'
	| 'cold-bulk-clamped-long'
	| 'preferment-clamped-short'
	| 'preferment-clamped-long';

export type FitFactor =
	// Schedule-imperfection factors (the math couldn't deliver the natural
	// timing or had to compromise the user's intent to dodge night).
	| 'cold-bulk-shifted'
	| 'cold-bulk-clamped-short'
	| 'cold-bulk-clamped-long'
	| 'preferment-clamped-short'
	| 'preferment-clamped-long'
	| 'night-step'
	| 'infeasible'
	// Recipe-input KPI factors (deviation from contemporary Neapolitan).
	| 'hydration-off'
	| 'salt-off'
	| 'ball-weight-off'
	| 'room-temp-off'
	| 'fridge-temp-off'
	| 'yeast-extreme'
	| 'flour-window-off';

export interface FitFactorDetail {
	factor: FitFactor;
	// Magnitude of deviation, units depend on the factor:
	//   cold-bulk-shifted → hours the night guard shortened the cold leg by
	//   clamp factors → hours
	//   hydration-off, salt-off → percentage points outside the band
	//   ball-weight-off → grams outside the band
	//   room-temp-off, fridge-temp-off → degrees outside the band
	//   yeast-extreme, night-step, infeasible → 0 (binary)
	// The UI inlines this value into the localized factor label.
	delta: number;
}

export interface FitScore {
	// 0–100. 100 = actual schedule matches what the math wanted (no clamps,
	// no night-shift, feasible) AND every recipe input lands within the
	// contemporary Neapolitan band.
	score: number;
	factors: FitFactorDetail[];
}

function isNightStep(step: ScheduleStep): boolean {
	return ACTIVE_NIGHT_KINDS.has(step.kind) && isAtNight(step.at);
}

// The variable cold leg: bulk-cold classically, proof-cold with a cold ball
// proof — same length semantics, so the quality factors treat them alike.
function isColdLeg(kind: ScheduleStep['kind']): boolean {
	return kind === 'bulk-cold' || kind === 'proof-cold';
}

// Minutes the night guard took off the cold leg. It can only ever shorten it:
// adjustColdMinForNight searches downward from the natural length, because
// lengthening would pull the first step before startAt (issue #78). So the
// difference is one-signed, and a negative one — which no schedule produces —
// simply falls under the noise floor with the sub-minute drift.
function coldBulkShrinkMin(schedule: ComputedSchedule): number {
	if (schedule.mode !== 'cold' || schedule.naturalColdBulkMin === null) return 0;
	// In cold mode schedule.ts always emits exactly one cold-leg step, so the
	// find is guaranteed to succeed — the `!` reflects that invariant.
	const actual = schedule.steps.find((s) => isColdLeg(s.kind))!;
	const shrink = schedule.naturalColdBulkMin - actual.durationMinutes;
	return shrink < SHIFT_NOISE_FLOOR_MIN ? 0 : shrink;
}

function coldBulkClampMin(schedule: ComputedSchedule): { short: number; long: number } {
	if (
		schedule.mode !== 'cold' ||
		schedule.naturalColdBulkMin === null ||
		schedule.desiredColdBulkMin === null
	) {
		return { short: 0, long: 0 };
	}
	const short = Math.max(0, COLD_BULK_FLOOR_MIN - schedule.desiredColdBulkMin);
	const long = Math.max(0, schedule.desiredColdBulkMin - COLD_BULK_CEIL_MIN);
	return { short, long };
}

function prefermentClampHours(
	schedule: ComputedSchedule,
	entry: ComputedSchedule['naturalPreferments'][number]
): { short: number; long: number } {
	// Actual duration on the emitted step — may be < natural when the wall-clock
	// window was too tight to fit the pre-ferment and we shrank it to honour
	// startAt. Each naturalPreferments entry has exactly one matching step, so
	// a missing step would be a schedule-shape bug, not an input.
	const actualHours =
		schedule.steps.find((s) => s.kind === 'preferment-mix' && s.preFermentType === entry.type)!
			.durationMinutes / 60;
	// 'short' folds two reasons into one penalty: temperature wanted below
	// MIN, OR time-budget forced actual below MIN. The user reads this as
	// "the pre-ferment is too short" regardless of cause.
	const short = Math.max(0, PREFERMENT_MIN_HOURS - Math.min(entry.naturalHours, actualHours));
	const long = Math.max(0, entry.naturalHours - PREFERMENT_MAX_HOURS);
	return {
		short: short < PREFERMENT_CLAMP_NOISE_FLOOR_HOURS ? 0 : short,
		long: long < PREFERMENT_CLAMP_NOISE_FLOOR_HOURS ? 0 : long
	};
}

function outsideBand(value: number, low: number, high: number): number {
	if (value < low) return low - value;
	if (value > high) return value - high;
	return 0;
}

export function stepQualityFlags(
	step: ScheduleStep,
	schedule: ComputedSchedule
): StepQualityFlag[] {
	const flags: StepQualityFlag[] = [];
	if (isNightStep(step)) flags.push('night');

	if (isColdLeg(step.kind)) {
		if (coldBulkShrinkMin(schedule) > 0) flags.push('cold-bulk-shifted');
		const { short, long } = coldBulkClampMin(schedule);
		if (short > 0) flags.push('cold-bulk-clamped-short');
		if (long > 0) flags.push('cold-bulk-clamped-long');
	}

	if (step.kind === 'preferment-mix') {
		// The step carries its own type, so each parallel pre-ferment is judged
		// against its own natural duration.
		const entry = schedule.naturalPreferments.find((n) => n.type === step.preFermentType)!;
		const { short, long } = prefermentClampHours(schedule, entry);
		if (short > 0) flags.push('preferment-clamped-short');
		if (long > 0) flags.push('preferment-clamped-long');
	}

	return flags;
}

export function recipeFitScore(schedule: ComputedSchedule, inputs: DoughInputs): FitScore {
	const factors: FitFactorDetail[] = [];

	if (!schedule.feasible) factors.push({ factor: 'infeasible', delta: 0 });

	const shrink = coldBulkShrinkMin(schedule);
	if (shrink > 0) factors.push({ factor: 'cold-bulk-shifted', delta: shrink / 60 });

	const coldClamp = coldBulkClampMin(schedule);
	if (coldClamp.short > 0) {
		factors.push({ factor: 'cold-bulk-clamped-short', delta: coldClamp.short / 60 });
	}
	if (coldClamp.long > 0) {
		factors.push({ factor: 'cold-bulk-clamped-long', delta: coldClamp.long / 60 });
	}

	// One clamp check per pre-ferment — with biga and poolish both clamped the
	// same factor can appear twice, each with its own delta.
	for (const entry of schedule.naturalPreferments) {
		const prefClamp = prefermentClampHours(schedule, entry);
		if (prefClamp.short > 0) {
			factors.push({ factor: 'preferment-clamped-short', delta: prefClamp.short });
		}
		if (prefClamp.long > 0) {
			factors.push({ factor: 'preferment-clamped-long', delta: prefClamp.long });
		}
	}

	if (schedule.warnings.includes('night-step')) {
		factors.push({ factor: 'night-step', delta: 0 });
	}

	const hyd = outsideBand(inputs.hydration, HYDRATION_LOW, HYDRATION_HIGH);
	if (hyd > 0) factors.push({ factor: 'hydration-off', delta: hyd });

	const salt = outsideBand(inputs.saltPercent, SALT_LOW, SALT_HIGH);
	if (salt > 0) factors.push({ factor: 'salt-off', delta: salt });

	const ball = outsideBand(inputs.ballWeight, BALL_LOW, BALL_HIGH);
	if (ball > 0) factors.push({ factor: 'ball-weight-off', delta: ball });

	const roomT = outsideBand(inputs.roomTempC, ROOM_TEMP_LOW_C, ROOM_TEMP_HIGH_C);
	if (roomT > 0) factors.push({ factor: 'room-temp-off', delta: roomT });

	// A recipe that never uses the fridge is not judged on its temperature.
	const fridgeT = inputs.noFridge
		? 0
		: outsideBand(inputs.fridgeTempC, FRIDGE_TEMP_LOW, FRIDGE_TEMP_HIGH);
	if (fridgeT > 0) factors.push({ factor: 'fridge-temp-off', delta: fridgeT });

	// Band is picked for the mode the schedule actually resolved to, so the
	// same flour is judged against its cold tolerance on a 24 h plan and its
	// room tolerance on a same-day one. Measured from the final mix, like the
	// warning: the pre-ferment's reserve is not the bag's to tolerate (#397).
	if (inputs.flourW !== null) {
		const band = flourWindowHours(inputs.flourW, schedule.mode);
		const windowMin = (inputs.readyBy.getTime() - inputs.startAt.getTime()) / 60_000;
		const windowHours = Math.max(0, windowMin - schedule.prefermentReserveMin) / 60;
		const flourOff = outsideBand(windowHours, band.min, band.max);
		if (flourOff > 0) factors.push({ factor: 'flour-window-off', delta: flourOff });
	}

	// The band is calibrated for fresh yeast; other carriers convert to
	// fresh-equivalent first (0.5% IDY is a normal 1.5% fresh, and a 20%
	// sourdough starter is a modest 0.2% — without the conversion every
	// sourdough recipe would read as extreme).
	const freshEquivalentPct = freshEquivalentPercent(schedule.yeastPercent, schedule.yeastType);
	if (freshEquivalentPct < YEAST_PCT_LOW || freshEquivalentPct > YEAST_PCT_HIGH) {
		factors.push({ factor: 'yeast-extreme', delta: 0 });
	}

	let deduction = 0;
	for (const f of factors) {
		switch (f.factor) {
			case 'infeasible':
				deduction += INFEASIBLE_PENALTY;
				break;
			case 'night-step':
				deduction += NIGHT_STEP_PENALTY;
				break;
			case 'cold-bulk-shifted':
				deduction += Math.min(MAX_SHIFT_DEDUCT, f.delta * SHIFT_PCT_PER_HOUR);
				break;
			case 'cold-bulk-clamped-short':
			case 'cold-bulk-clamped-long':
			case 'preferment-clamped-short':
			case 'preferment-clamped-long':
				deduction += Math.min(MAX_CLAMP_DEDUCT, f.delta * CLAMP_PCT_PER_HOUR);
				break;
			case 'hydration-off':
				deduction += Math.min(HYDRATION_MAX_DEDUCT, f.delta * HYDRATION_PCT_PER_POINT);
				break;
			case 'salt-off':
				deduction += Math.min(SALT_MAX_DEDUCT, f.delta * SALT_PCT_PER_POINT);
				break;
			case 'ball-weight-off':
				deduction += Math.min(BALL_MAX_DEDUCT, f.delta * BALL_PCT_PER_GRAM);
				break;
			case 'room-temp-off':
				deduction += Math.min(ROOM_TEMP_MAX_DEDUCT, f.delta * ROOM_TEMP_PCT_PER_DEGREE);
				break;
			case 'fridge-temp-off':
				deduction += Math.min(FRIDGE_TEMP_MAX_DEDUCT, f.delta * FRIDGE_TEMP_PCT_PER_DEGREE);
				break;
			case 'yeast-extreme':
				deduction += YEAST_EXTREME_PENALTY;
				break;
			case 'flour-window-off':
				deduction += Math.min(FLOUR_WINDOW_MAX_DEDUCT, f.delta * FLOUR_WINDOW_PCT_PER_HOUR);
				break;
		}
	}

	const score = Math.max(0, Math.min(100, Math.round(100 - deduction)));
	return { score, factors };
}

// The UI shows the fit as 0–5 stars, one per 20 points. Half measures read
// as noise on a star scale, so plain rounding it is.
export function fitStars(score: number): number {
	return Math.round(score / 20);
}
