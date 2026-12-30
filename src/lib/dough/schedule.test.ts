import { describe, expect, it } from 'vitest';
import { prefermentDurationHours } from './fermentation';
import {
	ACTIVE_NIGHT_KINDS,
	AUTOLYSE_MIN,
	COLD_BULK_CEIL_MIN,
	COLD_BULK_FLOOR_MIN,
	COLD_FINAL_PROOF_MIN,
	COLD_INITIAL_BULK_MIN,
	coldSwitchHours,
	computeSchedule,
	COLD_MODE_THRESHOLD_MIN,
	DIVIDE_MIN,
	MIX_MIN_HAND,
	MIX_MIN_SPIRAL,
	MIX_MIN_STAND,
	mixMin,
	NIGHT_END_HOUR,
	NIGHT_START_HOUR,
	PREP_MIN,
	ROOM_MIN_TOTAL_MIN
} from './schedule';
import {
	freshEquivalentPercent,
	YEAST_PCT_HIGH,
	YEAST_PCT_LOW,
	yeastPercentForPhases
} from './fermentation';
import { defaultInputs, findStep } from './testFixtures';
import type { DoughInputs } from './types';

function inDayWindow(d: Date): boolean {
	const h = d.getHours();
	return h >= NIGHT_END_HOUR && h < NIGHT_START_HOUR;
}

// Schedule tests run a 4-pizza recipe so the totalDough invariant is easy
// to eyeball in failures (4 × 280 = 1120). Other dough-side suites use the
// 6-pizza default from testFixtures.
function baseInputs(overrides: Partial<DoughInputs> = {}): DoughInputs {
	return defaultInputs({ pizzaCount: 4, ...overrides });
}

describe('computeSchedule — mode selection', () => {
	it('chooses room mode for short windows', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T13:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(r.mode).toBe('room');
	});

	it('chooses cold mode for long windows', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T19:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(r.mode).toBe('cold');
	});

	it('exactly at threshold flips to cold', () => {
		const now = new Date('2026-05-12T03:00:00Z');
		const readyBy = new Date(now.getTime() + COLD_MODE_THRESHOLD_MIN * 60_000);
		expect(computeSchedule(baseInputs({ startAt: now, readyBy })).mode).toBe('cold');
	});
});

describe('computeSchedule — no fridge', () => {
	// The AVPN disciplinare ferments 12–24 h at room temperature or in an
	// 18–20 °C cabinet and never mentions a fridge. Before v8 the 16 h switch
	// sent the last eight of those hours to the fridge with no way to say no.
	const DAY = {
		startAt: new Date('2026-05-11T19:00:00Z'),
		readyBy: new Date('2026-05-12T19:00:00Z')
	};

	it('places the cold switch at 16 h, and nowhere without a fridge', () => {
		expect(coldSwitchHours(false)).toBe(16);
		expect(coldSwitchHours(true)).toBe(Infinity);
	});

	it('keeps a 24 h window on the counter: no cold leg, the whole budget at room temperature', () => {
		const s = computeSchedule(baseInputs({ ...DAY, autolyse: false, noFridge: true }));
		expect(s.mode).toBe('room');
		expect(s.naturalColdBulkMin).toBeNull();
		expect(s.steps.map((x) => [x.kind, x.durationMinutes])).toEqual([
			['prep', 15],
			['mix', 15],
			['bulk-room', 1305],
			['divide', 15],
			['final-proof', 90],
			['ready', 0]
		]);
		// 24 h minus prep, mix and divide = 23.25 fermenting hours at 22 °C.
		expect(s.yeastPercent).toBe(yeastPercentForPhases('fresh', [{ hours: 23.25, tempC: 22 }]));
		expect(s.yeastPercent).toBeCloseTo(0.068817, 6);
	});

	it('ignores the fridge temperature and the cold ball proof, which only a cold leg reads', () => {
		const plain = computeSchedule(baseInputs({ ...DAY, noFridge: true }));
		const fridgey = computeSchedule(
			baseInputs({ ...DAY, noFridge: true, fridgeTempC: 1, ballProof: 'cold' })
		);
		expect(fridgey.steps).toEqual(plain.steps);
		expect(fridgey.yeastPercent).toBe(plain.yeastPercent);
	});

	it('changes nothing below the switch, so a same-day recipe is identical either way', () => {
		const sameDay = {
			startAt: new Date('2026-05-12T09:00:00Z'),
			readyBy: new Date('2026-05-12T21:00:00Z')
		};
		expect(computeSchedule(baseInputs({ ...sameDay, noFridge: true }))).toEqual(
			computeSchedule(baseInputs({ ...sameDay, noFridge: false }))
		);
	});

	it('judges the flour on its room band, since that is where the dough is', () => {
		// Caputo Pizzeria tolerates 4–10 h at room temperature: a 24 h counter
		// dough is past it, where the same window in the fridge was inside 16–40 h.
		const off = computeSchedule(baseInputs({ ...DAY, flourW: 265, noFridge: true }));
		const on = computeSchedule(baseInputs({ ...DAY, flourW: 265, noFridge: false }));
		expect(off.warnings).toContain('flour-window-long');
		expect(on.warnings).not.toContain('flour-window-long');
	});
});

describe('computeSchedule — feasibility', () => {
	it('flags too-short when window is below the room minimum', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T18:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(r.feasible).toBe(false);
		expect(r.warnings).toContain('too-short');
	});

	it('is feasible at the minimum window', () => {
		const now = new Date('2026-05-12T16:00:00Z');
		const readyBy = new Date(now.getTime() + ROOM_MIN_TOTAL_MIN * 60_000);
		expect(computeSchedule(baseInputs({ startAt: now, readyBy })).feasible).toBe(true);
	});
});

describe('computeSchedule — backwards anchoring', () => {
	it('ends every schedule on the ready-by datetime', () => {
		const r = computeSchedule(baseInputs());
		const last = r.steps[r.steps.length - 1];
		expect(last.kind).toBe('ready');
		expect(last.at.getTime()).toBe(new Date('2026-05-12T19:00:00Z').getTime());
	});

	it('emits steps sorted in forward time order', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		for (let i = 1; i < r.steps.length; i++) {
			expect(r.steps[i].at.getTime()).toBeGreaterThanOrEqual(r.steps[i - 1].at.getTime());
		}
	});

	it('includes a bulk-cold step in cold mode but not in room mode', () => {
		const cold = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		const room = computeSchedule(baseInputs());
		expect(cold.steps.some((s) => s.kind === 'bulk-cold')).toBe(true);
		expect(room.steps.some((s) => s.kind === 'bulk-cold')).toBe(false);
	});
});

describe('computeSchedule — mixing method', () => {
	it('gives the mix step 15 min on the spiral, 20 in the stand mixer, 25 by hand', () => {
		expect(findStep(computeSchedule(baseInputs()), 'mix').durationMinutes).toBe(15);
		expect(
			findStep(computeSchedule(baseInputs({ mixingMethod: 'stand' })), 'mix').durationMinutes
		).toBe(20);
		expect(
			findStep(computeSchedule(baseInputs({ mixingMethod: 'hand' })), 'mix').durationMinutes
		).toBe(25);
	});

	it('keeps the schedule anchored to readyBy — hand mixing eats ferment time, not bake time', () => {
		const machine = computeSchedule(baseInputs());
		const hand = computeSchedule(baseInputs({ mixingMethod: 'hand' }));
		expect(findStep(hand, 'ready').at.getTime()).toBe(findStep(machine, 'ready').at.getTime());
		// The 10 extra mix minutes come out of the room-ferment budget, so the
		// yeast solve sees slightly fewer hours and lands slightly higher.
		expect(hand.yeastPercent).toBeGreaterThan(machine.yeastPercent);
	});

	it('recommends warmer water the less efficient the mixing: spiral < stand < hand', () => {
		const spiral = computeSchedule(baseInputs({ roomTempC: 18 }));
		const stand = computeSchedule(baseInputs({ roomTempC: 18, mixingMethod: 'stand' }));
		const hand = computeSchedule(baseInputs({ roomTempC: 18, mixingMethod: 'hand' }));
		expect(stand.idealWaterTempC).toBeGreaterThan(spiral.idealWaterTempC);
		expect(hand.idealWaterTempC).toBeGreaterThan(stand.idealWaterTempC);
		expect(spiral.mixingMethod).toBe('spiral');
		expect(stand.mixingMethod).toBe('stand');
		expect(hand.mixingMethod).toBe('hand');
	});
});

describe('computeSchedule — dry yeast carriers', () => {
	it('solves instant dry yeast at a third of the fresh mass, active dry at 0.4', () => {
		const fresh = computeSchedule(baseInputs());
		const instant = computeSchedule(baseInputs({ yeastType: 'instant' }));
		const activeDry = computeSchedule(baseInputs({ yeastType: 'active-dry' }));
		expect(instant.yeastPercent).toBeCloseTo(fresh.yeastPercent / 3, 12);
		expect(activeDry.yeastPercent).toBeCloseTo(fresh.yeastPercent * 0.4, 12);
	});

	it('keeps the schedule identical across yeast carriers — only the mass changes', () => {
		const fresh = computeSchedule(baseInputs());
		const instant = computeSchedule(baseInputs({ yeastType: 'instant' }));
		expect(instant.steps.map((s) => s.at.getTime())).toEqual(
			fresh.steps.map((s) => s.at.getTime())
		);
	});

	it('lets dry yeast carry a pre-ferment, unlike sourdough', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				yeastType: 'instant',
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		expect(r.steps.some((s) => s.kind === 'preferment-mix')).toBe(true);
		expect(r.ingredients.yeast).toBe(0);
		expect(r.ingredients.preFerments[0].yeast).toBeGreaterThan(0);
	});

	it('judges the yeast-tiny warning in fresh-equivalent terms', () => {
		// A long cold window that pushes fresh yeast to ~0.03% would push IDY
		// to ~0.01% — the warning must not fire just because IDY grams are
		// smaller for the same leavening power.
		const window = {
			startAt: new Date('2026-05-10T07:00:00Z'),
			readyBy: new Date('2026-05-12T19:00:00Z')
		};
		const fresh = computeSchedule(baseInputs(window));
		const instant = computeSchedule(baseInputs({ ...window, yeastType: 'instant' }));
		expect(instant.warnings.includes('yeast-tiny')).toBe(fresh.warnings.includes('yeast-tiny'));
	});
});

