import { describe, expect, it } from 'vitest';
import { computeSchedule } from './dough/schedule';
import { defaultInputs, findStep } from './dough/testFixtures';
import type { DoughInputs, PreFermentType, YeastType } from './dough/types';
import { formatGrams, formatYeastGrams } from './format';
import { LOCALES, MESSAGES } from './i18n/messages';
import { ingredientSections } from './ingredientRows';
import { reminderBody } from './push/reminders';
import {
	stepDescription,
	stepDetail,
	stepDetailText,
	stepIngredients,
	stepTitle,
	yeastIngredientName,
	flourIngredientName
} from './stepCopy';

// stepCopy tests use the decimal ball weight (288.5 g) by default because
// formatBallWeight's decimal-rendering is a regression worth covering.
function inputs(overrides: Partial<DoughInputs> = {}): DoughInputs {
	return defaultInputs({ ballWeight: 288.5, ...overrides });
}

// A window wide enough to fit a pre-ferment phase.
function prefermentInputs(type: PreFermentType, overrides: Partial<DoughInputs> = {}): DoughInputs {
	return inputs({
		startAt: new Date('2026-05-11T07:00:00Z'),
		readyBy: new Date('2026-05-12T19:00:00Z'),
		preFerments: type === 'none' ? [] : [{ type, flourPercent: 30 }],
		...overrides
	});
}

describe('stepTitle', () => {
	it('returns the localized step title', () => {
		const r = computeSchedule(inputs());
		const divide = findStep(r, 'divide');
		expect(stepTitle(divide, MESSAGES.en)).toBe('Divide & ball');
		expect(stepTitle(divide, MESSAGES.de)).toBe('Portionieren');
		expect(stepTitle(divide, MESSAGES.it)).toBe('Staglio');
	});

	it('titles each preferment-mix step by its own type', () => {
		const r = computeSchedule(
			prefermentInputs('biga', {
				preFerments: [
					{ type: 'biga', flourPercent: 30 },
					{ type: 'poolish', flourPercent: 20 }
				]
			})
		);
		const [biga, poolish] = r.steps.filter((s) => s.kind === 'preferment-mix');
		expect(stepTitle(biga, MESSAGES.en)).toBe(MESSAGES.en.steps.preferment_mix_biga);
		expect(stepTitle(poolish, MESSAGES.en)).toBe(MESSAGES.en.steps.preferment_mix_poolish);
	});
});

describe('stepDescription — divide step', () => {
	it('interpolates pizza count and ball weight into the description (en)', () => {
		const r = computeSchedule(inputs());
		const divide = findStep(r, 'divide');
		const desc = stepDescription(divide, MESSAGES.en, r);
		expect(desc).toContain('6');
		expect(desc).toContain('288.5');
		expect(desc).not.toContain('{n}');
		expect(desc).not.toContain('{weight}');
	});

	it('interpolates in German', () => {
		const r = computeSchedule(inputs({ pizzaCount: 4, ballWeight: 280 }));
		const desc = stepDescription(findStep(r, 'divide'), MESSAGES.de, r);
		expect(desc).toContain('4');
		expect(desc).toContain('280');
		expect(desc).toContain('Teiglinge');
	});

	it('shows the ball weight at 0.1 g precision so Round-numbers shifts are visible', () => {
		const r = computeSchedule(inputs({ ballWeight: 288.5 }));
		expect(stepDescription(findStep(r, 'divide'), MESSAGES.en, r)).toContain('288.5');
	});

	it('omits the decimal for integer ball weights', () => {
		const r = computeSchedule(inputs({ ballWeight: 280 }));
		const desc = stepDescription(findStep(r, 'divide'), MESSAGES.en, r);
		expect(desc).toContain('280 g');
		expect(desc).not.toContain('280.0');
	});

	it('falls back to the raw template when no schedule context is supplied', () => {
		const r = computeSchedule(inputs());
		expect(stepDescription(findStep(r, 'divide'), MESSAGES.en)).toBe(MESSAGES.en.steps.divide_desc);
	});
});

