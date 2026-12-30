import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { makeStorage } from '../storageFixtures';
import { loadRecipes, saveRecipe } from '../storedRecipes';
import { defaultInputs } from './defaults';
import { computeSchedule } from './schedule';
import { findStep } from './testFixtures';
import {
	decodeInputs,
	decodeStoredRecipe,
	decodeUiMode,
	encodeInputs,
	hasRecipeParams,
	type SerializableInputs
} from './urlState';

const base: SerializableInputs = {
	readyBy: new Date('2026-05-12T19:00:00Z'),
	startAt: new Date('2026-05-12T13:00:00Z'),
	pizzaCount: 4,
	ballWeight: 280,
	hydration: 70,
	saltPercent: 3,
	saltAdjustment: true,
	oilPercent: 0,
	sugarPercent: 0,
	yeastType: 'fresh',
	starterHydration: 100,
	roomTempC: 22,
	fridgeTempC: 4,
	preFermentTempC: null,
	ballProof: 'room',
	noFridge: false,
	mixingMethod: 'spiral',
	flourW: null,
	autolyse: true,
	preFerments: []
};

describe('urlState round-trip', () => {
	it('round-trips fresh-yeast inputs', () => {
		const out = decodeInputs(encodeInputs(base));
		expect(out.readyBy?.toISOString()).toBe(base.readyBy.toISOString());
		expect(out.startAt?.toISOString()).toBe(base.startAt.toISOString());
		expect(out.pizzaCount).toBe(4);
		expect(out.ballWeight).toBe(280);
		expect(out.hydration).toBe(70);
		expect(out.saltPercent).toBe(3);
		expect(out.yeastType).toBe('fresh');
		expect(out.roomTempC).toBe(22);
		expect(out.fridgeTempC).toBe(4);
		expect(out.preFerments).toBeUndefined();
	});

	it('round-trips a non-default fridge temperature', () => {
		const out = decodeInputs(encodeInputs({ ...base, fridgeTempC: 7 }));
		expect(out.fridgeTempC).toBe(7);
	});

	it('round-trips the pre-ferment temperature and omits it when following the room', () => {
		expect(encodeInputs(base)).not.toContain('pt=');
		const out = decodeInputs(encodeInputs({ ...base, preFermentTempC: 17 }));
		expect(out.preFermentTempC).toBe(17);
		expect(decodeInputs(encodeInputs(base)).preFermentTempC).toBeUndefined();
	});

	it('round-trips the cold ball proof and omits the classic default', () => {
		expect(encodeInputs(base)).not.toContain('bp=');
		expect(decodeInputs(encodeInputs({ ...base, ballProof: 'cold' })).ballProof).toBe('cold');
	});

	it('bp=r is a tolerated hand-written spelling the encoder never writes', () => {
		// The classic shape is the omitted default, so no link the app made ever
		// carries bp=r — but a hand-edited one may, and a published key shape
		// stays understood forever.
		expect(decodeInputs('?v=4&n=4&bp=r').ballProof).toBe('room');
		expect(decodeInputs('?v=4&n=4&bp=c').ballProof).toBe('cold');
	});

	it('round-trips the dry yeast types', () => {
		expect(decodeInputs(encodeInputs({ ...base, yeastType: 'instant' })).yeastType).toBe('instant');
		expect(decodeInputs(encodeInputs({ ...base, yeastType: 'active-dry' })).yeastType).toBe(
			'active-dry'
		);
	});

	it('omits the starter hydration for every yeast but sourdough', () => {
		// Same compactness rule as o/sg/mm/bp/pt: a key that only means something
		// for one carrier must not ride along on every other link. Every other
		// conditional key had an omission test; this one did not.
		for (const yeastType of ['fresh', 'instant', 'active-dry'] as const) {
			expect(encodeInputs({ ...base, yeastType }), yeastType).not.toContain('sh=');
		}
		expect(encodeInputs({ ...base, yeastType: 'sourdough' })).toContain('sh=');
	});

	it('round-trips sourdough with starter hydration', () => {
		const inp: SerializableInputs = {
			...base,
			yeastType: 'sourdough',
			starterHydration: 80
		};
		const out = decodeInputs(encodeInputs(inp));
		expect(out.yeastType).toBe('sourdough');
		expect(out.starterHydration).toBe(80);
	});

	it('round-trips a biga pre-ferment', () => {
		const inp: SerializableInputs = {
			...base,
			preFerments: [{ type: 'biga', flourPercent: 30 }]
		};
		const out = decodeInputs(encodeInputs(inp));
		expect(out.preFerments).toEqual([{ type: 'biga', flourPercent: 30 }]);
	});

	it('round-trips a poolish pre-ferment', () => {
		const inp: SerializableInputs = {
			...base,
			preFerments: [{ type: 'poolish', flourPercent: 20 }]
		};
		const out = decodeInputs(encodeInputs(inp));
		expect(out.preFerments).toEqual([{ type: 'poolish', flourPercent: 20 }]);
	});

	it('keeps query parameter keys short', () => {
		const encoded = encodeInputs(base);
		for (const segment of encoded.split('&')) {
			const key = segment.split('=')[0];
			expect(key.length).toBeLessThanOrEqual(2);
		}
	});

	it('ignores unknown / malformed parameters', () => {
		const out = decodeInputs('?h=bogus&n=&unknown=42');
		expect(out.hydration).toBeUndefined();
		expect(out.pizzaCount).toBeUndefined();
	});

	it('ignores invalid date strings for readyBy and startAt', () => {
		const out = decodeInputs('?r=not-a-date&sa=also-bad');
		expect(out.readyBy).toBeUndefined();
		expect(out.startAt).toBeUndefined();
	});

	it('clears the pre-ferments when the value is malformed', () => {
		// Unknown type prefix
		expect(decodeInputs('?p=xyz').preFerments).toEqual([]);
		// Known prefix but non-positive flour percentage
		expect(decodeInputs('?p=b0').preFerments).toEqual([]);
		expect(decodeInputs('?p=p-5').preFerments).toEqual([]);
		// Non-numeric flour percentage
		expect(decodeInputs('?p=bxx').preFerments).toEqual([]);
	});

	it('round-trips a poolish pre-ferment in the encoded URL', () => {
		const encoded = encodeInputs({ ...base, preFerments: [{ type: 'poolish', flourPercent: 20 }] });
		expect(encoded).toContain('p=p20');
	});

	it('round-trips combined biga + poolish as an underscore-separated token list', () => {
		const combined: SerializableInputs = {
			...base,
			preFerments: [
				{ type: 'biga', flourPercent: 30 },
				{ type: 'poolish', flourPercent: 20 }
			]
		};
		const encoded = encodeInputs(combined);
		// '_' survives URLSearchParams unescaped, keeping the link readable.
		expect(encoded).toContain('p=b30_p20');
		expect(decodeInputs(encoded).preFerments).toEqual(combined.preFerments);
	});

	it('accepts a comma separator in hand-written links', () => {
		expect(decodeInputs('?p=b30,p20').preFerments).toEqual([
			{ type: 'biga', flourPercent: 30 },
			{ type: 'poolish', flourPercent: 20 }
		]);
	});

	it('canonicalises token order to biga-first', () => {
		expect(decodeInputs('?p=p20_b30').preFerments).toEqual([
			{ type: 'biga', flourPercent: 30 },
			{ type: 'poolish', flourPercent: 20 }
		]);
	});

	it('keeps the first token when a type is duplicated', () => {
		expect(decodeInputs('?p=b30_b50').preFerments).toEqual([{ type: 'biga', flourPercent: 30 }]);
	});

	it('clamps each flour percent to the [5, 80] form band', () => {
		expect(decodeInputs('?p=b90').preFerments).toEqual([{ type: 'biga', flourPercent: 80 }]);
		expect(decodeInputs('?p=b2').preFerments).toEqual([{ type: 'biga', flourPercent: 5 }]);
	});

	it('caps the combined flour share at 80% — the second token yields', () => {
		expect(decodeInputs('?p=b70_p40').preFerments).toEqual([
			{ type: 'biga', flourPercent: 70 },
			{ type: 'poolish', flourPercent: 10 }
		]);
		// The remainder falls below the 5% minimum — drop the second entirely.
		expect(decodeInputs('?p=b78_p40').preFerments).toEqual([{ type: 'biga', flourPercent: 78 }]);
	});
});

