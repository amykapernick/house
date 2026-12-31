import { describe, it, expect } from 'vitest';
import { closingSoon, daysUntil, formatRange } from './cfps';

describe(`formatRange`, () => {
	it(`shows both years only when they differ`, () => {
		expect(formatRange(`2026-11-02`, `2027-01-17`)).toBe(`2 Nov 2026 to 17 Jan 2027`);
		expect(formatRange(`2027-05-31`, `2027-06-04`)).toBe(`31 May to 4 Jun 2027`);
	});

	it(`copes with one date or none`, () => {
		expect(formatRange(`2027-02-27`, null)).toBe(`27 Feb 2027`);
		expect(formatRange(`2027-02-27`, `2027-02-27`)).toBe(`27 Feb 2027`);
		expect(formatRange(null, `2027-01-17`, `Closes`)).toBe(`Closes 17 Jan 2027`);
		expect(formatRange(null, undefined)).toBe(``);
	});
});

describe(`closingSoon`, () => {
	const today = `2026-12-31`;

	it(`counts days until a CfP closes`, () => {
		expect(daysUntil(`2027-01-17`, today)).toBe(17);
		expect(daysUntil(null, today)).toBeNull();
	});

	it(`only says something within four weeks`, () => {
		expect(closingSoon(`2027-01-17`, today)).toBe(`Closes in 17 days`);
		expect(closingSoon(`2027-01-01`, today)).toBe(`Closes tomorrow`);
		expect(closingSoon(`2026-12-31`, today)).toBe(`Closes today`);
		expect(closingSoon(`2027-03-01`, today)).toBeNull();
		expect(closingSoon(null, today)).toBeNull();
	});
});