describe('stepDescription — prep / mix method copy', () => {
	it('drops the ingredient amounts from the prose (they move to the list)', () => {
		const r = computeSchedule(inputs());
		const prep = stepDescription(findStep(r, 'prep'), MESSAGES.en, r);
		const mix = stepDescription(findStep(r, 'mix'), MESSAGES.en, r);
		expect(prep).not.toMatch(/\d+ g flour/);
		expect(mix).not.toMatch(/\d+ g flour/);
		expect(prep).not.toContain('{');
		expect(mix).not.toContain('{');
	});

	it('interpolates the recommended water temperature into the mix method', () => {
		const r = computeSchedule(inputs());
		const desc = stepDescription(findStep(r, 'mix'), MESSAGES.en, r);
		expect(desc).toContain(`${r.idealWaterTempC} °C`);
		expect(desc).not.toContain('{water_temp}');
	});

	it('mentions chilling with ice for the baker with a hot kitchen', () => {
		const r = computeSchedule(inputs({ roomTempC: 30 }));
		expect(stepDescription(findStep(r, 'mix'), MESSAGES.en, r).toLowerCase()).toContain('ice');
	});

	it('falls back to the raw mix template when no schedule context is supplied', () => {
		const r = computeSchedule(inputs());
		expect(stepDescription(findStep(r, 'mix'), MESSAGES.en)).toBe(MESSAGES.en.steps.mix_desc);
	});

	it('appends the spiral kneading technique to the mix method by default', () => {
		const r = computeSchedule(inputs());
		const desc = stepDescription(findStep(r, 'mix'), MESSAGES.en, r);
		expect(desc).toContain(MESSAGES.en.steps.mix_technique_spiral);
		expect(desc).not.toContain(MESSAGES.en.steps.mix_technique_hand);
	});

	it('appends the stand-mixer technique when kneading with the dough hook', () => {
		const r = computeSchedule(inputs({ mixingMethod: 'stand' }));
		const desc = stepDescription(findStep(r, 'mix'), MESSAGES.en, r);
		expect(desc).toContain(MESSAGES.en.steps.mix_technique_stand);
		expect(desc).not.toContain(MESSAGES.en.steps.mix_technique_spiral);
	});

	it('appends the hand kneading technique when mixing by hand, also under a pre-ferment', () => {
		const plain = computeSchedule(inputs({ mixingMethod: 'hand' }));
		expect(stepDescription(findStep(plain, 'mix'), MESSAGES.en, plain)).toContain(
			MESSAGES.en.steps.mix_technique_hand
		);
		const withBiga = computeSchedule(prefermentInputs('biga', { mixingMethod: 'hand' }));
		const desc = stepDescription(findStep(withBiga, 'mix'), MESSAGES.en, withBiga);
		expect(desc).toContain(MESSAGES.en.steps.mix_desc_with_biga.split('{')[0]);
		expect(desc).toContain(MESSAGES.en.steps.mix_technique_hand);
	});

	it('uses the with-preferment prep copy and notes the yeast lives in the pre-dough', () => {
		const r = computeSchedule(prefermentInputs('poolish'));
		const desc = stepDescription(findStep(r, 'prep'), MESSAGES.en, r);
		expect(desc).toBe(MESSAGES.en.steps.prep_desc_with_preferment);
		expect(desc.toLowerCase()).toContain('yeast');
	});

	it('names the pre-ferment by type in the mix method, across locales', () => {
		for (const type of ['biga', 'poolish'] as const) {
			const r = computeSchedule(prefermentInputs(type));
			const mix = findStep(r, 'mix');
			for (const locale of ['en', 'de', 'it'] as const) {
				expect(stepDescription(mix, MESSAGES[locale], r).toLowerCase()).toContain(type);
			}
			expect(stepDescription(mix, MESSAGES.en, r)).toContain(`${r.idealWaterTempC} °C`);
		}
	});

	it('uses the combined mix copy when biga and poolish run together', () => {
		const r = computeSchedule(
			prefermentInputs('biga', {
				preFerments: [
					{ type: 'biga', flourPercent: 30 },
					{ type: 'poolish', flourPercent: 20 }
				]
			})
		);
		const desc = stepDescription(findStep(r, 'mix'), MESSAGES.en, r);
		expect(desc.toLowerCase()).toContain('biga');
		expect(desc.toLowerCase()).toContain('poolish');
		expect(desc).toContain(`${r.idealWaterTempC} °C`);
		expect(desc).not.toContain('{');
	});

	it('lists each pre-dough on its own preferment-mix step with its own amounts', () => {
		const r = computeSchedule(
			prefermentInputs('biga', {
				// Both portions need to exceed 1 g to expose a missing hundredth.
				pizzaCount: 30,
				preFerments: [
					{ type: 'biga', flourPercent: 30 },
					{ type: 'poolish', flourPercent: 20 }
				]
			})
		);
		const [bigaStep, poolishStep] = r.steps.filter((s) => s.kind === 'preferment-mix');
		const bigaList = stepIngredients(bigaStep, MESSAGES.en, r);
		const poolishList = stepIngredients(poolishStep, MESSAGES.en, r);
		const [bigaIng, poolishIng] = r.ingredients.preFerments;
		expect(bigaList[0].amount).toBe(formatGrams(bigaIng.flour));
		expect(poolishList[0].amount).toBe(formatGrams(poolishIng.flour));
		expect(bigaList[2].amount).toBe(formatYeastGrams(bigaIng.yeast, r.yeastType, 'en'));
		expect(poolishList[2].amount).toBe(formatYeastGrams(poolishIng.yeast, r.yeastType, 'en'));
	});
});