describe('computeSchedule — yeast selection', () => {
	it('uses much less yeast for cold ferment than for a short room ferment', () => {
		const short = computeSchedule(baseInputs());
		const long = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(long.yeastPercent).toBeLessThan(short.yeastPercent);
	});

	it('uses more yeast at colder room temps for the same window', () => {
		const warm = computeSchedule(baseInputs({ roomTempC: 26 }));
		const cool = computeSchedule(baseInputs({ roomTempC: 18 }));
		expect(cool.yeastPercent).toBeGreaterThan(warm.yeastPercent);
	});
});

describe('computeSchedule — ingredient consistency', () => {
	it('returns ingredients that sum to total dough mass', () => {
		const r = computeSchedule(baseInputs());
		const sum =
			r.ingredients.flour + r.ingredients.water + r.ingredients.salt + r.ingredients.yeast;
		expect(sum).toBeCloseTo(r.ingredients.totalDough, 6);
		expect(r.ingredients.totalDough).toBe(4 * 280);
	});
});

describe('computeSchedule — pre-ferment', () => {
	it('prepends preferment-mix at biga reference duration before prep (14 h @ 22°C)', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		expect(r.steps[0].kind).toBe('preferment-mix');
		const prepStep = findStep(r, 'prep');
		const diffMin = (prepStep.at.getTime() - r.steps[0].at.getTime()) / 60_000;
		const expected = prefermentDurationHours('biga', 22) * 60;
		expect(diffMin).toBeCloseTo(expected, 0);
	});

	it('shortens the pre-ferment in a warmer kitchen and lengthens it in a cooler one', () => {
		const warm = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				roomTempC: 26,
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		const cool = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				roomTempC: 18,
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		const durOf = (sched: typeof warm) => findStep(sched, 'preferment-mix').durationMinutes;
		expect(durOf(cool)).toBeGreaterThan(durOf(warm));
	});

	it('does not emit a preferment-mix when no pre-ferment is selected', () => {
		const r = computeSchedule(baseInputs({ preFerments: [] }));
		expect(r.steps.some((s) => s.kind === 'preferment-mix')).toBe(false);
	});

	it('populates ingredients.preFerments when biga is selected', () => {
		const r = computeSchedule(baseInputs({ preFerments: [{ type: 'biga', flourPercent: 30 }] }));
		expect(r.ingredients.preFerments).toHaveLength(1);
		const pf = r.ingredients.preFerments[0];
		expect(pf.flour).toBeGreaterThan(0);
		expect(pf.water).toBeGreaterThan(0);
		expect(pf.yeast).toBeGreaterThan(0);
		// biga is ~50% hydration — water should be roughly half the flour
		expect(pf.water / pf.flour).toBeCloseTo(0.5, 6);
	});

	it('populates ingredients.preFerments when poolish is selected', () => {
		const r = computeSchedule(baseInputs({ preFerments: [{ type: 'poolish', flourPercent: 30 }] }));
		expect(r.ingredients.preFerments).toHaveLength(1);
		// poolish is 100% hydration
		const pf = r.ingredients.preFerments[0];
		expect(pf.water / pf.flour).toBeCloseTo(1, 6);
	});

	it('leaves ingredients.preFerments empty when no pre-ferment is chosen', () => {
		const r = computeSchedule(baseInputs({ preFerments: [] }));
		expect(r.ingredients.preFerments).toHaveLength(0);
	});

	it('schedules the preferment-mix step at or after startAt when night avoidance is not needed', () => {
		// Chosen so the natural schedule already lands every action in daytime
		// (preferment-mix at 20:00 UTC, prep at 08:00 UTC, bake at 13:45 UTC).
		// With night avoidance disabled the system must still honour startAt.
		const startAt = new Date('2026-05-12T20:00:00Z');
		const readyBy = new Date('2026-05-14T13:45:00Z');
		const r = computeSchedule(
			baseInputs({ startAt, readyBy, preFerments: [{ type: 'biga', flourPercent: 30 }] })
		);
		expect(r.steps[0].kind).toBe('preferment-mix');
		expect(r.steps[0].at.getTime()).toBeGreaterThanOrEqual(startAt.getTime());
		expect(r.warnings).not.toContain('night-step');
	});

	it('keeps mass balance with a pre-ferment (main + preferment sums to total)', () => {
		const r = computeSchedule(baseInputs({ preFerments: [{ type: 'biga', flourPercent: 30 }] }));
		const ing = r.ingredients;
		const pf = ing.preFerments[0];
		const sum = ing.flour + ing.water + ing.salt + ing.yeast + pf.flour + pf.water + pf.yeast;
		expect(sum).toBeCloseTo(ing.totalDough, 6);
	});
});

describe('computeSchedule — night-window avoidance', () => {
	it('shifts cold-mode prep out of the night (no preferment)', () => {
		// Natural schedule: 36 h cold ferment → prep at Mon 07:00 UTC (h=7, night).
		// Adjuster must extend or shorten the cold ferment so every action lands
		// in [08:00, 22:00).
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(r.mode).toBe('cold');
		for (const s of r.steps) {
			if (!ACTIVE_NIGHT_KINDS.has(s.kind)) continue;
			expect(inDayWindow(s.at), `${s.kind} at ${s.at.toISOString()} fell in the night`).toBe(true);
		}
		expect(r.warnings).not.toContain('night-step');
	});

	it('shifts cold-mode prep out of the night with a preferment', () => {
		// Natural schedule: prep at Mon 19:00 UTC, but preferment-mix lands ~14 h
		// earlier and could fall in the night window. Adjuster must push the
		// cluster so both prep and preferment-mix sit in daytime.
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-10T19:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		expect(r.mode).toBe('cold');
		for (const s of r.steps) {
			if (!ACTIVE_NIGHT_KINDS.has(s.kind)) continue;
			expect(inDayWindow(s.at), `${s.kind} at ${s.at.toISOString()} fell in the night`).toBe(true);
		}
		expect(r.warnings).not.toContain('night-step');
		// Adjuster shifts coldMin (the whole cluster), not the preferment offset —
		// preferment-mix is still exactly its reference duration before prep.
		const preferment = findStep(r, 'preferment-mix');
		const prep = findStep(r, 'prep');
		const diffMin = (prep.at.getTime() - preferment.at.getTime()) / 60_000;
		expect(diffMin).toBeCloseTo(prefermentDurationHours('biga', 22) * 60, 0);
	});

	it('keeps the schedule ending exactly at readyBy after night avoidance', () => {
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const r = computeSchedule(baseInputs({ startAt: new Date('2026-05-11T07:00:00Z'), readyBy }));
		const last = r.steps[r.steps.length - 1];
		expect(last.kind).toBe('ready');
		expect(last.at.getTime()).toBe(readyBy.getTime());
	});

	it('emits night-step warning when readyBy forces divide into the night', () => {
		// readyBy at 11:00 → final-proof at 07:00, divide at 06:45 — divide is
		// anchored to readyBy via the merged 4 h final-proof and can't be moved.
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-10T07:00:00Z'),
				readyBy: new Date('2026-05-11T11:00:00Z')
			})
		);
		expect(r.mode).toBe('cold');
		expect(r.warnings).toContain('night-step');
	});

	it('emits night-step warning when room mode lands actions at night', () => {
		// 3 h window starting at 03:00 → every action sits in [03:00, 06:00).
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T03:00:00Z'),
				readyBy: new Date('2026-05-12T06:00:00Z')
			})
		);
		expect(r.mode).toBe('room');
		expect(r.warnings).toContain('night-step');
	});
});

describe('computeSchedule — cold-mode threshold boundary', () => {
	it.each([
		{ offsetMin: -1, expected: 'room' as const },
		{ offsetMin: +1, expected: 'cold' as const }
	])('window $offsetMin min from threshold → $expected', ({ offsetMin, expected }) => {
		const startAt = new Date('2026-05-12T03:00:00Z');
		const readyBy = new Date(startAt.getTime() + (COLD_MODE_THRESHOLD_MIN + offsetMin) * 60_000);
		expect(computeSchedule(baseInputs({ startAt, readyBy })).mode).toBe(expected);
	});
});

describe('computeSchedule — sourdough ignores pre-ferment', () => {
	it('drops biga/poolish under sourdough — the starter is the pre-ferment', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				yeastType: 'sourdough',
				starterHydration: 100,
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		expect(r.ingredients.preFerments).toHaveLength(0);
		expect(r.steps.some((s) => s.kind === 'preferment-mix')).toBe(false);
	});

	it('keeps the sourdough mass-balance invariant when a pre-ferment is set but ignored', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				yeastType: 'sourdough',
				starterHydration: 100,
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		const ing = r.ingredients;
		// Sourdough starter is flour + water already accounted for in the
		// flour/water budget — re-adding the 'yeast' field would double-count.
		const sum = ing.flour + ing.water + ing.salt + ing.yeast;
		expect(sum).toBeCloseTo(ing.totalDough, 6);
		expect(ing.totalDough).toBe(4 * 280);
	});
});

