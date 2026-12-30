// Non-sourdough types all drive the same fresh-calibrated model; their masses
// differ by yeastMassFactor in fermentation.ts.
export type YeastType = 'fresh' | 'instant' | 'active-dry' | 'sourdough';

// Where the cold leg happens in cold mode: 'room' = classic bulk-cold then
// divide with a room-temperature ball proof (the pre-v4 shape); 'cold' =
// divide first, then the balls proof in the fridge and temper on the counter.
// Room mode has no cold leg, so the choice is inert there.
export type BallProof = 'room' | 'cold';

// A spiral mixer transfers energy into the dough most efficiently (shortest
// knead, most friction heat); a stand/planetary mixer with a dough hook needs
// longer and runs cooler; hand kneading is the slowest and coolest. Legacy
// v4.0 links encoded 'machine' — that was calibrated on a spiral, so the
// decoder maps it there.
export type MixingMethod = 'spiral' | 'stand' | 'hand';

export type PreFermentType = 'none' | 'biga' | 'poolish';

export interface PreFermentSpec {
	type: Exclude<PreFermentType, 'none'>;
	flourPercent: number;
}

export interface DoughInputs {
	readyBy: Date;
	startAt: Date;
	pizzaCount: number;
	ballWeight: number;
	hydration: number;
	saltPercent: number;
	// Keep the opt-in when an edit temporarily takes the recipe out of scope.
	saltAdjustment: boolean;
	// Optional baker's-percentage additions. 0 = absent. They expand pctSum
	// like salt does: every gram of oil/sugar is a separately-weighed mass
	// that comes out of the ball-weight budget.
	oilPercent: number;
	sugarPercent: number;
	yeastType: YeastType;
	starterHydration: number;
	roomTempC: number;
	fridgeTempC: number;
	// Where the pre-ferments mature. null = on the counter at roomTempC; a
	// number means a cellar or wine fridge — durations and the yeast solve
	// use it for the pre-ferment legs only.
	preFermentTempC: number | null;
	ballProof: BallProof;
	// Keep the whole ferment on the counter, whatever the window (the AVPN
	// disciplinare's 12–24 h at room temperature or in an 18–20 °C cabinet).
	// Off = the 16 h cold switch decides; on = the schedule never enters cold
	// mode, so fridgeTempC and ballProof are inert.
	noFridge: boolean;
	mixingMethod: MixingMethod;
	// Chopin alveograph strength of the flour. null = not stated (every
	// pre-v6 share-link), which switches the tolerance check off entirely.
	// Advisory only: W predicts how long the gluten survives fermenting, not
	// how much water it takes, so it never enters the ingredient math or the
	// yeast solve — it only bounds the sensible window (issue #260).
	flourW: number | null;
	// Rest flour and water before salt and yeast go in — a short passive
	// gluten-development phase. Applies only when no pre-ferment is used (a
	// biga/poolish already gives the flour an extended hydrating rest); the
	// schedule ignores it while a pre-ferment is enabled, but the choice is
	// retained so toggling a pre-ferment off restores it.
	autolyse: boolean;
	// Pre-ferments mature in parallel, each ending at prep. Empty = none.
	// Types are unique (the form exposes one toggle per type) and the list is
	// kept in canonical biga-first order. Σ flourPercent ≤ 80.
	preFerments: PreFermentSpec[];
}

export interface Ingredients {
	flour: number;
	water: number;
	salt: number;
	yeast: number;
	// 0 when the recipe doesn't call for them. UI hides the rows on 0.
	oil: number;
	sugar: number;
	totalDough: number;
	// One pre-dough per enabled pre-ferment; empty when the recipe has none.
	// The solved yeast mass is split across the entries proportional to their
	// flour share — the main dough carries no yeast whenever this is non-empty.
	preFerments: Array<{
		type: Exclude<PreFermentType, 'none'>;
		flour: number;
		water: number;
		yeast: number;
	}>;
}

export type ScheduleStepKind =
	| 'preferment-mix'
	| 'prep'
	// Flour + water rest between prep and mix; only present with no pre-ferment
	// and inputs.autolyse. Passive — carries no ingredients and no yeast.
	| 'autolyse'
	| 'mix'
	| 'bulk-room'
	| 'bulk-cold'
	| 'divide'
	// The cold leg after divide when ballProof === 'cold' — same length and
	// temperature as bulk-cold, different position and copy.
	| 'proof-cold'
	| 'final-proof'
	| 'ready';

export interface ScheduleStep {
	kind: ScheduleStepKind;
	at: Date;
	durationMinutes: number;
	// Set only on 'preferment-mix' steps — with biga and poolish running in
	// parallel the schedule emits one such step per pre-ferment, and copy,
	// row keys and calendar UIDs all need to tell them apart.
	preFermentType?: Exclude<PreFermentType, 'none'>;
}

export type FermentMode = 'room' | 'cold';

export interface SaltAdjustment {
	/** Bounded for the yeast estimate only. The recipe still weighs the full salt input. */
	saltPercent: number;
	factor: number;
}

export interface ComputedSchedule {
	mode: FermentMode;
	steps: ScheduleStep[];
	ingredients: Ingredients;
	feasible: boolean;
	yeastPercent: number;
	/** Null when the experiment is off or doesn't apply to this schedule. */
	saltAdjustment: SaltAdjustment | null;
	yeastType: YeastType;
	// Pre-ferments actually used to build the schedule. May be empty even
	// when DoughInputs.preFerments was set (sourdough collapses them).
	preFerments: PreFermentSpec[];
	warnings: ScheduleWarning[];
	pizzaCount: number;
	ballWeight: number;
	mixingMethod: MixingMethod;
	// Effective maturation temperature of the pre-ferments, null when they
	// simply follow roomTempC — copy renders a note only when it differs.
	preFermentTempC: number | null;
	idealWaterTempC: number;
	// Pre-clamp / pre-shift values used by the recipe fit-score metric. A
	// "perfect" schedule keeps the actual durations equal to these naturals;
	// quality.ts deducts a percentage for each gap. Null when the field
	// doesn't apply (cold-only fields in room mode); naturalPreferments is
	// empty when no pre-ferment is set, with one entry per pre-ferment
	// matched to its step via ScheduleStep.preFermentType.
	naturalColdBulkMin: number | null;
	desiredColdBulkMin: number | null;
	naturalPreferments: Array<{ type: Exclude<PreFermentType, 'none'>; naturalHours: number }>;
	// Minutes of the window reserved for the longest pre-ferment at its clamped
	// natural length (0 without one). The window minus this is the time the
	// final dough ferments after its own mix — what the cold/room switch and the
	// flour-tolerance check are judged on (issue #397).
	prefermentReserveMin: number;
}

export type ScheduleWarning =
	| 'too-short'
	| 'too-cold'
	| 'too-warm'
	| 'yeast-tiny'
	| 'yeast-large'
	| 'night-step'
	// The window sits outside what the stated flour strength tolerates.
	// 'long' is the one that spoils dough (gluten breaks down); 'short' just
	// means the flour is stronger than this bake needs.
	| 'flour-window-short'
	| 'flour-window-long';