describe('stepDescription — preferment-mix method copy', () => {
	it('picks the biga method copy for a biga pre-ferment', () => {
		const r = computeSchedule(prefermentInputs('biga'));
		expect(stepDescription(findStep(r, 'preferment-mix'), MESSAGES.en, r)).toBe(
			MESSAGES.en.steps.preferment_mix_desc_biga
		);
	});

	it('picks the poolish method copy for a poolish pre-ferment', () => {
		const r = computeSchedule(prefermentInputs('poolish'));
		expect(stepDescription(findStep(r, 'preferment-mix'), MESSAGES.it, r)).toBe(
			MESSAGES.it.steps.preferment_mix_desc_poolish
		);
	});

	it('omits weights, durations and "overnight" wording', () => {
		const r = computeSchedule(prefermentInputs('biga'));
		const desc = stepDescription(findStep(r, 'preferment-mix'), MESSAGES.en, r);
		expect(desc).not.toMatch(/\d+ g/);
		expect(desc).not.toContain('{');
		expect(desc.toLowerCase()).not.toContain('overnight');
	});
});

describe('stepDescription — proofing steps omit duration (shown in column)', () => {
	function hhmmOf(minutes: number) {
		const h = String(Math.floor(minutes / 60)).padStart(2, '0');
		const m = String(minutes % 60).padStart(2, '0');
		return `${h}:${m}`;
	}

	it('bulk-room description has no duration and no placeholder', () => {
		const r = computeSchedule(
			inputs({
				startAt: new Date('2026-05-12T13:00:00Z'),
				readyBy: new Date('2026-05-12T19:00:00Z')
			})
		);
		const step = findStep(r, 'bulk-room');
		const desc = stepDescription(step, MESSAGES.en, r);
		expect(desc).toBe(MESSAGES.en.steps.bulk_room_desc);
		expect(desc).not.toContain(hhmmOf(step.durationMinutes));
	});

	it('bulk-cold and final-proof descriptions have no duration (cold mode)', () => {
		const r = computeSchedule(prefermentInputs('none'));
		for (const kind of ['bulk-cold', 'final-proof'] as const) {
			const step = findStep(r, kind);
			expect(stepDescription(step, MESSAGES.de, r)).not.toContain(hhmmOf(step.durationMinutes));
		}
	});
});

describe('stepDescription — ready step', () => {
	it('returns the raw template for the ready step', () => {
		const r = computeSchedule(inputs());
		const ready = findStep(r, 'ready');
		expect(stepDescription(ready, MESSAGES.en, r)).toBe(MESSAGES.en.steps.ready_desc);
		expect(stepDescription(ready, MESSAGES.de, r)).toBe(MESSAGES.de.steps.ready_desc);
	});
});