describe('crafted URLs cannot reach the math out of band (issue #194)', () => {
	it('clamps a negative starter hydration — no Infinity in the starter row', () => {
		expect(decodeInputs('?sh=-100').starterHydration).toBe(40);
	});

	it('clamps pizza count so Round numbers can never divide by zero', () => {
		expect(decodeInputs('?n=0').pizzaCount).toBe(1);
		expect(decodeInputs('?n=-3').pizzaCount).toBe(1);
		expect(decodeInputs('?n=999').pizzaCount).toBe(100);
	});

	it('clamps every other numeric into its form band', () => {
		expect(decodeInputs('?h=-50').hydration).toBe(50);
		expect(decodeInputs('?s=999').saltPercent).toBe(5);
		expect(decodeInputs('?t=1000').roomTempC).toBe(35);
		expect(decodeInputs('?b=1').ballWeight).toBe(100);
		expect(decodeInputs('?ft=99').fridgeTempC).toBe(12);
		expect(decodeInputs('?o=99').oilPercent).toBe(15);
		expect(decodeInputs('?sg=99').sugarPercent).toBe(5);
		expect(decodeInputs('?pt=1000').preFermentTempC).toBe(35);
	});

	it('rejects the loose numeric forms Number() would accept', () => {
		// '+' and '%20' decode to ' ' / '+', which Number() reads as 0; hex is
		// a valid Number() form too. None of them are plain decimals — treat
		// all as absent so form defaults fill in.
		expect(decodeInputs('?n=%2B').pizzaCount).toBeUndefined();
		expect(decodeInputs('?n=+').pizzaCount).toBeUndefined();
		expect(decodeInputs('?n=%20').pizzaCount).toBeUndefined();
		expect(decodeInputs('?n=0x10').pizzaCount).toBeUndefined();
		expect(decodeInputs('?n=Infinity').pizzaCount).toBeUndefined();
	});

	it('still accepts everything String(number) can emit', () => {
		expect(decodeInputs('?n=1e1').pizzaCount).toBe(10);
		expect(decodeInputs('?b=288.5').ballWeight).toBe(288.5);
		expect(decodeInputs('?s=.5').saltPercent).toBe(0.5);
		expect(decodeInputs('?t=-5').roomTempC).toBe(10);
	});

	it('treats an overflowing exponent as absent rather than clamping Infinity', () => {
		expect(decodeInputs('?n=1e999').pizzaCount).toBeUndefined();
	});

	it('restores the "+" in a hand-written ISO date with a zone offset', () => {
		// URLSearchParams decodes '+' as a space; the date fallback must put it
		// back instead of silently dropping the value.
		const out = decodeInputs('?r=2026-05-12T19:00:00+02:00&sa=2026-05-12T09:00:00+02:00');
		expect(out.readyBy?.toISOString()).toBe('2026-05-12T17:00:00.000Z');
		expect(out.startAt?.toISOString()).toBe('2026-05-12T07:00:00.000Z');
	});
});