describe('computeSchedule — room mode with pre-ferment', () => {
	it('places preferment-mix at poolish reference duration before prep (12 h @ 22°C)', () => {
		// 18 h total window — long enough to fit poolish + minimum room ferment.
		const startAt = new Date('2026-05-11T01:00:00Z');
		const readyBy = new Date('2026-05-11T19:00:00Z');
		const r = computeSchedule(
			baseInputs({ startAt, readyBy, preFerments: [{ type: 'poolish', flourPercent: 30 }] })
		);
		expect(r.mode).toBe('room');
		const preferment = findStep(r, 'preferment-mix');
		const prep = findStep(r, 'prep');
		const diffMin = (prep.at.getTime() - preferment.at.getTime()) / 60_000;
		// 12 h × 60, as a literal: the expectation used to be derived from
		// prefermentDurationHours itself, so the poolish reference was free to move.
		expect(diffMin).toBe(720);
	});
});

describe('computeSchedule — combined biga + poolish', () => {
	const combined = [
		{ type: 'biga', flourPercent: 30 },
		{ type: 'poolish', flourPercent: 20 }
	] satisfies DoughInputs['preFerments'];
	const window = {
		startAt: new Date('2026-05-11T07:00:00Z'),
		readyBy: new Date('2026-05-12T19:00:00Z')
	};

	it('emits one preferment-mix step per pre-ferment, both ending at prep', () => {
		const r = computeSchedule(baseInputs({ ...window, preFerments: combined }));
		const pfSteps = r.steps.filter((s) => s.kind === 'preferment-mix');
		expect(pfSteps.map((s) => s.preFermentType)).toEqual(['biga', 'poolish']);
		const prep = findStep(r, 'prep');
		for (const s of pfSteps) {
			expect(s.at.getTime() + s.durationMinutes * 60_000).toBe(prep.at.getTime());
		}
	});

	it('starts the longer biga before the shorter poolish (forward time order)', () => {
		const r = computeSchedule(baseInputs({ ...window, preFerments: combined }));
		const [biga, poolish] = r.steps.filter((s) => s.kind === 'preferment-mix');
		expect(biga.at.getTime()).toBeLessThan(poolish.at.getTime());
		expect(biga.durationMinutes).toBeGreaterThan(poolish.durationMinutes);
	});

	it('keeps the single-pre-ferment yeast solve independent of the flour share (w = 1)', () => {
		// Pre-v4 the pre-ferment's full duration entered the solve regardless of
		// flourPercent. A single pre-ferment has weight 1, so that must still
		// hold — every old share-link reproduces its yeast % exactly.
		const at30 = computeSchedule(
			baseInputs({ ...window, preFerments: [{ type: 'biga', flourPercent: 30 }] })
		);
		const at60 = computeSchedule(
			baseInputs({ ...window, preFerments: [{ type: 'biga', flourPercent: 60 }] })
		);
		expect(at60.yeastPercent).toBeCloseTo(at30.yeastPercent, 12);
	});

	it('solves the yeast from flour-share-weighted equivalent hours: % = target / Σ(wᵢ·hᵢ·f(T))', () => {
		// Rebuild the solve analytically from the emitted geometry. The yeast in
		// each pre-ferment (split by flour share: biga 30/50, poolish 20/50)
		// ferments for its own wall-clock leg; the whole dough then shares the
		// initial bulk, cold leg and final proof.
		const r = computeSchedule(baseInputs({ ...window, preFerments: combined }));
		expect(r.mode).toBe('cold');
		const [biga, poolish] = r.steps.filter((s) => s.kind === 'preferment-mix');
		const f = (tempC: number) => Math.pow(2, (tempC - 22) / 10);
		const eq =
			(0.6 * (biga.durationMinutes / 60) + 0.4 * (poolish.durationMinutes / 60)) * f(22) +
			((findStep(r, 'bulk-room').durationMinutes + findStep(r, 'final-proof').durationMinutes) /
				60) *
				f(22) +
			(findStep(r, 'bulk-cold').durationMinutes / 60) * f(4);
		expect(r.yeastPercent).toBeCloseTo(1.6 / eq, 12);
	});

	it('needs more yeast than a biga-only recipe on the same reserved window', () => {
		// Combined and biga-only both reserve the 14 h biga leg, but the poolish
		// fraction of the yeast only works 12 of those hours — fewer credited
		// equivalent hours, more yeast.
		const bigaOnly = computeSchedule(
			baseInputs({ ...window, preFerments: [{ type: 'biga', flourPercent: 30 }] })
		);
		const both = computeSchedule(baseInputs({ ...window, preFerments: combined }));
		expect(both.yeastPercent).toBeGreaterThan(bigaOnly.yeastPercent);
	});

	it('reserves only the longest pre-ferment on the schedule (first step is the biga mix)', () => {
		const r = computeSchedule(baseInputs({ ...window, preFerments: combined }));
		expect(r.steps[0].kind).toBe('preferment-mix');
		expect(r.steps[0].preFermentType).toBe('biga');
		expect(r.steps[0].at.getTime()).toBeGreaterThanOrEqual(window.startAt.getTime());
	});

	it('exposes one naturalPreferments entry per pre-ferment', () => {
		const r = computeSchedule(baseInputs({ ...window, preFerments: combined }));
		expect(r.naturalPreferments.map((n) => n.type)).toEqual(['biga', 'poolish']);
		for (const n of r.naturalPreferments) {
			expect(n.naturalHours).toBeGreaterThan(0);
		}
	});

	it('shrinks both pre-ferments to the wall budget when the window is too tight', () => {
		// 6 h window in room mode: both naturals (14 h / 12 h) overflow the
		// budget, so both cap at totalAvailable − prep/mix/divide and start at
		// the same minute — never before startAt.
		const startAt = new Date('2026-05-12T08:00:00Z');
		const readyBy = new Date('2026-05-12T14:00:00Z');
		const r = computeSchedule(baseInputs({ startAt, readyBy, preFerments: combined }));
		expect(r.mode).toBe('room');
		const pfSteps = r.steps.filter((s) => s.kind === 'preferment-mix');
		expect(pfSteps).toHaveLength(2);
		expect(pfSteps[0].durationMinutes).toBe(pfSteps[1].durationMinutes);
		expect(pfSteps[0].at.getTime()).toBe(pfSteps[1].at.getTime());
		for (const s of r.steps) {
			expect(s.at.getTime()).toBeGreaterThanOrEqual(startAt.getTime());
		}
	});

	it('drops both pre-ferments under sourdough', () => {
		const r = computeSchedule(
			baseInputs({ ...window, yeastType: 'sourdough', preFerments: combined })
		);
		expect(r.steps.some((s) => s.kind === 'preferment-mix')).toBe(false);
		expect(r.ingredients.preFerments).toHaveLength(0);
		expect(r.preFerments).toHaveLength(0);
	});

	it('keeps every action step out of the night window with two pre-ferment offsets', () => {
		// Same scenario as the single-pre-ferment night test — adding the second
		// (shorter) pre-ferment must not reintroduce a night start.
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-09T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				preFerments: combined
			})
		);
		expect(r.mode).toBe('cold');
		for (const s of r.steps.filter((s) => ACTIVE_NIGHT_KINDS.has(s.kind))) {
			expect(inDayWindow(s.at), `${s.kind} at ${s.at.toISOString()} fell in the night`).toBe(true);
		}
		expect(r.warnings).not.toContain('night-step');
	});
});

describe('computeSchedule — cold ball proof', () => {
	const window = {
		startAt: new Date('2026-05-11T07:00:00Z'),
		readyBy: new Date('2026-05-12T19:00:00Z')
	};

	it('moves the cold leg after divide: divide → proof-cold → final proof', () => {
		const r = computeSchedule(baseInputs({ ...window, ballProof: 'cold' }));
		expect(r.mode).toBe('cold');
		const kinds = r.steps.map((s) => s.kind);
		expect(kinds).toEqual([
			'prep',
			'mix',
			'bulk-room',
			'divide',
			'proof-cold',
			'final-proof',
			'ready'
		]);
		expect(kinds).not.toContain('bulk-cold');
	});

	it('keeps prep on the same minute and the yeast solve identical to the classic shape', () => {
		// The cold leg is the same length at the same temperature — only its
		// position relative to divide changes, so nothing about the solve may.
		const classic = computeSchedule(baseInputs(window));
		const balls = computeSchedule(baseInputs({ ...window, ballProof: 'cold' }));
		expect(findStep(balls, 'prep').at.getTime()).toBe(findStep(classic, 'prep').at.getTime());
		expect(balls.yeastPercent).toBeCloseTo(classic.yeastPercent, 12);
		expect(findStep(balls, 'proof-cold').durationMinutes).toBe(
			findStep(classic, 'bulk-cold').durationMinutes
		);
	});

	it('is inert in room mode — no cold leg to move', () => {
		const r = computeSchedule(baseInputs({ ballProof: 'cold' }));
		expect(r.mode).toBe('room');
		expect(r.steps.some((s) => s.kind === 'proof-cold' || s.kind === 'bulk-cold')).toBe(false);
	});

	it('keeps the pre-cold cluster (now including divide) out of the night window', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-09T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				ballProof: 'cold'
			})
		);
		expect(r.mode).toBe('cold');
		for (const s of r.steps.filter((s) => ACTIVE_NIGHT_KINDS.has(s.kind))) {
			expect(inDayWindow(s.at), `${s.kind} at ${s.at.toISOString()} fell in the night`).toBe(true);
		}
		expect(r.warnings).not.toContain('night-step');
	});
});