describe('stepIngredients — weighed amounts', () => {
	it('lists flour, water, salt and fresh yeast for the no-preferment prep step', () => {
		const r = computeSchedule(inputs());
		const list = stepIngredients(findStep(r, 'prep'), MESSAGES.en, r);
		expect(list.map((i) => i.name)).toEqual(['Flour', 'Water', 'Salt', 'Fresh yeast']);
		expect(list[0]).toEqual({ amount: formatGrams(r.ingredients.flour), name: 'Flour' });
		expect(list[3].amount).toBe('3.04 g');
	});

	it('lists nothing for the no-preferment mix step — everything was weighed at prep', () => {
		const r = computeSchedule(inputs());
		expect(stepIngredients(findStep(r, 'mix'), MESSAGES.en, r)).toEqual([]);
	});

	it('uses the sourdough-starter name when the yeast is sourdough', () => {
		const r = computeSchedule(inputs({ yeastType: 'sourdough' }));
		const list = stepIngredients(findStep(r, 'prep'), MESSAGES.en, r);
		expect(list.map((i) => i.name)).toContain('Sourdough starter');
		expect(list.map((i) => i.name)).not.toContain('Fresh yeast');
	});

	it('localizes the ingredient names', () => {
		const r = computeSchedule(inputs());
		const list = stepIngredients(findStep(r, 'prep'), MESSAGES.de, r);
		expect(list.map((i) => i.name)).toEqual(['Mehl', 'Wasser', 'Salz', 'Frischhefe']);
	});

	it('drops yeast from day-two prep when a pre-ferment carries it, and mix lists nothing', () => {
		const r = computeSchedule(prefermentInputs('biga'));
		expect(stepIngredients(findStep(r, 'prep'), MESSAGES.en, r).map((i) => i.name)).toEqual([
			'Flour',
			'Water',
			'Salt'
		]);
		expect(stepIngredients(findStep(r, 'mix'), MESSAGES.en, r)).toEqual([]);
	});

	it('lists the pre-ferment flour, water and yeast for the preferment-mix step', () => {
		const r = computeSchedule(prefermentInputs('poolish'));
		const list = stepIngredients(findStep(r, 'preferment-mix'), MESSAGES.en, r);
		expect(list.map((i) => i.name)).toEqual(['Flour', 'Water', 'Fresh yeast']);
		const [poolish] = r.ingredients.preFerments;
		expect(list[0].amount).toBe(formatGrams(poolish.flour));
		expect(list[2].amount).toBe(formatYeastGrams(poolish.yeast, r.yeastType, 'en'));
	});

	it('appends an oil row to prep when oilPercent > 0, without repeating it at mix', () => {
		const r = computeSchedule(inputs({ oilPercent: 5 }));
		const prep = stepIngredients(findStep(r, 'prep'), MESSAGES.en, r);
		expect(prep[prep.length - 1]).toEqual({ amount: formatGrams(r.ingredients.oil), name: 'Oil' });
		expect(prep.map((i) => i.name)).not.toContain('Sugar');
		expect(stepIngredients(findStep(r, 'mix'), MESSAGES.en, r)).toEqual([]);
	});

	it('appends a sugar row when sugarPercent > 0', () => {
		const r = computeSchedule(inputs({ sugarPercent: 2 }));
		const prep = stepIngredients(findStep(r, 'prep'), MESSAGES.en, r);
		expect(prep.map((i) => i.name)).toContain('Sugar');
		expect(prep.map((i) => i.name)).not.toContain('Oil');
	});

	it('appends both oil and sugar rows when both are present', () => {
		const r = computeSchedule(inputs({ oilPercent: 5, sugarPercent: 2 }));
		const names = stepIngredients(findStep(r, 'prep'), MESSAGES.en, r).map((i) => i.name);
		expect(names).toContain('Oil');
		expect(names).toContain('Sugar');
	});

	it('weighs oil and sugar at the mix step when a pre-ferment is set', () => {
		const r = computeSchedule(prefermentInputs('biga', { oilPercent: 4, sugarPercent: 1.5 }));
		expect(stepIngredients(findStep(r, 'mix'), MESSAGES.en, r).map((i) => i.name)).toEqual([
			'Oil',
			'Sugar'
		]);
		// ...but not at day-two prep, which only weighs the basics.
		const prep = stepIngredients(findStep(r, 'prep'), MESSAGES.en, r).map((i) => i.name);
		expect(prep).not.toContain('Oil');
	});

	it('returns no ingredient rows for waiting / shaping steps', () => {
		const r = computeSchedule(prefermentInputs('none'));
		for (const kind of ['bulk-cold', 'divide', 'final-proof', 'ready'] as const) {
			expect(stepIngredients(findStep(r, kind), MESSAGES.en, r)).toEqual([]);
		}
	});
});