describe('legacy encoder-produced links keep their exact meaning', () => {
	// Real published links (community.md / pizzerias.md rows) plus a synthetic
	// v1 link: every value the app's encoders ever wrote is inside the bands,
	// so decode-side clamping must be a no-op for all of them.
	it('round-trips the community row (v=2, biga) unchanged', () => {
		const out = decodeInputs(
			'?v=2&r=2026-05-23T17%3A00%3A00.000Z&sa=2026-05-18T09%3A35%3A00.000Z&n=6&b=296.8&h=75&s=3&y=f&t=22&ft=5&p=b50'
		);
		expect(out.readyBy?.toISOString()).toBe('2026-05-23T17:00:00.000Z');
		expect(out.startAt?.toISOString()).toBe('2026-05-18T09:35:00.000Z');
		expect(out.pizzaCount).toBe(6);
		expect(out.ballWeight).toBe(296.8);
		expect(out.hydration).toBe(75);
		expect(out.saltPercent).toBe(3);
		expect(out.yeastType).toBe('fresh');
		expect(out.roomTempC).toBe(22);
		expect(out.fridgeTempC).toBe(5);
		expect(out.preFerments).toEqual([{ type: 'biga', flourPercent: 50 }]);
	});

	it('round-trips a 50 Top Pizza sourdough row (v=3, oil) unchanged', () => {
		const out = decodeInputs(
			'?v=3&r=2026-06-13T17%3A00%3A00.000Z&sa=2026-06-13T11%3A00%3A00.000Z&n=4&b=480&h=60&s=2.2&o=5&y=s&sh=50&t=24&ft=4'
		);
		expect(out.pizzaCount).toBe(4);
		expect(out.ballWeight).toBe(480);
		expect(out.hydration).toBe(60);
		expect(out.saltPercent).toBe(2.2);
		expect(out.oilPercent).toBe(5);
		expect(out.yeastType).toBe('sourdough');
		expect(out.starterHydration).toBe(50);
		expect(out.roomTempC).toBe(24);
		expect(out.fridgeTempC).toBe(4);
	});

	it('round-trips a 50 Top Pizza poolish row (v=3, oil + sugar) unchanged', () => {
		const out = decodeInputs(
			'?v=3&r=2026-06-13T17%3A00%3A00.000Z&sa=2026-06-12T13%3A00%3A00.000Z&n=3&b=255&h=60&s=2&o=1&sg=2&y=f&t=22&ft=4&p=p10'
		);
		expect(out.pizzaCount).toBe(3);
		expect(out.ballWeight).toBe(255);
		expect(out.hydration).toBe(60);
		expect(out.saltPercent).toBe(2);
		expect(out.oilPercent).toBe(1);
		expect(out.sugarPercent).toBe(2);
		expect(out.preFerments).toEqual([{ type: 'poolish', flourPercent: 10 }]);
	});

	it('round-trips a pre-versioning legacy link unchanged', () => {
		const out = decodeInputs('?r=2026-05-12T19:00:00.000Z&n=4&b=280&h=70&s=3&y=f&t=22');
		expect(out.pizzaCount).toBe(4);
		expect(out.ballWeight).toBe(280);
		expect(out.hydration).toBe(70);
		expect(out.saltPercent).toBe(3);
		expect(out.roomTempC).toBe(22);
	});
});

// The literal key set v=6 and v=7 wrote, for a recipe with every optional
// field forced onto the wire.
const V7_KEYS = [
	'al',
	'b',
	'bp',
	'ft',
	'fw',
	'h',
	'mm',
	'n',
	'o',
	'p',
	'pt',
	'r',
	's',
	'sa',
	'sg',
	'sh',
	't',
	'v',
	'y'
];