describe('computeSchedule — pre-ferment temperature', () => {
	const window = {
		startAt: new Date('2026-05-10T07:00:00Z'),
		readyBy: new Date('2026-05-12T19:00:00Z')
	};
	const biga = [{ type: 'biga', flourPercent: 30 }] satisfies DoughInputs['preFerments'];

	it('stretches the pre-ferment in a 17 °C cellar (Q10 at its own temperature)', () => {
		const counter = computeSchedule(baseInputs({ ...window, preFerments: biga }));
		const cellar = computeSchedule(
			baseInputs({ ...window, preFerments: biga, preFermentTempC: 17 })
		);
		const durOf = (s: typeof counter) => findStep(s, 'preferment-mix').durationMinutes;
		// 14 h at 22 °C; 14 / 2^((17 − 22) / 10) = 19.8 h at 17 °C. Literals, not
		// prefermentDurationHours(…) — an expectation derived from the function
		// under test moves with it.
		expect(durOf(counter)).toBe(840);
		expect(durOf(cellar)).toBe(1188);
	});

	it('feeds the pre-ferment leg into the yeast solve at its own temperature', () => {
		// Inside the clamp band wall × f(T) = ref, so the equivalent hours of the
		// pre-ferment leg stay put while the wall-clock stretches; the solve then
		// differs only through the schedule geometry (a longer reservation leaves
		// less cold-bulk). Both figures are pinned: the old assertion — "positive,
		// and within 50 % of the counter" — held with the temperature ignored.
		const counter = computeSchedule(baseInputs({ ...window, preFerments: biga }));
		const cellar = computeSchedule(
			baseInputs({ ...window, preFerments: biga, preFermentTempC: 17 })
		);
		expect(counter.yeastPercent).toBeCloseTo(0.058394465938160625, 12);
		expect(cellar.yeastPercent).toBeCloseTo(0.05839294373379321, 12);
	});

	it('computes the quality naturals at the pre-ferment temperature', () => {
		const cellar = computeSchedule(
			baseInputs({ ...window, preFerments: biga, preFermentTempC: 17 })
		);
		expect(cellar.naturalPreferments[0].naturalHours).toBeCloseTo(
			14 / Math.pow(2, (17 - 22) / 10),
			6
		);
	});

	it('follows the room temperature when preFermentTempC is null', () => {
		const explicit = computeSchedule(
			baseInputs({ ...window, preFerments: biga, preFermentTempC: 22 })
		);
		const implicit = computeSchedule(baseInputs({ ...window, preFerments: biga }));
		expect(findStep(explicit, 'preferment-mix').durationMinutes).toBe(
			findStep(implicit, 'preferment-mix').durationMinutes
		);
		expect(implicit.preFermentTempC).toBeNull();
		expect(explicit.preFermentTempC).toBe(22);
	});

	it('exposes null when no pre-ferment is enabled, whatever the input says', () => {
		const r = computeSchedule(baseInputs({ preFermentTempC: 17 }));
		expect(r.preFermentTempC).toBeNull();
	});
});

describe('computeSchedule — pre-ferment carries all the yeast', () => {
	it('puts the full yeast mass in the pre-ferment and zeroes the main-dough yeast', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		expect(r.ingredients.yeast).toBe(0);
		expect(r.ingredients.preFerments[0].yeast).toBeGreaterThan(0);
	});

	it('uses less yeast overall with a pre-ferment than without (the pre-ferment phase adds equivalent-hours)', () => {
		const startAt = new Date('2026-05-11T07:00:00Z');
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const direct = computeSchedule(baseInputs({ startAt, readyBy }));
		const withBiga = computeSchedule(
			baseInputs({ startAt, readyBy, preFerments: [{ type: 'biga', flourPercent: 30 }] })
		);
		expect(withBiga.yeastPercent).toBeLessThan(direct.yeastPercent);
	});
});

describe('computeSchedule — temperature warnings', () => {
	it.each([
		{ roomTempC: 12, contains: 'too-cold', notContains: 'too-warm' },
		{ roomTempC: 32, contains: 'too-warm', notContains: 'too-cold' }
	] as const)(
		'$roomTempC °C → warnings contain $contains',
		({ roomTempC, contains, notContains }) => {
			const r = computeSchedule(baseInputs({ roomTempC }));
			expect(r.warnings).toContain(contains);
			expect(r.warnings).not.toContain(notContains);
		}
	);

	it('does not flag a 22 °C room as too-cold or too-warm', () => {
		const r = computeSchedule(baseInputs({ roomTempC: 22 }));
		expect(r.warnings).not.toContain('too-cold');
		expect(r.warnings).not.toContain('too-warm');
	});
});

describe('computeSchedule — yeast magnitude warnings', () => {
	it('warns yeast-large on cold-room short-window fresh ferments', () => {
		// 3 h room window at 5 °C → eq ≈ 0.69 → yeastPct ≈ 2.3 (above the 1.5 % band).
		// Co-fires with too-cold; we only assert the yeast warning here.
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T13:00:00Z'),
				readyBy: new Date('2026-05-12T16:00:00Z'),
				roomTempC: 5
			})
		);
		expect(r.mode).toBe('room');
		expect(r.warnings).toContain('yeast-large');
	});

	it('warns yeast-tiny when equivalent ferment hours blow past the fresh-yeast budget', () => {
		// Non-physical room temp is the only way through computeSchedule to push
		// yeastPct below 0.05 — guards the defensive branch, not a realistic
		// scenario. computeSchedule has no input bounds (form validation lives in
		// the UI), so this is a legitimate call.
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				roomTempC: 70
			})
		);
		expect(r.mode).toBe('cold');
		expect(r.warnings).toContain('yeast-tiny');
	});

	it('judges sourdough warnings in fresh-equivalent terms', () => {
		// A sane overnight sourdough (~20% starter ≈ 0.2% fresh) stays quiet…
		const sane = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T19:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				yeastType: 'sourdough'
			})
		);
		expect(sane.warnings).not.toContain('yeast-large');
		expect(sane.warnings).not.toContain('yeast-tiny');
		// …but a 3 h window in a 5 °C room would need >200% starter — that IS
		// a yeast-large situation, and hiding it behind the carrier's gram
		// scale (the pre-v4 fresh-only gate) just suppressed a real problem.
		const absurd = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T13:00:00Z'),
				readyBy: new Date('2026-05-12T16:00:00Z'),
				roomTempC: 5,
				yeastType: 'sourdough'
			})
		);
		expect(absurd.warnings).toContain('yeast-large');
	});
});

