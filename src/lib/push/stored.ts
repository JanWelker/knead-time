// Which plan the device's reminders were last set for: the encoded recipe query,
// so the plan can say honestly when the reminders belong to an earlier version
// of it. Nothing about the subscription itself is stored — the browser holds that.

import { decodeInputs } from '../dough/urlState';
import { storageKey } from '../safeStorage';
import { storedPreference } from '../storedPreference';

function isFingerprint(value: unknown): value is string {
	return typeof value === 'string' && value.length > 0;
}

const pref = storedPreference({ key: storageKey('reminders'), isValid: isFingerprint });

export const REMINDERS_STORAGE_KEY = pref.key;
export const loadRemindersFingerprint = pref.load;
export const saveRemindersFingerprint = pref.save;
export const clearRemindersFingerprint = pref.clear;

// A missing sm meant off through v9 and means on from v10. Compare the
// decoded setting in a fixed position; keep every other recipe field intact.
function comparableRecipe(query: string): string {
	const params = new URLSearchParams(query);
	params.delete('v');
	params.delete('sm');
	params.set('sm', decodeInputs(query).saltAdjustment ? '1' : '0');
	return params.toString();
}

export function sameReminderRecipe(stored: string, current: string): boolean {
	return (
		stored === current ||
		(/^v=[789]&/.test(stored) && comparableRecipe(stored) === comparableRecipe(current))
	);
}