describe('weights in the language the step is read in', () => {
	// The yeast dose must be comparable with salt adjustment on or off. Use enough
	// dough for the dry yeast to land above 1 g too, where tenths hid changes.
	it.each([
		{ yeastType: 'fresh', pizzaCount: 6, autolyse: true, expected: '1,95 g' },
		{ yeastType: 'instant', pizzaCount: 12, autolyse: false, expected: '1,22 g' },
		{ yeastType: 'active-dry', pizzaCount: 12, autolyse: false, expected: '1,47 g' }
	] as const)(
		'keeps $yeastType yeast identical on the ticket, step, calendar and reminder',
		({ yeastType, pizzaCount, autolyse, expected }) => {
			const recipe = defaultInputs({
				startAt: new Date('2026-05-12T09:45:00Z'),
				saltPercent: 2.5,
				yeastType,
				pizzaCount,
				autolyse
			});
			const s = computeSchedule(recipe);
			const [ticket] = ingredientSections(
				s.ingredients,
				yeastType,
				s.yeastPercent,
				recipe.flourW,
				MESSAGES.de,
				'de'
			);
			const yeast = ticket.rows.at(-1)!;
			expect(yeast.amount).toBe(expected);
			const step = findStep(s, autolyse ? 'mix' : 'prep');
			expect(stepIngredients(step, MESSAGES.de, s, 'de')).toContainEqual({
				amount: expected,
				name: yeast.label
			});
			const line = `${expected} ${yeast.label}`;
			expect(stepDetailText(step, MESSAGES.de, s, { locale: 'de' }).split('\n')).toContain(line);
			expect(reminderBody(step, MESSAGES.de, s, 'de')).toContain(line);
		}
	);

	// stepIngredients and stepDescription formatted every weight with the
	// English decimal point whatever language the step was in, so a German
	// schedule listed "1.3 g Frischhefe" and told the baker to divide into
	// balls of "288.5 g". The step copy suite compared its expectations against
	// formatGrams() called the same way, so both sides moved together and
	// nothing could fail.
	it('punctuates a step ingredient list in the given locale', () => {
		const r = computeSchedule(inputs());
		const prep = stepIngredients(findStep(r, 'prep'), MESSAGES.de, r, 'de');
		expect(prep.every((ing) => !/\d\.\d/.test(ing.amount))).toBe(true);
		expect(prep.some((ing) => /\d,\d/.test(ing.amount))).toBe(true);
	});

	it('punctuates the ball weight in the divide copy', () => {
		const r = computeSchedule(inputs());
		const divide = findStep(r, 'divide');
		expect(stepDescription(divide, MESSAGES.de, r, 'de')).toContain('288,5');
		expect(stepDescription(divide, MESSAGES.de, r, 'de')).not.toContain('288.5');
		// The default is still English, which is what every caller that has no
		// locale to give (and the raw-template path) gets.
		expect(stepDescription(divide, MESSAGES.en, r)).toContain('288.5');
	});

	it('carries the locale into the calendar text, which must match the page', () => {
		const r = computeSchedule(inputs());
		const prep = findStep(r, 'prep');
		const lines = stepDetailText(prep, MESSAGES.de, r, { locale: 'de' }).split('\n');
		expect(lines[0]).toBe(
			`${formatGrams(r.ingredients.flour, 'de')} ${MESSAGES.de.ingredients.flour}`
		);
		expect(lines.every((l) => !/\d\.\d/.test(l))).toBe(true);
	});
});

describe('stepDetailText — flat .ics form', () => {
	it('joins the ingredient list and the method into newline-separated text', () => {
		const r = computeSchedule(inputs());
		const text = stepDetailText(findStep(r, 'prep'), MESSAGES.en, r);
		const lines = text.split('\n');
		expect(lines[0]).toBe(`${formatGrams(r.ingredients.flour)} Flour`);
		expect(lines[lines.length - 1]).toBe(stepDescription(findStep(r, 'prep'), MESSAGES.en, r));
	});

	it('is just the method for a step with no weighed ingredients', () => {
		const r = computeSchedule(inputs());
		const ready = findStep(r, 'ready');
		expect(stepDetailText(ready, MESSAGES.en, r)).toBe(stepDescription(ready, MESSAGES.en, r));
	});

	it('appends the beginner explanation only when asked to', () => {
		const r = computeSchedule(inputs());
		const divide = findStep(r, 'divide');
		const plain = stepDetailText(divide, MESSAGES.en, r);
		const withDetail = stepDetailText(divide, MESSAGES.en, r, { includeDetail: true });
		expect(plain).not.toContain(MESSAGES.en.steps.divide_detail);
		expect(withDetail).toBe(`${plain}\n${MESSAGES.en.steps.divide_detail}`);
	});
});