describe('computeSchedule — startAt is a hard floor (issue #78)', () => {
	function firstStepAt(r: ReturnType<typeof computeSchedule>): Date {
		return r.steps[0].at;
	}

	it('keeps cold-mode prep at or after startAt when desired cold-bulk is below the 12 h floor', () => {
		// 17 h window → desired (~11.25 h) below the 12 h floor. Old behaviour
		// clamped cold-bulk up to 12 h, pulling prep 45 min before startAt.
		const startAt = new Date('2026-05-12T13:00:00Z');
		const readyBy = new Date('2026-05-13T06:00:00Z');
		const r = computeSchedule(baseInputs({ startAt, readyBy }));
		expect(r.mode).toBe('cold');
		expect(firstStepAt(r).getTime()).toBeGreaterThanOrEqual(startAt.getTime());
		expect(r.steps[r.steps.length - 1].at.getTime()).toBe(readyBy.getTime());
	});

	it('keeps preferment-mix at or after startAt for a tight biga window', () => {
		// 31 h window → biga preferment + bake cluster need 19.75 h fixed and
		// leave 11.25 h for cold-bulk, below the 12 h floor. Old behaviour
		// landed preferment-mix 45 min before startAt.
		const startAt = new Date('2026-05-11T11:00:00Z');
		const readyBy = new Date('2026-05-12T18:00:00Z');
		const r = computeSchedule(
			baseInputs({ startAt, readyBy, preFerments: [{ type: 'biga', flourPercent: 30 }] })
		);
		expect(r.mode).toBe('cold');
		expect(r.steps[0].kind).toBe('preferment-mix');
		expect(firstStepAt(r).getTime()).toBeGreaterThanOrEqual(startAt.getTime());
	});

	it('keeps preferment-mix at or after startAt for a tight poolish window', () => {
		const startAt = new Date('2026-05-11T11:00:00Z');
		const readyBy = new Date('2026-05-12T16:00:00Z');
		const r = computeSchedule(
			baseInputs({ startAt, readyBy, preFerments: [{ type: 'poolish', flourPercent: 30 }] })
		);
		expect(r.steps[0].kind).toBe('preferment-mix');
		expect(firstStepAt(r).getTime()).toBeGreaterThanOrEqual(startAt.getTime());
	});

	it('keeps room-mode prep at or after startAt when the window is below the 3 h soft minimum', () => {
		const startAt = new Date('2026-05-12T17:00:00Z');
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const r = computeSchedule(baseInputs({ startAt, readyBy }));
		expect(r.mode).toBe('room');
		expect(firstStepAt(r).getTime()).toBeGreaterThanOrEqual(startAt.getTime());
	});

	it('shrinks the pre-ferment when it alone exceeds a tight room-mode window', () => {
		// 10 h window with biga (14 h natural at 22 °C). Room mode (10 h < 16 h
		// threshold after pref). Pre-ferment must shrink so first step >= startAt.
		const startAt = new Date('2026-05-12T08:00:00Z');
		const readyBy = new Date('2026-05-12T18:00:00Z');
		const r = computeSchedule(
			baseInputs({ startAt, readyBy, preFerments: [{ type: 'biga', flourPercent: 30 }] })
		);
		expect(r.mode).toBe('room');
		const pf = findStep(r, 'preferment-mix');
		expect(pf.durationMinutes).toBeLessThan(14 * 60);
		expect(firstStepAt(r).getTime()).toBeGreaterThanOrEqual(startAt.getTime());
	});

	it('returns 0 yeast percent (not Infinity) when the window is too short to ferment', () => {
		// 30 min window → bulk and final-proof both shrink to 0; guard against
		// dividing by 0 equivalent-hours in the yeast solve.
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T18:30:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(r.feasible).toBe(false);
		expect(Number.isFinite(r.yeastPercent)).toBe(true);
		expect(r.yeastPercent).toBe(0);
	});

	it('holds the floor for every feasible window length × pre-ferment shape × mixing method', () => {
		const readyBy = new Date('2026-05-12T19:00:00Z');
		// From the 3 h room minimum up through multi-day cold windows.
		const windowsMin = [ROOM_MIN_TOTAL_MIN, 240, 360, 600, 960, 1440, 2880, 4320];
		const shapes: DoughInputs['preFerments'][] = [
			[],
			[{ type: 'biga', flourPercent: 30 }],
			[{ type: 'poolish', flourPercent: 30 }],
			[
				{ type: 'biga', flourPercent: 30 },
				{ type: 'poolish', flourPercent: 20 }
			]
		];
		for (const min of windowsMin) {
			for (const preFerments of shapes) {
				for (const mixingMethod of ['spiral', 'stand', 'hand'] as const) {
					const startAt = new Date(readyBy.getTime() - min * 60_000);
					const r = computeSchedule(baseInputs({ startAt, readyBy, preFerments, mixingMethod }));
					expect(r.feasible).toBe(true);
					expect(
						firstStepAt(r).getTime(),
						`window ${min} min, ${preFerments.length} pre-ferments, ${mixingMethod}`
					).toBeGreaterThanOrEqual(startAt.getTime());
				}
			}
		}
	});

	it('still holds the floor when the window exactly equals the fixed hands-on steps', () => {
		// 45 min = prep + spiral mix + divide. Infeasible (below the 3 h room
		// minimum), but the first step lands exactly on startAt, not before it —
		// the floor violation only begins strictly below the fixed-step sum.
		const fixedMin = PREP_MIN + MIX_MIN_SPIRAL + DIVIDE_MIN;
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const startAt = new Date(readyBy.getTime() - fixedMin * 60_000);
		const r = computeSchedule(baseInputs({ startAt, readyBy }));
		expect(r.feasible).toBe(false);
		expect(firstStepAt(r).getTime()).toBe(startAt.getTime());
	});

	it('documents the one exception: a window shorter than the fixed steps keeps readyBy anchored', () => {
		// 30 min window < prep + mix + divide (45 min). The contract resolution:
		// readyBy stays the anchor and the hands-on steps keep their physical
		// durations — they cannot be compressed below the time they take — so the
		// first step lands BEFORE startAt. The schedule must be honest about it:
		// such a window is always below ROOM_MIN_TOTAL_MIN, so feasible = false
		// and the 'too-short' warning (quality.ts's 'infeasible' factor) fires.
		const startAt = new Date('2026-05-12T18:30:00Z');
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const r = computeSchedule(baseInputs({ startAt, readyBy }));
		expect(r.feasible).toBe(false);
		expect(r.warnings).toContain('too-short');
		expect(r.steps[r.steps.length - 1].at.getTime()).toBe(readyBy.getTime());
		expect(findStep(r, 'prep').durationMinutes).toBe(PREP_MIN);
		expect(findStep(r, 'mix').durationMinutes).toBe(MIX_MIN_SPIRAL);
		expect(findStep(r, 'divide').durationMinutes).toBe(DIVIDE_MIN);
		const fixedMin = PREP_MIN + MIX_MIN_SPIRAL + DIVIDE_MIN;
		expect(firstStepAt(r).getTime()).toBe(readyBy.getTime() - fixedMin * 60_000);
		expect(firstStepAt(r).getTime()).toBeLessThan(startAt.getTime());
	});

	it('keeps the exception at 75–85 min with autolyse on: the rest is a fixed step too', () => {
		// docs/implementation.md documented the exception as "prep + mix + divide, 45–55 min",
		// but autolyse is the default and adds its 30 min rest to the fixed frame
		// — and the two exception tests above use the fixture, which opts autolyse
		// off, so the default shape was never pinned. A 60 min window is 15 min
		// short of the spiral frame: every hands-on step keeps its physical
		// length, so the first step lands exactly 15 min before startAt.
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const startAt = new Date('2026-05-12T18:00:00Z');
		const r = computeSchedule(baseInputs({ startAt, readyBy, autolyse: true }));
		expect(r.feasible).toBe(false);
		expect(r.warnings).toContain('too-short');
		expect(findStep(r, 'prep').durationMinutes).toBe(15);
		expect(findStep(r, 'autolyse').durationMinutes).toBe(30);
		expect(findStep(r, 'mix').durationMinutes).toBe(15);
		expect(findStep(r, 'divide').durationMinutes).toBe(15);
		expect(firstStepAt(r).getTime()).toBe(readyBy.getTime() - 75 * 60_000);
		expect(firstStepAt(r).getTime()).toBe(startAt.getTime() - 15 * 60_000);

		// The band's other end: hand kneading is the slowest mix.
		const hand = computeSchedule(
			baseInputs({ startAt, readyBy, autolyse: true, mixingMethod: 'hand' })
		);
		expect(firstStepAt(hand).getTime()).toBe(readyBy.getTime() - 85 * 60_000);
	});

	it('night-window adjuster never extends cold-bulk past natural (would push start before startAt)', () => {
		// Same scenario as the existing night-shift test but tighter. The
		// adjuster used to be able to extend cold-bulk upward (back-shifting
		// the cluster to previous-day daytime); under the new contract it can
		// only shrink, so the first step never lands before startAt even when
		// the cluster has to be shortened to dodge night.
		const startAt = new Date('2026-05-12T01:00:00Z');
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const r = computeSchedule(baseInputs({ startAt, readyBy }));
		expect(r.mode).toBe('cold');
		const bulkCold = findStep(r, 'bulk-cold');
		expect(bulkCold.durationMinutes).toBeLessThanOrEqual(r.naturalColdBulkMin!);
		expect(firstStepAt(r).getTime()).toBeGreaterThanOrEqual(startAt.getTime());
	});

	it('night-window adjuster falls back to naturalColdMin when no candidate clears night', () => {
		// 31 h window + biga ⇒ naturalColdMin ≈ 11.25 h. Every cm in [0, 11.25 h]
		// puts prefermentMix in the 22:00–08:00 window (would need cm ≥ 14.25 h
		// to lift prep into 08:00–12:00 daytime, but that's above natural and
		// the contract forbids extending). Adjuster returns naturalColdMin and
		// the night-step warning fires.
		const startAt = new Date('2026-05-12T01:00:00Z');
		const readyBy = new Date('2026-05-13T08:00:00Z');
		const r = computeSchedule(
			baseInputs({ startAt, readyBy, preFerments: [{ type: 'biga', flourPercent: 30 }] })
		);
		expect(r.mode).toBe('cold');
		expect(r.warnings).toContain('night-step');
		expect(firstStepAt(r).getTime()).toBeGreaterThanOrEqual(startAt.getTime());
		const bulkCold = findStep(r, 'bulk-cold');
		expect(bulkCold.durationMinutes).toBe(r.naturalColdBulkMin);
	});
});

describe('salt adjustment keeps the bake time fixed', () => {
	// 9 h 15 min minus prep, autolyse, spiral mix and division = 8 h at 22 °C.
	const direct = defaultInputs({
		startAt: new Date('2026-05-12T09:45:00Z'),
		autolyse: true,
		saltAdjustment: true
	});

	it.each([
		{ salt: 2, percent: 0.18823529411764706, grams: 1.8365673681 },
		{ salt: 2.5, percent: 0.19411764705882353, grams: 1.8884120172 },
		{ salt: 3, percent: 0.2, grams: 1.9399538106 },
		{ salt: 3.5, percent: 0.20588235294117646, grams: 1.9911953945 }
	])('six 280 g balls at $salt% salt use $grams g fresh yeast', ({ salt, percent, grams }) => {
		const inputs = { ...direct, saltPercent: salt };
		const original = computeSchedule({ ...inputs, saltAdjustment: false });
		const adjusted = computeSchedule(inputs);
		expect(original.yeastPercent).toBe(0.2);
		expect(adjusted.yeastPercent).toBeCloseTo(percent, 12);
		expect(adjusted.ingredients.yeast).toBeCloseTo(grams, 9);
		expect(adjusted.saltAdjustment?.saltPercent).toBe(salt);
		expect(adjusted.steps).toEqual(original.steps);
	});

	it.each([50, 65, 70, 90])('3%% salt preserves every weight at %i%% hydration', (hydration) => {
		const inputs = { ...direct, hydration };
		const adjusted = computeSchedule(inputs);
		expect(adjusted.saltAdjustment?.factor).toBe(1);
		expect(adjusted.ingredients).toEqual(
			computeSchedule({ ...inputs, saltAdjustment: false }).ingredients
		);
	});

	it.each([
		{ salt: 0, edge: 2 },
		{ salt: 1.99, edge: 2 },
		{ salt: 3.51, edge: 3.5 },
		{ salt: 5, edge: 3.5 }
	])('at $salt% only the yeast estimate stops at $edge%', ({ salt, edge }) => {
		const adjusted = computeSchedule({ ...direct, saltPercent: salt });
		expect(adjusted.yeastPercent).toBe(
			computeSchedule({ ...direct, saltPercent: edge }).yeastPercent
		);
		expect(adjusted.saltAdjustment?.saltPercent).toBe(edge);
		expect(adjusted.ingredients.salt / adjusted.ingredients.flour).toBeCloseTo(salt / 100, 12);
	});

	it('adjusts a 24-hour no-fridge dough using its entire room-temperature ferment', () => {
		// The usual 16-hour switch does not apply when the dough stays on the counter.
		const inputs = {
			...direct,
			startAt: new Date('2026-05-11T19:00:00Z'),
			noFridge: true,
			saltPercent: 2
		};
		const adjusted = computeSchedule(inputs);
		expect(adjusted.mode).toBe('room');
		expect(adjusted.yeastPercent).toBeCloseTo((1.6 / 22.75) * (80 / 85), 12);
		expect(adjusted.steps).toEqual(computeSchedule({ ...inputs, saltAdjustment: false }).steps);
	});

	it.each([
		{ oilPercent: 0.1 },
		{ sugarPercent: 0.1 },
		{ startAt: new Date('2026-05-12T16:01:00Z') },
		{ startAt: direct.readyBy },
		{ startAt: new Date('2026-05-12T03:00:00Z') }
	])('leaves an excluded recipe unchanged: %o', (overrides) => {
		const inputs = { ...direct, saltPercent: 2, ...overrides };
		expect(computeSchedule(inputs)).toEqual(computeSchedule({ ...inputs, saltAdjustment: false }));
	});
});