describe('urlState — no fridge (nf, v=8)', () => {
	it('stamps nf=1 only when the fridge is off the table', () => {
		expect(new URLSearchParams(encodeInputs({ ...base, noFridge: true })).get('nf')).toBe('1');
		expect(new URLSearchParams(encodeInputs(base)).has('nf')).toBe(false);
	});

	it('round-trips both values', () => {
		expect(decodeInputs(encodeInputs({ ...base, noFridge: true })).noFridge).toBe(true);
		expect(decodeInputs('?v=8&nf=0').noFridge).toBe(false);
	});

	it('leaves a missing nf to the default at every version — older links all had the fridge', () => {
		// Ungated, unlike al and fw: off is what every pre-v8 link was computed
		// with, so the default already reproduces them.
		for (const v of ['', 'v=1&', 'v=7&', 'v=8&', 'v=9&', 'v=10&']) {
			expect(decodeInputs(`?${v}n=4`).noFridge, v).toBeUndefined();
		}
	});

	it('ignores spellings the encoder never writes', () => {
		expect(decodeInputs('?v=8&nf=yes').noFridge).toBeUndefined();
		expect(decodeInputs('?v=8&nf=').noFridge).toBeUndefined();
	});

	it('counts as a recipe key', () => {
		expect(hasRecipeParams('?nf=1')).toBe(true);
	});
});

describe('urlState versioning', () => {
	it('stamps the current schema version onto encoded URLs', () => {
		expect(new URLSearchParams(encodeInputs(base)).get('v')).toBe('10');
	});

	it('adds only sm to the v=6 and v=7 key set with no-fridge off', () => {
		// The literal key set v=6 wrote, with every pre-v8 optional recipe field
		// forced onto the wire. A new key fails this list; the previous version of
		// this test re-stamped the same encoded string as v=6 and compared its
		// keys to itself, so it could not fail whatever the encoder emitted.
		const full = encodeInputs({
			...base,
			oilPercent: 2,
			sugarPercent: 1,
			yeastType: 'sourdough',
			preFermentTempC: 16,
			ballProof: 'cold',
			mixingMethod: 'hand',
			autolyse: false,
			flourW: 310,
			preFerments: [{ type: 'biga', flourPercent: 30 }]
		});
		expect([...new URLSearchParams(full).keys()].sort()).toEqual([...V7_KEYS, 'sm'].sort());
	});

	it('adds only sm to the v=8 key set with no-fridge on', () => {
		const full = encodeInputs({
			...base,
			oilPercent: 2,
			sugarPercent: 1,
			yeastType: 'sourdough',
			preFermentTempC: 16,
			ballProof: 'cold',
			noFridge: true,
			mixingMethod: 'hand',
			autolyse: false,
			flourW: 310,
			preFerments: [{ type: 'biga', flourPercent: 30 }]
		});
		const keys = [...new URLSearchParams(full).keys()];
		expect(keys.sort()).toEqual([...V7_KEYS, 'nf', 'sm'].sort());
	});

	it('a v=7 link decodes exactly like the same link stamped v=6', () => {
		const query = 'n=6&b=280&h=70&s=3&y=f&t=22&ft=4&r=2026-05-12T19:00:00.000Z';
		expect(decodeInputs(`?v=7&${query}`)).toEqual(decodeInputs(`?v=6&${query}`));
		// Both versions use the same defaults for autolyse and flour.
		expect(decodeInputs(`?v=7&${query}`).autolyse).toBe(decodeInputs(`?v=6&${query}`).autolyse);
		expect(decodeInputs(`?v=7&${query}`).flourW).toBe(decodeInputs(`?v=6&${query}`).flourW);
	});

	it('decodes legacy links that predate the v parameter as v1', () => {
		// Older shared/community links contain no `v` — they must keep working.
		const out = decodeInputs('?r=2026-05-12T19:00:00.000Z&n=4&b=280&h=70&y=f&t=22');
		expect(out.readyBy?.toISOString()).toBe('2026-05-12T19:00:00.000Z');
		expect(out.pizzaCount).toBe(4);
		expect(out.yeastType).toBe('fresh');
	});

	it('decodes an explicit v=1 link the same as a legacy one', () => {
		const legacy = decodeInputs('?r=2026-05-12T19:00:00.000Z&n=4&b=280&h=70&y=f&t=22');
		const versioned = decodeInputs('?v=1&r=2026-05-12T19:00:00.000Z&n=4&b=280&h=70&y=f&t=22');
		expect(versioned).toEqual(legacy);
	});

	it('v=1 links omit fridgeTempC so FormState defaults (4 °C) fill in', () => {
		// v=1 predates the fridge-temp input. Decoders must leave fridgeTempC
		// undefined so the form's default (4 °C — matching the old hardcoded
		// constant) takes over via state.apply, keeping legacy recipes stable.
		const out = decodeInputs('?v=1&r=2026-05-12T19:00:00.000Z&n=4&b=280&h=70&y=f&t=22');
		expect(out.fridgeTempC).toBeUndefined();
	});

	it('v=2 links carry fridgeTempC explicitly', () => {
		const out = decodeInputs('?v=2&r=2026-05-12T19:00:00.000Z&n=4&b=280&h=70&y=f&t=22&ft=6');
		expect(out.fridgeTempC).toBe(6);
	});

	it('v=2 links omit oil & sugar so FormState defaults (0/0) fill in', () => {
		// Every share-link issued before v=3 was a plain Neapolitan recipe — no
		// oil, no sugar. The decoder must leave oilPercent/sugarPercent
		// undefined so state.apply preserves the form defaults.
		const out = decodeInputs('?v=2&r=2026-05-12T19:00:00.000Z&n=4&b=280&h=70&y=f&t=22&ft=4');
		expect(out.oilPercent).toBeUndefined();
		expect(out.sugarPercent).toBeUndefined();
	});

	it('round-trips oil & sugar on v=3', () => {
		const out = decodeInputs(encodeInputs({ ...base, oilPercent: 5, sugarPercent: 2 }));
		expect(out.oilPercent).toBe(5);
		expect(out.sugarPercent).toBe(2);
	});

	it('v=3 links omit the mixing method so FormState defaults (spiral) fill in', () => {
		// Every share-link issued before v=4 was computed against the fixed
		// 15-min spiral mix. The decoder must leave mixingMethod undefined so
		// state.apply preserves the form default.
		const out = decodeInputs('?v=3&r=2026-05-12T19:00:00.000Z&n=4&b=280&h=70&y=f&t=22&ft=4');
		expect(out.mixingMethod).toBeUndefined();
	});

	it('round-trips hand mixing on v=4', () => {
		const out = decodeInputs(encodeInputs({ ...base, mixingMethod: 'hand' }));
		expect(out.mixingMethod).toBe('hand');
	});

	it('omits the mixing method from the encoded URL when spiral', () => {
		expect(encodeInputs(base)).not.toContain('mm=');
	});

	it('resolves the v4.0 mm=m ("machine") to spiral — the calibration it was', () => {
		const out = decodeInputs('?v=4&n=4&b=280&h=70&y=f&t=22&mm=m');
		expect(out.mixingMethod).toBe('spiral');
	});

	it('round-trips the stand mixer and accepts a hand-written mm=sp', () => {
		expect(decodeInputs(encodeInputs({ ...base, mixingMethod: 'stand' })).mixingMethod).toBe(
			'stand'
		);
		expect(decodeInputs('?v=4&n=4&mm=sp').mixingMethod).toBe('spiral');
	});

	it('omits oil & sugar from the encoded URL when both are 0', () => {
		const encoded = encodeInputs(base);
		// Compact URLs: don't carry zero defaults — saves bytes and matches the
		// shape of every existing share-link issued before v=3.
		expect(encoded).not.toContain('o=');
		expect(encoded).not.toContain('sg=');
	});

	// Exercise all three version gates: autolyse, flour and salt adjustment.
	// Checking pizzaCount alone once let `Number(v) || 1` send 'v=garbage'
	// to v1 and change the schedule and yeast weight for two major versions.
	const RECIPE = 'n=4&b=280&h=70&y=f&t=22';

	it('a missing v is a legacy link: autolyse off, no flour stated', () => {
		const out = decodeInputs(`?${RECIPE}`);
		expect(out.autolyse).toBe(false);
		expect(out.flourW).toBeNull();
		expect(out.saltAdjustment).toBe(false);
	});

	it('falls back to the current decoder when the requested version is unknown', () => {
		// A future deployment shipped v=99; today's app should still extract
		// whatever it understands of the current schema.
		const out = decodeInputs(`?v=99&${RECIPE}`);
		expect(out.pizzaCount).toBe(4);
		expect(out.autolyse).toBeUndefined();
		expect(out.flourW).toBeUndefined();
		expect(out.saltAdjustment).toBe(true);
		expect(out).toEqual(decodeInputs(`?v=10&${RECIPE}`));
	});

	it('a present but unreadable v is a mangled current link, not a legacy one', () => {
		// 'v=garbage', 'v=' and 'v=0' all come from a link the current app wrote
		// and something along the way chewed. Reading them as v1 silently turned
		// autolyse off and dropped the flour.
		for (const v of ['garbage', '', '0', '-1', '6.5']) {
			const out = decodeInputs(`?v=${v}&${RECIPE}`);
			expect(out.pizzaCount, `v=${v}`).toBe(4);
			expect(out.autolyse, `v=${v}`).toBeUndefined();
			expect(out.flourW, `v=${v}`).toBeUndefined();
			expect(out.saltAdjustment, `v=${v}`).toBe(true);
			expect(out, `v=${v}`).toEqual(decodeInputs(`?v=10&${RECIPE}`));
		}
	});
});