describe('stepDescription — pre-ferment temperature note', () => {
	it('appends the maturation-temperature note only when one is set', () => {
		const plain = computeSchedule(prefermentInputs('biga'));
		const cellar = computeSchedule(prefermentInputs('biga', { preFermentTempC: 17 }));
		const step = findStep(cellar, 'preferment-mix');
		const desc = stepDescription(step, MESSAGES.en, cellar);
		expect(desc).toContain('17 °C');
		expect(desc).not.toContain('{temp}');
		expect(stepDescription(findStep(plain, 'preferment-mix'), MESSAGES.en, plain)).not.toContain(
			'17 °C'
		);
	});
});

describe('yeastIngredientName', () => {
	it.each([
		{ type: 'fresh', key: 'fresh_yeast' },
		{ type: 'instant', key: 'instant_yeast' },
		{ type: 'active-dry', key: 'active_dry_yeast' },
		{ type: 'sourdough', key: 'sourdough_starter' }
	] as const)('$type → ingredients.$key', ({ type, key }) => {
		expect(yeastIngredientName(type, MESSAGES.en)).toBe(MESSAGES.en.ingredients[key]);
	});

	it('names the pre-ferment carrier by the recipe yeast type', () => {
		const r = computeSchedule(prefermentInputs('poolish', { yeastType: 'instant' }));
		const list = stepIngredients(findStep(r, 'preferment-mix'), MESSAGES.en, r);
		expect(list[2].name).toBe(MESSAGES.en.ingredients.instant_yeast);
	});
});

describe('flourIngredientName', () => {
	it('names the preset the baker picked', () => {
		expect(flourIngredientName(265, MESSAGES.en)).toBe(MESSAGES.en.form['flour_caputo-pizzeria']);
		expect(flourIngredientName(180, MESSAGES.de)).toBe(MESSAGES.de.form['flour_supermarket-00']);
	});

	it('falls back to the generic label for a hand-typed strength', () => {
		// No preset sits on W 300, so there is no bag name to print.
		expect(flourIngredientName(300, MESSAGES.en)).toBe(MESSAGES.en.ingredients.flour);
	});

	it('falls back to the generic label when no flour is stated', () => {
		expect(flourIngredientName(null, MESSAGES.it)).toBe(MESSAGES.it.ingredients.flour);
	});
});

describe('stepDetail — beginner explanations', () => {
	it('returns the per-kind explanation paragraph', () => {
		const r = computeSchedule(inputs());
		expect(stepDetail(findStep(r, 'mix'), MESSAGES.en)).toBe(MESSAGES.en.steps.mix_detail);
		expect(stepDetail(findStep(r, 'ready'), MESSAGES.en)).toBe(MESSAGES.en.steps.ready_detail);
	});

	it('uses one shared explanation for both pre-ferment types', () => {
		const r = computeSchedule(
			prefermentInputs('biga', {
				preFerments: [
					{ type: 'biga', flourPercent: 30 },
					{ type: 'poolish', flourPercent: 20 }
				]
			})
		);
		for (const step of r.steps.filter((s) => s.kind === 'preferment-mix')) {
			expect(stepDetail(step, MESSAGES.en)).toBe(MESSAGES.en.steps.preferment_mix_detail);
		}
	});
});