// The full invariant matrix AGENTS.md promises: {fresh, instant, active-dry,
// sourdough} × {none, biga, poolish, biga+poolish} × {room, cold} × {spiral,
// stand, hand} × {room, cold} ball proof × {standard, salt-adjusted}.
// Every combination must keep the mass-balance invariant (each pctSum branch)
// and solve a finite, positive yeast percent. For sourdough × pre-ferments
// the matrix checks that the schedule drops the pre-ferments.
describe('computeSchedule — invariant matrix (mass balance × yeast solve)', () => {
	const yeastTypes = ['fresh', 'instant', 'active-dry', 'sourdough'] as const;
	const prefermentShapes = [
		{ label: 'none', preFerments: [] as DoughInputs['preFerments'] },
		{
			label: 'biga',
			preFerments: [{ type: 'biga', flourPercent: 30 }] as DoughInputs['preFerments']
		},
		{
			label: 'poolish',
			preFerments: [{ type: 'poolish', flourPercent: 30 }] as DoughInputs['preFerments']
		},
		{
			label: 'biga+poolish',
			preFerments: [
				{ type: 'biga', flourPercent: 30 },
				{ type: 'poolish', flourPercent: 20 }
			] as DoughInputs['preFerments']
		}
	];
	// 6 h window stays in room mode even with a pre-ferment reserved; the 36 h
	// window stays in cold mode even after the longest (14 h biga) reservation.
	const windows = [
		{
			mode: 'room' as const,
			startAt: new Date('2026-05-12T13:00:00Z'),
			readyBy: new Date('2026-05-12T19:00:00Z')
		},
		{
			mode: 'cold' as const,
			startAt: new Date('2026-05-11T07:00:00Z'),
			readyBy: new Date('2026-05-12T19:00:00Z')
		}
	];
	const cells = (['spiral', 'stand', 'hand'] as const).flatMap((mixingMethod) =>
		(['room', 'cold'] as const).flatMap((ballProof) => [
			{ mixingMethod, ballProof, saltAdjustment: false, saltPercent: 3 },
			{ mixingMethod, ballProof, saltAdjustment: true, saltPercent: 2 }
		])
	);

	describe.each(yeastTypes)('%s', (yeastType) => {
		describe.each(prefermentShapes)('pre-ferment: $label', ({ preFerments }) => {
			describe.each(windows)('$mode mode', ({ mode, startAt, readyBy }) => {
				it.each(cells)(
					'$mixingMethod mixing, $ballProof ball proof, adjust for salt: $saltAdjustment',
					(cell) => {
						const inputs = baseInputs({ startAt, readyBy, yeastType, preFerments, ...cell });
						const r = computeSchedule(inputs);
						expect(r.mode).toBe(mode);
						if (cell.saltAdjustment) {
							const base = computeSchedule({ ...inputs, saltAdjustment: false });
							const applies = mode === 'room' && !preFerments.length && yeastType !== 'sourdough';
							expect(r.saltAdjustment !== null).toBe(applies);
							expect(r.yeastPercent / base.yeastPercent).toBeCloseTo(applies ? 16 / 17 : 1, 12);
							expect(r.steps).toEqual(base.steps);
						}

						// Solve sanity: a feasible window always yields a finite,
						// positive yeast percent.
						expect(Number.isFinite(r.yeastPercent)).toBe(true);
						expect(r.yeastPercent).toBeGreaterThan(0);

						// Sourdough drops the pre-ferments (the starter IS the
						// pre-ferment); every other carrier keeps them.
						const effective = yeastType === 'sourdough' ? [] : preFerments;
						expect(r.ingredients.preFerments.map((pf) => pf.type)).toEqual(
							effective.map((pf) => pf.type)
						);
						expect(r.steps.filter((s) => s.kind === 'preferment-mix')).toHaveLength(
							effective.length
						);

						// Mass balance: every separately-weighed row sums to
						// pizzaCount × ballWeight.
						const ing = r.ingredients;
						const pfMass = ing.preFerments.reduce((s, pf) => s + pf.flour + pf.water + pf.yeast, 0);
						expect(
							ing.flour + ing.water + ing.salt + ing.yeast + ing.oil + ing.sugar + pfMass
						).toBeCloseTo(ing.totalDough, 6);
						expect(ing.totalDough).toBe(4 * 280);

						// pctSum branch: fresh-style carriers add their own mass,
						// sourdough starter is flour + water from the existing budget.
						const pctSum =
							100 + 70 + cell.saltPercent + (yeastType === 'sourdough' ? 0 : r.yeastPercent);
						const flourTotal = (ing.totalDough * 100) / pctSum;
						if (yeastType === 'sourdough') {
							// starterHydration is 100 → the starter is half flour.
							expect(ing.flour + ing.yeast / 2).toBeCloseTo(flourTotal, 6);
						} else {
							// Pre-ferments redistribute flour — they never change the total.
							const pfFlour = ing.preFerments.reduce((s, pf) => s + pf.flour, 0);
							expect(ing.flour + pfFlour).toBeCloseTo(flourTotal, 6);
						}
					}
				);
			});
		});
	});
});

describe('computeSchedule — fridge temperature', () => {
	it('uses less yeast when the fridge runs warmer (more fermentation during cold-bulk)', () => {
		const startAt = new Date('2026-05-11T07:00:00Z');
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const cold = computeSchedule(baseInputs({ startAt, readyBy, fridgeTempC: 2 }));
		const warm = computeSchedule(baseInputs({ startAt, readyBy, fridgeTempC: 8 }));
		expect(cold.mode).toBe('cold');
		expect(warm.mode).toBe('cold');
		expect(warm.yeastPercent).toBeLessThan(cold.yeastPercent);
	});

	it('does not affect yeast % in room mode (no cold-bulk phase)', () => {
		const startAt = new Date('2026-05-12T13:00:00Z');
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const cold = computeSchedule(baseInputs({ startAt, readyBy, fridgeTempC: 2 }));
		const warm = computeSchedule(baseInputs({ startAt, readyBy, fridgeTempC: 8 }));
		expect(cold.mode).toBe('room');
		expect(warm.yeastPercent).toBeCloseTo(cold.yeastPercent, 10);
	});
});

describe('autolyse', () => {
	// A 12 h window stays in room mode (< 16 h); the fridge temp is irrelevant.
	const roomWindow = {
		startAt: new Date('2026-05-12T07:00:00Z'),
		readyBy: new Date('2026-05-12T19:00:00Z')
	};
	// A ~36 h window enters cold mode with the cold-bulk well below the 48 h
	// ceiling, so a 30 min autolyse actually shortens the ferment (vs a window
	// so wide that cold-bulk saturates the cap and autolyse changes nothing).
	const coldWindow = {
		startAt: new Date('2026-05-11T07:00:00Z'),
		readyBy: new Date('2026-05-12T19:00:00Z')
	};

	it('inserts a flour+water rest between prep and mix in room mode', () => {
		const s = computeSchedule(defaultInputs({ ...roomWindow, autolyse: true }));
		expect(s.mode).toBe('room');
		const autolyse = findStep(s, 'autolyse');
		const prep = findStep(s, 'prep');
		const mix = findStep(s, 'mix');
		expect(autolyse.durationMinutes).toBe(AUTOLYSE_MIN);
		// prep → autolyse → mix, back to back.
		expect(autolyse.at.getTime()).toBe(prep.at.getTime() + PREP_MIN * 60_000);
		expect(mix.at.getTime()).toBe(autolyse.at.getTime() + AUTOLYSE_MIN * 60_000);
	});

	it('is omitted when the expert opts out', () => {
		const s = computeSchedule(defaultInputs({ ...roomWindow, autolyse: false }));
		expect(s.steps.some((step) => step.kind === 'autolyse')).toBe(false);
	});

	it('keeps the first step at startAt (the hard floor holds)', () => {
		const s = computeSchedule(defaultInputs({ ...roomWindow, autolyse: true }));
		expect(s.steps[0].at.getTime()).toBe(roomWindow.startAt.getTime());
	});

	it('raises the solved yeast % — the rest is non-fermenting, shrinking the ferment budget', () => {
		const on = computeSchedule(defaultInputs({ ...roomWindow, autolyse: true }));
		const off = computeSchedule(defaultInputs({ ...roomWindow, autolyse: false }));
		expect(on.yeastPercent).toBeGreaterThan(off.yeastPercent);
	});

	it('applies in cold mode too, and there raises the yeast %', () => {
		const on = computeSchedule(defaultInputs({ ...coldWindow, autolyse: true }));
		const off = computeSchedule(defaultInputs({ ...coldWindow, autolyse: false }));
		expect(on.mode).toBe('cold');
		expect(on.steps.some((step) => step.kind === 'autolyse')).toBe(true);
		expect(on.yeastPercent).toBeGreaterThan(off.yeastPercent);
	});

	it('applies with a cold ball proof', () => {
		const s = computeSchedule(defaultInputs({ ...coldWindow, autolyse: true, ballProof: 'cold' }));
		expect(s.mode).toBe('cold');
		const autolyse = findStep(s, 'autolyse');
		const prep = findStep(s, 'prep');
		expect(autolyse.at.getTime()).toBe(prep.at.getTime() + PREP_MIN * 60_000);
	});

	it('is suppressed while a pre-ferment is enabled (the biga already rests the flour)', () => {
		const s = computeSchedule(
			defaultInputs({
				...coldWindow,
				autolyse: true,
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			})
		);
		expect(s.steps.some((step) => step.kind === 'autolyse')).toBe(false);
	});

	it('applies to sourdough (no pre-ferment)', () => {
		const s = computeSchedule(
			defaultInputs({ ...roomWindow, autolyse: true, yeastType: 'sourdough' })
		);
		expect(s.steps.some((step) => step.kind === 'autolyse')).toBe(true);
	});
});

