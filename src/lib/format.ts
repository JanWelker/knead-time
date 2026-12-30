import type { YeastType } from './dough/types';
import { interpolate } from './i18n/interpolate';
import { MESSAGES, type Locale } from './i18n/messages';

export function padZero(n: number): string {
	return String(n).padStart(2, '0');
}

// Intl formatters are expensive to construct and the schedule builds one
// string per step on every keystroke, so each is made once per locale. Four
// hand-rolled caches said that four times.
function perLocale<F>(make: (locale: Locale) => F): (locale: Locale) => F {
	const cache = new Map<Locale, F>();
	return (locale) => {
		let f = cache.get(locale);
		if (!f) {
			f = make(locale);
			cache.set(locale, f);
		}
		return f;
	};
}

const dayFormatter = perLocale(
	(locale) =>
		new Intl.DateTimeFormat(locale, {
			weekday: 'short',
			day: 'numeric',
			month: 'short',
			hour: '2-digit',
			minute: '2-digit'
		})
);

const shortDateFormatter = perLocale(
	(locale) =>
		new Intl.DateTimeFormat(locale, {
			weekday: 'short',
			day: 'numeric',
			month: 'short'
		})
);

const timeFormatter = perLocale(
	(locale) => new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' })
);

const percentFormatter = perLocale(
	(locale) =>
		new Intl.NumberFormat(locale, {
			style: 'percent',
			minimumFractionDigits: 0,
			maximumFractionDigits: 3
		})
);

// Intl punctuates this string for prose, and in a headline the punctuation
// reads as debris: German comes out "Di., 8. Sept., 19:00" — three abbreviation
// dots and two commas arguing with each other. Two rules clean it up in every
// locale without touching the locale's own field order or its abbreviations.
// A comma directly after a weekday that already ends in its own abbreviation
// dot is redundant (de, fr), so it becomes a space; and the separator before
// the clock becomes a middot, so the date and the time read as two things
// rather than as the next item in a list. English keeps its comma, because
// "Tue" carries no dot for the comma to collide with.
export function formatDateTime(date: Date, locale: Locale): string {
	const parts = dayFormatter(locale).formatToParts(date);
	return parts
		.map((part, i) => {
			if (part.type !== 'literal') return part.value;
			// Neither rule can look off the end: every locale here opens with the
			// weekday and closes with the minute or the day period, so a literal
			// always has a part on each side of it.
			if (parts[i + 1].type === 'hour') return ' \u00b7 ';
			return parts[i - 1].value.endsWith('.') ? ' ' : part.value;
		})
		.join('');
}

// Compact weekday + date, no time, no commas. Used for the schedule's day
// bands, where the time has its own column and the comma-separated form
// ("Thu, May 14") reads cluttered next to it.
export function formatShortDate(date: Date, locale: Locale): string {
	return shortDateFormatter(locale).format(date).replace(/,/g, '');
}

export function formatTime(date: Date, locale: Locale): string {
	return timeFormatter(locale).format(date);
}

const isoDateFormatter = perLocale(
	(locale) =>
		new Intl.DateTimeFormat(locale, {
			day: 'numeric',
			month: 'short',
			year: 'numeric'
		})
);

// A plain calendar day, from the YYYY-MM-DD the community table's rows carry.
// Parsed by hand rather than through `new Date(iso)`, which reads a bare date
// as UTC and can therefore show the day before in a western timezone. A row
// with an unparseable date keeps its raw text: the parser that reads
// community.md drops malformed rows, so anything that reaches here is at worst
// a date nobody has to act on.
export function formatIsoDate(iso: string, locale: Locale): string {
	const [y, m, d] = iso.split('-').map(Number);
	if (!y || !m || !d) return iso;
	return formatDate(new Date(y, m - 1, d), locale);
}

// The same calendar day for a moment the app already holds as a Date — the
// timestamp a recipe was saved at. MyRecipes built this formatter itself, so
// the saved-recipe date was the one date on the page not going through here.
export function formatDate(date: Date, locale: Locale): string {
	return isoDateFormatter(locale).format(date);
}

export function formatDuration(minutes: number, locale: Locale): string {
	const m = MESSAGES[locale].schedule;
	// Round before splitting so the minute carry propagates into the hours
	// (119.6 → "2 h", not "1 h 60 min") and the sub-hour path never prints a
	// raw fraction.
	const total = Math.round(minutes);
	if (total < 60) return interpolate(m.duration_minutes, { n: total });
	const h = Math.floor(total / 60);
	const rem = total % 60;
	if (rem === 0) return interpolate(m.duration_hours, { n: h });
	return interpolate(m.duration_hours_minutes, { h, m: rem });
}