describe('salt adjustment (sm, v9 opt-in and v10 opt-out)', () => {
	// At 3% salt both calculations give the same answer. With 2% salt and
	// 9 h 15 min to bake, accidentally opting in changes the yeast weight.
	const recipe = 'n=6&b=280&h=70&s=2&y=f&t=22&sa=2026-05-12T09:45:00Z&r=2026-05-12T19:00:00Z';
	const defaults = defaultInputs(new Date('2026-05-01T08:00:00Z'));

	function checkSaveAndReshare(opened: SerializableInputs) {
		const storage = makeStorage();
		const search = encodeInputs(opened);
		saveRecipe(storage, { name: 'Friday', search, savedAt: '2026-05-01T08:00:00Z' });
		const [saved] = loadRecipes(storage);
		const reopened = { ...defaults, ...decodeInputs(saved.search) };
		expect(reopened).toEqual(opened);
		expect({ ...defaults, ...decodeStoredRecipe(search) }).toEqual(opened);

		const shared = encodeInputs(reopened);
		expect(shared).toBe(search);
		const params = new URLSearchParams(shared);
		expect(params.get('v')).toBe('10');
		expect(params.getAll('sm')).toEqual([opened.saltAdjustment ? '1' : '0']);
		const reshared = { ...defaults, ...decodeInputs(shared) };
		expect(computeSchedule(reshared)).toEqual(computeSchedule(opened));
	}

	it.each([null, 1, 2, 3, 4, 5, 6, 7, 8])(
		'keeps the original weights and times when saving and sharing a legacy recipe (v=%s)',
		(version) => {
			const query = version === null ? recipe : `v=${version}&${recipe}`;
			const decoded = decodeInputs(query);
			expect(decoded.saltAdjustment).toBe(false);
			expect(decodeInputs(`${query}&sm=1`)).toEqual(decoded);
			expect(decodeStoredRecipe(`${query}&sm=1`).saltAdjustment).toBe(false);

			const opened = { ...defaults, ...decoded };
			const autolyse = (version ?? 1) >= 5;
			expect(opened.saltPercent).toBe(2);
			expect(opened.autolyse).toBe(autolyse);
			expect(opened.flourW).toBe((version ?? 1) >= 6 ? 265 : null);
			const plan = computeSchedule(opened);
			expect(plan.ingredients.yeast).toBeCloseTo(autolyse ? 1.9512195122 : 1.8365673681, 9);
			expect(findStep(plan, 'mix').at).toEqual(
				new Date(autolyse ? '2026-05-12T10:30:00Z' : '2026-05-12T10:00:00Z')
			);
			checkSaveAndReshare(opened);
		}
	);

	it.each([false, true])('preserves the v=9 choice through saving and sharing (on: %s)', (on) => {
		const query = `v=9&${recipe}${on ? '&sm=1' : ''}`;
		const opened = { ...defaults, ...decodeInputs(query) };
		expect(opened.saltAdjustment).toBe(on);
		expect(decodeStoredRecipe(query).saltAdjustment).toBe(on);
		const plan = computeSchedule(opened);
		expect(plan.ingredients.yeast).toBeCloseTo(on ? 1.8365673681 : 1.9512195122, 9);
		expect(findStep(plan, 'mix').at).toEqual(new Date('2026-05-12T10:30:00Z'));
		checkSaveAndReshare(opened);
	});

	it('a cached v9 app still reads the adjusted dose when opening a new v10 link', () => {
		// A v10 round trip alone missed this: v9 requires exactly one sm=1 even
		// on a newer link. Omitting the default gave 1.95 g instead of 1.84 g.
		const link = new URLSearchParams(
			encodeInputs({ ...defaults, ...decodeInputs(`v=10&${recipe}`) })
		);
		expect(link.getAll('sm')).toEqual(['1']);
		link.set('v', '9');
		const opened = { ...defaults, ...decodeInputs(link.toString()) };
		expect(computeSchedule(opened).ingredients.yeast).toBeCloseTo(1.8365673681, 9);
	});

	it.each([
		{ flag: '', on: true, grams: 1.8365673681 },
		{ flag: '&sm=1', on: true, grams: 1.8365673681 },
		{ flag: '&sm=0', on: false, grams: 1.9512195122 }
	])('keeps the yeast dose when saving and sharing v10$flag', ({ flag, on, grams }) => {
		const query = `v=10&${recipe}${flag}`;
		const opened = { ...defaults, ...decodeInputs(query) };
		expect(opened.saltAdjustment).toBe(on);
		expect(decodeStoredRecipe(query).saltAdjustment).toBe(on);
		expect(computeSchedule(opened).ingredients.yeast).toBeCloseTo(grams, 9);
		checkSaveAndReshare(opened);
	});

	it.each([9, 10])('keeps an invalid or repeated v%i flag off, including in recipe memory', (v) => {
		for (const value of ['', '0', 'true', '01', '1.0', '1e0', '+1', '1&sm=0', '1&sm=1']) {
			const query = `v=${v}&${recipe}&sm=${value}`;
			const decoded = decodeInputs(query);
			expect(decoded.saltAdjustment, value).toBe(false);
			expect(decodeStoredRecipe(query).saltAdjustment, value).toBe(false);
			expect(new URLSearchParams(encodeInputs({ ...defaults, ...decoded })).getAll('sm')).toEqual([
				'0'
			]);
		}
	});
});