describe('autolyse', () => {
	// Default window is short → room mode, no pre-ferment → autolyse applies.
	const auto = () => computeSchedule(inputs({ autolyse: true }));

	it('prep weighs only flour and water — salt and yeast are held back', () => {
		const r = auto();
		const rows = stepIngredients(findStep(r, 'prep'), MESSAGES.en, r);
		expect(rows.map((row) => row.name)).toEqual([
			MESSAGES.en.ingredients.flour,
			MESSAGES.en.ingredients.water
		]);
	});

	it('mix weighs the held-back salt and yeast', () => {
		const r = auto();
		const rows = stepIngredients(findStep(r, 'mix'), MESSAGES.en, r);
		expect(rows.map((row) => row.name)).toEqual([
			MESSAGES.en.ingredients.salt,
			yeastIngredientName(r.yeastType, MESSAGES.en)
		]);
	});

	it('mix also carries oil and sugar when the recipe calls for them', () => {
		const r = computeSchedule(inputs({ autolyse: true, oilPercent: 2, sugarPercent: 1 }));
		const names = stepIngredients(findStep(r, 'mix'), MESSAGES.en, r).map((row) => row.name);
		expect(names).toContain(MESSAGES.en.ingredients.oil);
		expect(names).toContain(MESSAGES.en.ingredients.sugar);
		// ...and prep does not — everything but flour+water is held back.
		const prepNames = stepIngredients(findStep(r, 'prep'), MESSAGES.en, r).map((row) => row.name);
		expect(prepNames).toEqual([MESSAGES.en.ingredients.flour, MESSAGES.en.ingredients.water]);
	});

	it('the rest step itself puts nothing new on the scale', () => {
		const r = auto();
		expect(stepIngredients(findStep(r, 'autolyse'), MESSAGES.en, r)).toEqual([]);
	});

	it('prep copy describes combining flour and water at the mix-water temperature', () => {
		const r = auto();
		const desc = stepDescription(findStep(r, 'prep'), MESSAGES.en, r);
		expect(desc).toContain(`${r.idealWaterTempC} °C`);
		expect(desc).not.toContain('{water_temp}');
	});

	it('mix copy folds in the held-back salt and yeast, then the knead technique', () => {
		const r = auto();
		const desc = stepDescription(findStep(r, 'mix'), MESSAGES.en, r);
		expect(desc).toContain(MESSAGES.en.steps.mix_desc_autolyse);
		expect(desc).toContain(MESSAGES.en.steps.mix_technique_spiral);
	});

	// Issue #407: a baker asked whether the held-back salt and yeast go in dry or
	// dissolved. The copy said only "add the salt and yeast" — the same words
	// for all four carriers, and "yeast" even for a sourdough starter.
	it('each yeast type is told how it goes onto the rested dough', () => {
		const expected = {
			fresh: 'mix_add_fresh',
			instant: 'mix_add_instant',
			'active-dry': 'mix_add_active_dry',
			sourdough: 'mix_add_sourdough'
		} as const;
		for (const [yeastType, key] of Object.entries(expected)) {
			const r = computeSchedule(inputs({ autolyse: true, yeastType: yeastType as YeastType }));
			for (const locale of LOCALES) {
				const steps = MESSAGES[locale].steps;
				expect(stepDescription(findStep(r, 'mix'), MESSAGES[locale], r)).toBe(
					`${steps[key]} ${steps.mix_desc_autolyse} ${steps.mix_technique_spiral}`
				);
			}
		}
	});

	it('a sourdough mix after the autolyse never tells you to add yeast', () => {
		const r = computeSchedule(inputs({ autolyse: true, yeastType: 'sourdough' }));
		expect(stepDescription(findStep(r, 'mix'), MESSAGES.en, r)).not.toMatch(/yeast/i);
		expect(stepDescription(findStep(r, 'prep'), MESSAGES.en, r)).not.toMatch(/yeast/i);
	});

	// Fresh and active dry yeast go in dissolved, and an autolyse puts every gram
	// of water into the dough half an hour before the yeast arrives — so the only
	// water left to dissolve them in is water the prep step kept back. Instant
	// goes in dry and a starter as it is; neither needs any.
	it('fresh and active dry yeast keep water back at prep, since the autolyse leaves none to dissolve them in', () => {
		for (const yeastType of ['fresh', 'instant', 'active-dry', 'sourdough'] as const) {
			const r = computeSchedule(inputs({ autolyse: true, yeastType }));
			const prep = stepDescription(findStep(r, 'prep'), MESSAGES.en, r);
			if (yeastType === 'fresh' || yeastType === 'active-dry') {
				expect(prep).toContain(MESSAGES.en.steps.prep_reserve_water);
				expect(prep).toContain('30 g');
			} else {
				expect(prep).not.toContain(MESSAGES.en.steps.prep_reserve_water);
			}
		}
	});

	it('titles and detail resolve for the autolyse step', () => {
		const r = auto();
		const step = findStep(r, 'autolyse');
		expect(stepTitle(step, MESSAGES.en)).toBe(MESSAGES.en.steps.autolyse);
		expect(stepDescription(step, MESSAGES.en, r)).toBe(MESSAGES.en.steps.autolyse_desc);
		expect(stepDetail(step, MESSAGES.en)).toBe(MESSAGES.en.steps.autolyse_detail);
	});

	it('the .ics detail text for the rest is its method copy, plus detail on request', () => {
		const r = auto();
		const step = findStep(r, 'autolyse');
		expect(stepDetailText(step, MESSAGES.en, r)).toBe(MESSAGES.en.steps.autolyse_desc);
		expect(stepDetailText(step, MESSAGES.en, r, { includeDetail: true })).toContain(
			MESSAGES.en.steps.autolyse_detail
		);
	});
});

