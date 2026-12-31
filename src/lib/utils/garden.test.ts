import { describe, it, expect, vi } from 'vitest';
import type { GardenLog } from '$types/generated';

vi.mock(`$lib/auth`, () => ({ getToken: async () => null }));

const { describeFeed, describeLog, describeMoisture, describeWhen, groupPots, splitList, taskLogType, toNumber } = await import(`./garden`);

const now = new Date(`2026-12-30T12:00:00Z`);
const log = (extra: Partial<GardenLog>): GardenLog => ({ id: `1`, type: `water`, at: ``, potId: null, name: `Zone 1`, minutes: null, level: null, reading: null, source: `manual`, notes: null, ...extra });

describe(`garden wording`, () => {
	it(`describes when`, () => {
		expect(describeWhen(`2026-12-30T06:30:00Z`, now)).toBe(`Today, 6:30am`);
		expect(describeWhen(`2026-12-29T18:05:00Z`, now)).toBe(`Yesterday, 6:05pm`);
		expect(describeWhen(`2026-12-26T06:30:00Z`, now)).toBe(`Saturday, 6:30am`);
		expect(describeWhen(`2026-12-20T06:30:00Z`, now)).toBe(`20 Dec, 6:30am`);
	});

	it(`describes readings and logs, including a reading of 0`, () => {
		expect(describeMoisture({ level: `dry`, reading: 0 })).toBe(`Dry (0)`);
		expect(describeMoisture({ level: `moist`, reading: null })).toBe(`Moist`);
		expect(describeMoisture({ level: null, reading: 4 })).toBe(`Reading 4`);
		expect(describeLog(log({ minutes: 3.5 }))).toBe(`Watered for 3.5 min`);
		expect(describeLog(log({ type: `feed` }))).toBe(`Fed`);
	});

	it(`only mentions feeds that need it`, () => {
		const feed = { weeks: 2, with: null, last: `2026-12-20T00:00:00Z`, due: `2027-01-03T00:00:00Z`, status: `soon` };
		expect(describeFeed(feed, now)).toBe(`Feed due in 4 days`);
		expect(describeFeed({ ...feed, status: `ok` }, now)).toBeNull();
		expect(describeFeed({ ...feed, status: `due` }, now)).toBe(`Feed due`);
		expect(describeFeed({ ...feed, last: null, due: null, status: `never` }, now)).toBe(`No feed logged yet`);
		expect(describeFeed(null, now)).toBeNull();
	});
});

describe(`garden form values`, () => {
	it(`splits lists and reads numbers`, () => {
		expect(splitList(` Basil, , tomato `)).toEqual([`Basil`, `tomato`]);
		expect(toNumber(``)).toBeNull();
		expect(toNumber(null)).toBeNull();
		expect(toNumber(0)).toBe(0);
		expect(toNumber(`2.5`)).toBe(2.5);
	});
});

describe(`garden groups and tasks`, () => {
	it(`puts pots under their group, then the rest, leaving out empty groups' pots but not the group`, () => {
		const groups = [{ id: `veg`, name: `Veg planters`, notes: null, pots: [`a`] }, { id: `empty`, name: `Empty`, notes: null, pots: [] }];
		const pots = [{ id: `a`, group: `veg` }, { id: `b`, group: null }, { id: `c`, group: `gone` }];
		expect(groupPots(pots, groups)).toEqual([
			{ group: groups[0], pots: [pots[0]] },
			{ group: groups[1], pots: [] },
			{ group: null, pots: [pots[1], pots[2]] },
		]);
	});

	it(`only offers logging for tasks it can log`, () => {
		expect([`water`, `feed`, `log`, `move`, `replant`].map(taskLogType)).toEqual([`water`, `feed`, `feed`, null, null]);
	});
});