describe('view mode in the URL', () => {
	it('stamps md=b when encoding in beginner mode and omits it in expert mode', () => {
		expect(encodeInputs(base, { mode: 'beginner' })).toContain('md=b');
		expect(encodeInputs(base, { mode: 'expert' })).not.toContain('md=');
		expect(encodeInputs(base)).not.toContain('md=');
	});

	it('resolves an explicit md param in either direction', () => {
		expect(decodeUiMode('?md=b&n=4')).toBe('beginner');
		expect(decodeUiMode('?md=e&n=4')).toBe('expert');
	});

	it('resolves any recipe link without md as expert — pre-v4 links were made in the full view', () => {
		expect(decodeUiMode('?v=3&n=4&b=280&h=70&y=f&t=22')).toBe('expert');
		// Legacy links predate the v param but still carry recipe keys.
		expect(decodeUiMode('?r=2026-05-12T19:00:00.000Z&n=4')).toBe('expert');
	});

	it('returns null for a fresh visit so the caller can fall back to the stored preference', () => {
		expect(decodeUiMode('')).toBeNull();
		expect(decodeUiMode('?')).toBeNull();
	});

	it('treats a foreign-params-only URL as a fresh visit — utm tags must not force expert', () => {
		expect(decodeUiMode('?utm_source=newsletter&utm_medium=email')).toBeNull();
		expect(decodeUiMode('?fbclid=IwAR0abc')).toBeNull();
	});

	it('round-trips beginner mode through encode and decode', () => {
		expect(decodeUiMode(`?${encodeInputs(base, { mode: 'beginner' })}`)).toBe('beginner');
	});
});

