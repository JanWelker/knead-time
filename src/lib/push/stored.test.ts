import { describe, expect, it } from 'vitest';
import { makeStorage, makeThrowingStorage } from '../storageFixtures';
import {
	clearRemindersFingerprint,
	loadRemindersFingerprint,
	REMINDERS_STORAGE_KEY,
	sameReminderRecipe,
	saveRemindersFingerprint
} from './stored';

describe('the reminders fingerprint', () => {
	it('lives in its own slot', () => {
		expect(REMINDERS_STORAGE_KEY).toBe('kneadtime:reminders');
	});

	it('round-trips the encoded recipe query', () => {
		const storage = makeStorage();
		saveRemindersFingerprint(storage, 'v=7&n=6');
		expect(loadRemindersFingerprint(storage)).toBe('v=7&n=6');
		clearRemindersFingerprint(storage);
		expect(loadRemindersFingerprint(storage)).toBeNull();
	});

	it('reads an empty or missing slot as no reminders', () => {
		expect(loadRemindersFingerprint(makeStorage())).toBeNull();
		expect(loadRemindersFingerprint(makeStorage({ [REMINDERS_STORAGE_KEY]: '' }))).toBeNull();
		expect(loadRemindersFingerprint(null)).toBeNull();
	});

	it.each([7, 8, 9])('keeps v%i reminders current until the recipe itself changes', (version) => {
		// A literal comparison makes a schema upgrade look like a recipe edit.
		const original = `v=${version}&n=6&s=2&y=f`;
		const shared = 'v=10&n=6&s=2&sm=0&y=f';
		expect(sameReminderRecipe(original, shared)).toBe(true);
		expect(sameReminderRecipe(shared, shared)).toBe(true);
		expect(sameReminderRecipe(original, `${shared}&nf=1`)).toBe(false);
		expect(sameReminderRecipe(original, 'v=10&n=6&s=3&sm=0&y=f')).toBe(false);
		expect(sameReminderRecipe(original, 'v=10&n=6&s=2&sm=1&y=f')).toBe(false);
		expect(sameReminderRecipe(original, 'v=10&n=6&s=2&y=f')).toBe(false);
	});

	it('keeps an adjusted v9 reminder current until the baker turns salt adjustment off', () => {
		const original = 'v=9&n=6&s=2&sm=1&y=f';
		const shared = 'v=10&n=6&s=2&sm=1&y=f';
		expect(sameReminderRecipe(original, shared)).toBe(true);
		expect(sameReminderRecipe(original, 'v=10&n=6&s=2&sm=0&y=f')).toBe(false);
		expect(sameReminderRecipe(shared, 'v=10&n=6&s=2&sm=0&y=f')).toBe(false);
	});

	it('survives a blocked storage', () => {
		expect(loadRemindersFingerprint(makeThrowingStorage())).toBeNull();
		expect(() => saveRemindersFingerprint(makeThrowingStorage(), 'x')).not.toThrow();
		expect(() => clearRemindersFingerprint(makeThrowingStorage())).not.toThrow();
	});
});