describe('computeSchedule — flour-strength tolerance', () => {
	// A 24 h window: cold mode, and squarely inside Caputo Pizzeria's band.
	const window24h = {
		startAt: new Date('2026-05-11T19:00:00Z'),
		readyBy: new Date('2026-05-12T19:00:00Z')
	};

	it('stays quiet when the window sits inside the flour band', () => {
		const r = computeSchedule(baseInputs({ ...window24h, flourW: 265 }));
		expect(r.mode).toBe('cold');
		expect(r.warnings).not.toContain('flour-window-long');
		expect(r.warnings).not.toContain('flour-window-short');
	});

	it('has no opinion at all when no flour is stated', () => {
		const r = computeSchedule(baseInputs({ ...window24h, flourW: null }));
		expect(r.warnings).not.toContain('flour-window-long');
		expect(r.warnings).not.toContain('flour-window-short');
	});

	it('warns when the window outruns a weak flour', () => {
		// Supermarket 00 tolerates ~12 h cold; 24 h breaks it down.
		const r = computeSchedule(baseInputs({ ...window24h, flourW: 180 }));
		expect(r.warnings).toContain('flour-window-long');
	});

	it('warns when a strong flour is spent on too short a window', () => {
		// W 310 wants ≥ 24 h cold; a 17 h window is still cold mode but short.
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T02:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z'),
				flourW: 310
			})
		);
		expect(r.mode).toBe('cold');
		expect(r.warnings).toContain('flour-window-short');
	});

	it('judges against the room band in room mode', () => {
		// 6 h room window: fine for W 265 (band 4–10 h), too long for W 180 (2–4 h).
		const short = {
			startAt: new Date('2026-05-12T13:00:00Z'),
			readyBy: new Date('2026-05-12T19:00:00Z')
		};
		expect(computeSchedule(baseInputs({ ...short, flourW: 265 })).mode).toBe('room');
		expect(computeSchedule(baseInputs({ ...short, flourW: 265 })).warnings).not.toContain(
			'flour-window-long'
		);
		expect(computeSchedule(baseInputs({ ...short, flourW: 180 })).warnings).toContain(
			'flour-window-long'
		);
	});

	it('never reports the window as both too long and too short', () => {
		for (let hours = 3; hours <= 96; hours += 0.25) {
			const readyBy = new Date('2026-05-14T19:00:00Z');
			const r = computeSchedule(
				baseInputs({
					readyBy,
					startAt: new Date(readyBy.getTime() - hours * 3_600_000),
					flourW: 265
				})
			);
			const long = r.warnings.includes('flour-window-long');
			const short = r.warnings.includes('flour-window-short');
			expect(long && short).toBe(false);
		}
	});

	it('leaves the recipe and every step time untouched (advisory only)', () => {
		// The whole design rests on this: stating a flour must not move a
		// single minute or a single gram, only add advice.
		const withoutFlour = computeSchedule(baseInputs({ ...window24h, flourW: null }));
		for (const w of [150, 180, 265, 310, 400]) {
			const withFlour = computeSchedule(baseInputs({ ...window24h, flourW: w }));
			expect(withFlour.ingredients).toEqual(withoutFlour.ingredients);
			expect(withFlour.yeastPercent).toBe(withoutFlour.yeastPercent);
			expect(withFlour.mode).toBe(withoutFlour.mode);
			expect(withFlour.steps).toEqual(withoutFlour.steps);
		}
	});
});

describe('computeSchedule — night guard holds across the window slider', () => {
	// The schedule's fermentation-window slider only rewrites startAt, so every
	// value it can produce has to keep the night-window contract: no baker
	// action inside [22:00, 08:00) unless the schedule admits defeat with a
	// 'night-step' warning. Sweeping the slider's range (3–80 h) plus headroom
	// at its own 15-min step, against a readyBy at every hour of the day, is
	// the regression net.
	it('never hides an unflagged night action at any slider position', () => {
		for (let readyHour = 0; readyHour < 24; readyHour++) {
			for (let hours = 3; hours <= 96; hours += 0.25) {
				const readyBy = new Date(2026, 4, 20, readyHour, 0, 0, 0);
				const r = computeSchedule(
					baseInputs({
						readyBy,
						startAt: new Date(readyBy.getTime() - hours * 3_600_000),
						flourW: 265
					})
				);
				const nightSteps = r.steps.filter(
					(s) => ACTIVE_NIGHT_KINDS.has(s.kind) && !inDayWindow(s.at)
				);
				if (nightSteps.length > 0) {
					expect(r.warnings).toContain('night-step');
				}
			}
		}
	});
});

// The step lengths, bands and thresholds the schedule is built from. Every one
// of them could be changed without a single test failing — the suite derived
// its expectations from the constants themselves, so both sides of the
// assertion moved together. These are user-visible durations (a 1 h room bulk
// before the fridge, a 4 h counter rest, a 48 h ceiling on the cold leg) and
// the same kind of tripwire INPUT_BOUNDS and WINDOW_STOPS already carry.
describe('computeSchedule — the constants the schedule is made of', () => {
	it('pins every fixed duration and band', () => {
		expect({
			PREP_MIN,
			AUTOLYSE_MIN,
			MIX_MIN_SPIRAL,
			MIX_MIN_STAND,
			MIX_MIN_HAND,
			DIVIDE_MIN,
			COLD_INITIAL_BULK_MIN,
			COLD_FINAL_PROOF_MIN,
			COLD_BULK_FLOOR_MIN,
			COLD_BULK_CEIL_MIN,
			COLD_MODE_THRESHOLD_MIN,
			ROOM_MIN_TOTAL_MIN,
			NIGHT_START_HOUR,
			NIGHT_END_HOUR
		}).toEqual({
			PREP_MIN: 15,
			AUTOLYSE_MIN: 30,
			MIX_MIN_SPIRAL: 15,
			MIX_MIN_STAND: 20,
			MIX_MIN_HAND: 25,
			DIVIDE_MIN: 15,
			COLD_INITIAL_BULK_MIN: 60,
			COLD_FINAL_PROOF_MIN: 4 * 60,
			COLD_BULK_FLOOR_MIN: 12 * 60,
			COLD_BULK_CEIL_MIN: 48 * 60,
			COLD_MODE_THRESHOLD_MIN: 16 * 60,
			ROOM_MIN_TOTAL_MIN: 3 * 60,
			NIGHT_START_HOUR: 22,
			NIGHT_END_HOUR: 8
		});
	});

	it('maps each mixing method to its own mix length', () => {
		expect(mixMin('spiral')).toBe(MIX_MIN_SPIRAL);
		expect(mixMin('stand')).toBe(MIX_MIN_STAND);
		expect(mixMin('hand')).toBe(MIX_MIN_HAND);
	});

	// The set the night guard and quality.ts both read. 'proof-cold' is in it
	// because loading divided balls into the fridge is the same wall-clock-bound
	// action as loading the bulk — and nothing else pins that, because the
	// adjuster already dodges it, so no schedule the app produces would notice.
	it('pins which steps count as baker actions for the night window', () => {
		expect([...ACTIVE_NIGHT_KINDS].sort()).toEqual([
			'bulk-cold',
			'bulk-room',
			'divide',
			'mix',
			'preferment-mix',
			'prep',
			'proof-cold'
		]);
	});
});

describe('computeSchedule — cold-mode leg lengths', () => {
	it('gives the pre-fridge bulk exactly one hour and the counter rest four', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-11T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(r.mode).toBe('cold');
		expect(findStep(r, 'bulk-room').durationMinutes).toBe(COLD_INITIAL_BULK_MIN);
		expect(findStep(r, 'final-proof').durationMinutes).toBe(COLD_FINAL_PROOF_MIN);
	});

	it('caps the cold leg at the 48 h ceiling and spends the surplus before startAt', () => {
		// An 80 h window (the slider's longest stop) wants ~74 h of cold bulk.
		// The ceiling holds it to 48 h, which is what makes ~78 h the longest
		// window any schedule can actually use — the reason WINDOW_STOPS ends
		// where it does. Times are chosen so the whole cluster lands in daytime
		// and the night adjuster leaves the leg alone.
		const readyBy = new Date('2026-05-12T19:00:00Z');
		const startAt = new Date(readyBy.getTime() - 80 * 3_600_000);
		const r = computeSchedule(baseInputs({ startAt, readyBy }));
		expect(r.mode).toBe('cold');
		expect(r.desiredColdBulkMin).toBeGreaterThan(COLD_BULK_CEIL_MIN);
		expect(r.naturalColdBulkMin).toBe(COLD_BULK_CEIL_MIN);
		expect(findStep(r, 'bulk-cold').durationMinutes).toBe(COLD_BULK_CEIL_MIN);
		// The capped hours are not spent early — the first step simply starts
		// later than the window allowed for.
		expect(r.steps[0].at.getTime()).toBeGreaterThan(startAt.getTime());
		expect(findStep(r, 'ready').at.getTime()).toBe(readyBy.getTime());
	});
});