describe('hasRecipeParams', () => {
	it('is false for empty and bare queries', () => {
		expect(hasRecipeParams('')).toBe(false);
		expect(hasRecipeParams('?')).toBe(false);
	});

	it('is false when the URL only carries foreign params', () => {
		expect(hasRecipeParams('?utm_source=x&utm_campaign=y&fbclid=z')).toBe(false);
	});

	it('recognises every v=10 recipe key, including sm when the adjustment is inactive', () => {
		// Force every optional key onto the wire, then check each in isolation.
		const full = encodeInputs(
			{
				...base,
				saltAdjustment: false,
				oilPercent: 2,
				sugarPercent: 1,
				yeastType: 'sourdough',
				preFermentTempC: 16,
				ballProof: 'cold',
				noFridge: true,
				mixingMethod: 'hand',
				// autolyse is stamped only on the opt-out ('al=0'), so force it off
				// to put the key on the wire.
				autolyse: false,
				preFerments: [{ type: 'biga', flourPercent: 30 }]
			},
			{ mode: 'beginner' }
		);
		expect(decodeInputs(full).saltAdjustment).toBe(false);
		const keys = [...new URLSearchParams(full).keys()];
		expect(keys.sort()).toEqual([...V7_KEYS, 'md', 'nf', 'sm'].sort());
		for (const key of keys) {
			// 'md' is the one key the encoder writes that is NOT recipe — see below.
			expect(hasRecipeParams(`?${key}=1`), key).toBe(key !== 'md');
		}
	});

	it('is true when a recipe key hides between foreign params', () => {
		expect(hasRecipeParams('?utm_source=x&n=4&fbclid=z')).toBe(true);
	});

	it('every decoder takes the query with or without its leading ?', () => {
		// Three of them used to strip the '?' by hand before handing the string
		// to URLSearchParams, which strips it itself; the fourth said so in a
		// comment. The strips are gone, so this is what holds both call shapes.
		const q = 'v=7&n=4&h=65&md=b';
		expect(decodeInputs(`?${q}`)).toEqual(decodeInputs(q));
		expect(decodeInputs(q).hydration).toBe(65);
		expect(decodeUiMode(`?${q}`)).toBe(decodeUiMode(q));
		expect(decodeUiMode(q)).toBe('beginner');
		expect(hasRecipeParams(`?${q}`)).toBe(hasRecipeParams(q));
		expect(hasRecipeParams('?utm_source=x')).toBe(false);
		expect(hasRecipeParams('utm_source=x')).toBe(false);
	});

	it('md=e is a tolerated hand-written spelling the encoder never writes', () => {
		// encode stamps md only for beginner; a link that says expert outright
		// still has to be honoured, because a published key shape is forever.
		expect(encodeInputs(base, { mode: 'expert' })).not.toContain('md=');
		expect(decodeUiMode('?md=e')).toBe('expert');
		expect(decodeUiMode('?md=e&n=4')).toBe('expert');
	});

	it('the view-mode key alone is not a recipe link', () => {
		// 'md' is interface state: the query is the recipe and nothing else.
		// Counting it meant '?md=b' alone suppressed the device's last-recipe
		// restore and landed the visitor on a plan of default values. It stays
		// decodable — the mode it asks for is still honoured.
		expect(hasRecipeParams('?md=b')).toBe(false);
		expect(hasRecipeParams('?md=e')).toBe(false);
		expect(hasRecipeParams('?md=b&utm_source=x')).toBe(false);
		expect(decodeUiMode('?md=b')).toBe('beginner');
		expect(decodeUiMode('?md=e')).toBe('expert');
		// With a recipe attached it is a recipe link like any other.
		expect(hasRecipeParams('?md=b&n=4')).toBe(true);
	});

	it('accepts the query with or without the leading question mark', () => {
		expect(hasRecipeParams('v=4&n=6')).toBe(true);
		expect(hasRecipeParams('?v=4&n=6')).toBe(true);
	});
});

describe('autolyse (al)', () => {
	it('omits al when autolyse is on (the v=5 default)', () => {
		expect(encodeInputs({ ...base, autolyse: true })).not.toContain('al=');
	});

	it('stamps al=0 for the expert opt-out', () => {
		expect(encodeInputs({ ...base, autolyse: false })).toContain('al=0');
	});

	it('decodes al=0 as off and any other value as on', () => {
		expect(decodeInputs('?v=5&al=0').autolyse).toBe(false);
		expect(decodeInputs('?v=5&al=1').autolyse).toBe(true);
	});

	it('leaves autolyse undefined on a v=5 link with no al, so the default (on) fills in', () => {
		expect(decodeInputs('?v=5&r=2026-05-12T19:00:00.000Z&n=4').autolyse).toBeUndefined();
	});

	it('decodes a pre-v5 link with no al as OFF — old links predate autolyse', () => {
		// v=4 and older were computed without an autolyse rest; they must keep
		// reproducing that schedule, so the missing key resolves to off.
		expect(decodeInputs('?v=4&r=2026-05-12T19:00:00.000Z&n=4').autolyse).toBe(false);
		expect(decodeInputs('?r=2026-05-12T19:00:00.000Z&n=4').autolyse).toBe(false);
	});

	it('round-trips the opt-out; the default recipe decodes to undefined (form default on)', () => {
		expect(decodeInputs(encodeInputs({ ...base, autolyse: false })).autolyse).toBe(false);
		expect(decodeInputs(encodeInputs({ ...base, autolyse: true })).autolyse).toBeUndefined();
	});
});