// messages.test.ts pins that every locale carries the same {placeholder} set,
// which catches a translator dropping a token. It cannot catch the other half:
// a code path that returns a template without interpolating it. Several already
// do that on purpose (prep_desc_with_preferment, autolyse_desc), so the rule is
// not "never return a raw template" — it is "whatever reaches the user has no
// braces left in it". Individual tests asserted that for a handful of shapes;
// this is the net across all of them.
describe('rendered copy never leaks a {placeholder}', () => {
	const shapes: Array<{ label: string; overrides: Partial<DoughInputs> }> = [];
	const windows = [
		{ label: 'room', startAt: new Date('2026-05-12T07:00:00Z') },
		{ label: 'cold', startAt: new Date('2026-05-11T07:00:00Z') }
	];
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
			label: 'both',
			preFerments: [
				{ type: 'biga', flourPercent: 30 },
				{ type: 'poolish', flourPercent: 20 }
			] as DoughInputs['preFerments']
		}
	];
	for (const w of windows) {
		for (const pf of prefermentShapes) {
			for (const autolyse of [true, false]) {
				for (const ballProof of ['room', 'cold'] as const) {
					for (const preFermentTempC of [null, 17]) {
						for (const yeastType of ['fresh', 'sourdough'] as const) {
							shapes.push({
								label: `${w.label}/${pf.label}/autolyse:${autolyse}/${ballProof} proof/pt:${preFermentTempC}/${yeastType}`,
								overrides: {
									startAt: w.startAt,
									readyBy: new Date('2026-05-12T19:00:00Z'),
									preFerments: pf.preFerments,
									autolyse,
									ballProof,
									preFermentTempC,
									yeastType
								}
							});
						}
					}
				}
			}
		}
	}

	it('renders every step of every recipe shape in every locale brace-free', () => {
		const leaks: string[] = [];
		for (const shape of shapes) {
			const schedule = computeSchedule(inputs(shape.overrides));
			for (const locale of LOCALES) {
				const msgs = MESSAGES[locale];
				for (const step of schedule.steps) {
					const rendered = [
						stepTitle(step, msgs),
						stepDescription(step, msgs, schedule),
						stepDetail(step, msgs),
						stepDetailText(step, msgs, schedule, { includeDetail: true })
					];
					for (const text of rendered) {
						if (/\{\w+\}/.test(text)) {
							leaks.push(`${locale} · ${shape.label} · ${step.kind}: ${text}`);
						}
					}
				}
			}
		}
		expect([...new Set(leaks)]).toEqual([]);
	});

	it('covers every step kind the schedule can emit', () => {
		// A net that never sees a step kind is not a net for it.
		const seen = new Set(
			shapes.flatMap((shape) => computeSchedule(inputs(shape.overrides)).steps.map((s) => s.kind))
		);
		expect([...seen].sort()).toEqual([
			'autolyse',
			'bulk-cold',
			'bulk-room',
			'divide',
			'final-proof',
			'mix',
			'preferment-mix',
			'prep',
			'proof-cold',
			'ready'
		]);
	});
});

// Issue #407 asked how the salt goes in. Every mix template now says it —
// dissolved in the water, or scattered dry and worked in — where before the
// no-pre-ferment mix only said "combine the weighed ingredients".
describe('every mix step says how the salt goes in', () => {
	const shapes: Array<{ label: string; overrides: Partial<DoughInputs> }> = [
		{ label: 'direct', overrides: { autolyse: false } },
		{ label: 'autolyse', overrides: { autolyse: true } },
		{ label: 'biga', overrides: { preFerments: [{ type: 'biga', flourPercent: 30 }] } },
		{ label: 'poolish', overrides: { preFerments: [{ type: 'poolish', flourPercent: 30 }] } },
		{
			label: 'both',
			overrides: {
				preFerments: [
					{ type: 'biga', flourPercent: 30 },
					{ type: 'poolish', flourPercent: 20 }
				]
			}
		}
	];
	for (const { label, overrides } of shapes) {
		it(label, () => {
			const r = computeSchedule(inputs(overrides));
			expect(stepDescription(findStep(r, 'mix'), MESSAGES.en, r)).toMatch(
				/salt dissolved in it|Dissolve the salt|scatter (in )?the salt/
			);
		});
	}
});