describe('computeSchedule — room-mode ferment budget', () => {
	// What is left after prep + mix + divide is split roughly 2:1 between bulk
	// and the final proof, with the proof capped at 90 min. Neither the ratio
	// nor the cap was pinned anywhere.
	it('splits the budget 2:1 and caps the final proof at 90 min', () => {
		// 4 h window → 195 min of budget → 65 min proof (a third), 130 bulk.
		const short = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T09:00:00Z'),
				readyBy: new Date('2026-05-12T13:00:00Z')
			})
		);
		expect(short.mode).toBe('room');
		expect(findStep(short, 'final-proof').durationMinutes).toBe(65);
		expect(findStep(short, 'bulk-room').durationMinutes).toBe(130);

		// 12 h window → 675 min of budget; a third would be 225, so the 90 min
		// cap bites and the rest all goes to the bulk.
		const long = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T07:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(long.mode).toBe('room');
		expect(findStep(long, 'final-proof').durationMinutes).toBe(90);
		expect(findStep(long, 'bulk-room').durationMinutes).toBe(585);
	});

	it('leaves both legs at zero when the window is below the fixed steps', () => {
		const r = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T18:30:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(findStep(r, 'bulk-room').durationMinutes).toBe(0);
		expect(findStep(r, 'final-proof').durationMinutes).toBe(0);
	});
});

describe('computeSchedule — the night guard can only shorten the cold leg', () => {
	it('never emits a cold leg longer than naturalColdBulkMin, whichever hour the bake is at', () => {
		// quality.ts charges `natural − actual` as a one-signed shortening and has
		// dropped the positive half; that is only sound if the schedule really
		// never lengthens the leg. Sweep every bake hour over a spread of cold
		// windows and both cold-leg positions: the guard has to have fired on a
		// good share of them (so the sweep exercises it, not just the untouched
		// path) and never once the other way.
		let shortened = 0;
		let untouched = 0;
		for (let hour = 0; hour < 24; hour++) {
			for (const hours of [16, 18, 24, 36, 48]) {
				for (const ballProof of ['room', 'cold'] as const) {
					const readyBy = new Date(Date.UTC(2026, 4, 12, hour, 0));
					const r = computeSchedule(
						baseInputs({
							readyBy,
							startAt: new Date(readyBy.getTime() - hours * 3_600_000),
							ballProof
						})
					);
					expect(r.mode).toBe('cold');
					const leg = findStep(r, ballProof === 'cold' ? 'proof-cold' : 'bulk-cold');
					expect(leg.durationMinutes, `${hour}:00 / ${hours} h / ${ballProof}`).toBeLessThanOrEqual(
						r.naturalColdBulkMin!
					);
					if (leg.durationMinutes < r.naturalColdBulkMin!) shortened++;
					else untouched++;
				}
			}
		}
		expect(shortened).toBeGreaterThan(0);
		expect(untouched).toBeGreaterThan(0);
	});
});

describe('computeSchedule — warning thresholds', () => {
	// The bands themselves, not just a value comfortably outside them. Both
	// edges could be moved a degree without failing anything.
	it.each([
		{ roomTempC: 13.9, warning: 'too-cold' as const, fires: true },
		{ roomTempC: 14, warning: 'too-cold' as const, fires: false },
		{ roomTempC: 30, warning: 'too-warm' as const, fires: false },
		{ roomTempC: 30.1, warning: 'too-warm' as const, fires: true }
	])('$roomTempC °C → $warning: $fires', ({ roomTempC, warning, fires }) => {
		const r = computeSchedule(baseInputs({ roomTempC }));
		expect(r.warnings.includes(warning)).toBe(fires);
	});

	it('fires yeast-large exactly above 1.5 % fresh-equivalent, never below', () => {
		// The threshold was only ever exercised from far outside it, so it could
		// drift a whole percentage point unnoticed. Sweeping windows and room
		// temperatures lands solved percentages either side of the edge; the
		// warning has to agree with the band on every one of them. The edge is
		// the fit score's too: the warning used to fire above 2 % while the score
		// deducted above 1.5 %, so a 1.8 % recipe lost a star for being extreme
		// with no warning on the page saying why.
		expect(YEAST_PCT_HIGH).toBe(1.5);
		const readyBy = new Date('2026-05-12T19:00:00Z');
		let over = 0;
		let under = 0;
		for (const roomTempC of [10, 14, 18, 22, 26, 30, 34]) {
			for (const hours of [2, 2.5, 3, 4, 6, 9, 14, 20, 30, 48, 72]) {
				const r = computeSchedule(
					baseInputs({
						roomTempC,
						readyBy,
						startAt: new Date(readyBy.getTime() - hours * 3_600_000)
					})
				);
				const fresh = freshEquivalentPercent(r.yeastPercent, r.yeastType);
				expect(r.warnings.includes('yeast-large'), `${roomTempC} °C / ${hours} h → ${fresh}`).toBe(
					fresh > YEAST_PCT_HIGH
				);
				if (fresh > YEAST_PCT_HIGH) over++;
				else under++;
			}
		}
		// The sweep is only a net if it actually straddles the edge.
		expect(over).toBeGreaterThan(0);
		expect(under).toBeGreaterThan(0);
	});

	it('fires yeast-tiny exactly below 0.05 % fresh-equivalent, never at zero', () => {
		// Only a non-physical room temperature pushes the solve this low —
		// computeSchedule has no input bounds (the form and the URL decoder own
		// that), which is what makes the threshold testable at all. The edge is
		// the fit score's: the warning used to sit at 0.02 %, a second copy of a
		// band the score judged at 0.05 %.
		expect(YEAST_PCT_LOW).toBe(0.05);
		const window = {
			startAt: new Date('2026-05-11T07:00:00Z'),
			readyBy: new Date('2026-05-12T19:00:00Z')
		};
		let over = 0;
		let under = 0;
		for (let roomTempC = 40; roomTempC <= 90; roomTempC += 2) {
			const r = computeSchedule(baseInputs({ ...window, roomTempC }));
			const fresh = freshEquivalentPercent(r.yeastPercent, r.yeastType);
			expect(r.warnings.includes('yeast-tiny'), `${roomTempC} °C → ${fresh}`).toBe(
				fresh > 0 && fresh < YEAST_PCT_LOW
			);
			if (fresh < YEAST_PCT_LOW) under++;
			else over++;
		}
		expect(over).toBeGreaterThan(0);
		expect(under).toBeGreaterThan(0);

		// A window too short to ferment solves to exactly 0 — no yeast to call
		// tiny, so the warning must stay quiet rather than fire on the floor.
		const infeasible = computeSchedule(
			baseInputs({
				startAt: new Date('2026-05-12T18:30:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(infeasible.yeastPercent).toBe(0);
		expect(infeasible.warnings).not.toContain('yeast-tiny');
	});
});

// The window is spent by one of two legs — coldSchedule or roomSchedule — and
// the cold-bulk signals are how the rest of the app tells which ran. quality.ts
// reads them directly, so "room reports neither" is a contract, not an
// implementation detail. Nothing checked it while the two legs were one
// function with a shared pair of `let`s above them.
describe('the cold-bulk signals say which leg ran', () => {
	it('room mode reports no cold-bulk figures at all', () => {
		const r = computeSchedule(
			defaultInputs({
				startAt: new Date('2026-05-12T09:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(r.mode).toBe('room');
		expect(r.naturalColdBulkMin).toBeNull();
		expect(r.desiredColdBulkMin).toBeNull();
		expect(r.steps.some((step) => step.kind === 'bulk-cold' || step.kind === 'proof-cold')).toBe(
			false
		);
	});

	it('cold mode reports both, with the natural value capped at the 48 h ceiling', () => {
		const r = computeSchedule(
			defaultInputs({
				startAt: new Date('2026-05-10T09:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		expect(r.mode).toBe('cold');
		expect(r.desiredColdBulkMin).not.toBeNull();
		expect(r.naturalColdBulkMin).toBe(Math.min(COLD_BULK_CEIL_MIN, r.desiredColdBulkMin as number));
	});
});

describe('computeSchedule — a pre-ferment is not the bag of flour (#397)', () => {
	// The flour bands are calibrated on the mills' direct-dough windows, which
	// run from the mix. They used to be compared against the whole window, biga
	// included, so a W 265 flour with a 14 h biga at a 54 h window — 40 h of
	// dough, the top of Caputo Pizzeria's band — was flagged as too long. Nothing
	// pinned it: every flour test ran without a pre-ferment.
	const biga = { roomTempC: 22, preFerments: [{ type: 'biga' as const, flourPercent: 30 }] };
	const endingAt = (hours: number) => ({
		startAt: new Date(Date.parse('2026-05-12T19:00:00Z') - hours * 3_600_000),
		readyBy: new Date('2026-05-12T19:00:00Z')
	});

	it('reserves the biga at 14 h at 22 °C', () => {
		expect(computeSchedule(baseInputs({ ...endingAt(54), ...biga })).prefermentReserveMin).toBe(
			840
		);
		expect(computeSchedule(baseInputs(endingAt(54))).prefermentReserveMin).toBe(0);
	});

	it('does not count the biga against the flour band', () => {
		const r = computeSchedule(baseInputs({ ...endingAt(54), ...biga, flourW: 265 }));
		expect(r.mode).toBe('cold');
		expect(r.warnings).not.toContain('flour-window-long');
	});

	it('still warns once the dough itself outruns the flour', () => {
		// 56 h − 14 h biga = 42 h of dough, past the 40 h edge.
		const r = computeSchedule(baseInputs({ ...endingAt(56), ...biga, flourW: 265 }));
		expect(r.warnings).toContain('flour-window-long');
	});

	it('judges a direct dough on the whole window, as before', () => {
		const r = computeSchedule(baseInputs({ ...endingAt(41), flourW: 265 }));
		expect(r.warnings).toContain('flour-window-long');
	});
});