describe('urlState — flour strength (fw, v=6)', () => {
	it('omits fw for the default flour', () => {
		expect(encodeInputs({ ...base, flourW: 265 })).not.toContain('fw=');
	});

	it('stamps fw=0 for "no flour stated"', () => {
		expect(encodeInputs({ ...base, flourW: null })).toContain('fw=0');
	});

	it('stamps the number for any other strength', () => {
		expect(encodeInputs({ ...base, flourW: 310 })).toContain('fw=310');
	});

	it('round-trips every non-default strength', () => {
		for (const w of [180, 310, 342]) {
			expect(decodeInputs(`?${encodeInputs({ ...base, flourW: w })}`).flourW).toBe(w);
		}
		expect(decodeInputs(`?${encodeInputs({ ...base, flourW: null })}`).flourW).toBeNull();
	});

	it('round-trips the default flour through omission', () => {
		// The default is omitted from the URL and left undefined by the decoder,
		// so FormState's own default supplies it — the same trick 'al' uses.
		const encoded = encodeInputs({ ...base, flourW: 265 });
		expect(decodeInputs(`?${encoded}`).flourW).toBeUndefined();
	});

	it('clamps a hand-crafted out-of-band strength', () => {
		expect(decodeInputs('?v=6&fw=9000').flourW).toBe(400);
		expect(decodeInputs('?v=6&fw=1').flourW).toBe(150);
	});

	it('leaves flourW undefined on a v=6 link with no fw, so the default fills in', () => {
		expect(decodeInputs('?v=6&r=2026-05-12T19:00:00.000Z&n=4').flourW).toBeUndefined();
	});

	it('decodes pre-v6 links as "no flour stated"', () => {
		// Every link shared before v6 predates the field — it must not
		// retroactively claim a flour it was never made with.
		for (const v of ['', 'v=1&', 'v=2&', 'v=3&', 'v=4&', 'v=5&']) {
			expect(decodeInputs(`?${v}r=2026-05-12T19:00:00.000Z&n=4`).flourW).toBeNull();
		}
	});

	it('still honours an explicit fw on a pre-v6 link', () => {
		// Hand-written links are allowed to opt in early; the version gate only
		// supplies the default when the key is absent.
		expect(decodeInputs('?v=4&fw=310').flourW).toBe(310);
	});
});

describe('decodeStoredRecipe', () => {
	it('matches decodeInputs for everything but the flour gate', () => {
		const q = encodeInputs({ ...base, flourW: 310, hydration: 65 });
		expect(decodeStoredRecipe(q)).toEqual(decodeInputs(q));
	});

	it('lets the default flour fill in when the stored recipe predates the field', () => {
		// A v=5 memory is this device's own last recipe, not a stranger's link —
		// pinning it to "no flour" forever would hide the feature from every
		// returning user.
		const stored = 'v=5&r=2026-05-12T19:00:00.000Z&n=4&al=0';
		expect(decodeInputs(stored).flourW).toBeNull();
		expect(decodeStoredRecipe(stored).flourW).toBeUndefined();
		expect('flourW' in decodeStoredRecipe(stored)).toBe(false);
	});

	it('still honours an explicit "no flour" choice', () => {
		expect(decodeStoredRecipe('v=6&fw=0&n=4').flourW).toBeNull();
	});

	it('honours a stored strength', () => {
		expect(decodeStoredRecipe('v=6&fw=310&n=4').flourW).toBe(310);
	});

	it('accepts a query with or without the leading "?"', () => {
		expect(decodeStoredRecipe('?v=6&fw=310&n=4')).toEqual(decodeStoredRecipe('v=6&fw=310&n=4'));
		expect(decodeStoredRecipe('?v=5&n=4').flourW).toBeUndefined();
	});
});

describe('version alignment', () => {
	it('keeps the app major version in step with the URL schema version', () => {
		// The two are kept equal on purpose: the schema version is the part of
		// the app users carry around in bookmarks and community rows, so "which
		// Knead Time wrote this link" should be answerable from the app version
		// alone. A schema bump therefore forces a major bump, and this test is
		// what stops the two drifting apart between releases.
		const pkg = JSON.parse(
			readFileSync(new URL('../../../package.json', import.meta.url), 'utf8')
		) as { version: string };
		const appMajor = Number(pkg.version.split('.')[0]);
		const stamped = Number(new URLSearchParams(encodeInputs(base)).get('v'));

		expect(Number.isNaN(appMajor)).toBe(false);
		expect(appMajor).toBe(stamped);
	});
});