// A weight is read next to the percentage beside it, so it has to be
// punctuated the same way: these went out as `toFixed` + ' g', which is
// English whatever the page around it says, and put "1.3 g" against
// "Frischhefe". Grouping stays off on purpose — Intl would start writing
// "1,240 g" in English and "1.240 g" in German for a figure the whole app has
// always shown as 1240, which is a change to every weight on the page rather
// than a fix to the punctuation of some. The unit comes from Intl too, because
// the space before it is not a plain one in French.
//
// Ordinary ingredients, including sourdough starter, gain a decimal below
// 10 g and another below 1 g. All three precisions are cached per locale.
function gramsDigits(value: number): number {
	if (value < 1) return 2;
	if (value < 10) return 1;
	return 0;
}

function byDigits(make: (digits: number) => Intl.NumberFormat): Intl.NumberFormat[] {
	return [0, 1, 2].map(make);
}

const gramsFormatter = perLocale((locale) =>
	byDigits(
		(digits) =>
			new Intl.NumberFormat(locale, {
				style: 'unit',
				unit: 'gram',
				unitDisplay: 'short',
				useGrouping: false,
				minimumFractionDigits: digits,
				maximumFractionDigits: digits
			})
	)
);

const numberFormatter = perLocale((locale) =>
	byDigits(
		(digits) =>
			new Intl.NumberFormat(locale, {
				useGrouping: false,
				minimumFractionDigits: digits,
				maximumFractionDigits: digits
			})
	)
);

export function formatGrams(value: number, locale: Locale = 'en'): string {
	return gramsFormatter(locale)[gramsDigits(value)].format(value);
}

// At 2.5% salt, rounding to tenths can make both 1.946 g and 1.888 g read
// 1.9 g. Show the same precision with the salt adjustment on or off.
export function formatYeastGrams(value: number, type: YeastType, locale: Locale): string {
	if (type !== 'sourdough' && value < 10) return gramsFormatter(locale)[2].format(value);
	return formatGrams(value, locale);
}

// Ball weight is stored at 0.1 g precision (the Round-numbers action shifts it by
// fractional amounts to land flour/water on tidy values). Display it with the
// same precision so the user sees the round actually moved something.
// Shown with its unit, the ball weight still wants the locale's own spacing
// before the g — which in French is not a plain space. It cannot go through
// formatGrams, whose digit rule would round 288.5 to 289 and throw away the
// tenth the Round-numbers action just moved.
export function formatBallWeightGrams(value: number, locale: Locale = 'en'): string {
	const tenth = Math.round(value * 10) / 10;
	return gramsFormatter(locale)[Number.isInteger(tenth) ? 0 : 1].format(tenth);
}

export function formatBallWeight(value: number, locale: Locale = 'en'): string {
	const tenth = Math.round(value * 10) / 10;
	return numberFormatter(locale)[Number.isInteger(tenth) ? 0 : 1].format(tenth);
}

export function formatPercent(value: number, locale: Locale = 'en'): string {
	return percentFormatter(locale).format(value / 100);
}

// Room and fridge temperatures step by half a degree in the form, so 22.5 °C
// has a decimal point to get wrong. Like the weights, these were template
// strings on the plan's chips and the print summary, which is English in every
// language. Intl supplies the space before the unit too: German and French
// put one there, English and Dutch do not.
const temperatureFormatter = perLocale(
	(locale) =>
		new Intl.NumberFormat(locale, {
			style: 'unit',
			unit: 'celsius',
			unitDisplay: 'short',
			useGrouping: false,
			maximumFractionDigits: 1
		})
);

export function formatTemperature(value: number, locale: Locale): string {
	return temperatureFormatter(locale).format(value);
}

// A bare figure with up to one decimal — the fit score's "2.5 h over" deltas
// and the library's pizza counts — where the unit, if any, is in the sentence
// around it rather than attached to the number.
const decimalFormatter = perLocale(
	(locale) => new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 1 })
);

export function formatNumber(value: number, locale: Locale): string {
	return decimalFormatter(locale).format(value);
}

export function toDatePart(date: Date): string {
	return date.getFullYear() + '-' + padZero(date.getMonth() + 1) + '-' + padZero(date.getDate());
}

export function toTimePart(date: Date): string {
	return padZero(date.getHours()) + ':' + padZero(date.getMinutes());
}

export function combineDateTimeInputs(datePart: string, timePart: string): Date | null {
	if (!datePart || !timePart) return null;
	const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datePart);
	if (!dm) return null;
	const tm = /^(\d{1,2}):(\d{2})$/.exec(timePart.trim());
	if (!tm) return null;
	const year = +dm[1];
	const month = +dm[2];
	const day = +dm[3];
	const hour = +tm[1];
	const minute = +tm[2];
	if (month < 1 || month > 12 || day < 1 || day > 31) return null;
	if (hour > 23 || minute > 59) return null;
	const date = new Date(year, month - 1, day, hour, minute, 0, 0);
	// A day inside [1, 31] can still overflow its month (2026-02-31 rolls to
	// March 3). With month and day already range-checked, any roll shifts the
	// month, so a month round-trip is a complete calendar-validity check.
	if (date.getMonth() !== month - 1) return null;
	return date;
}
