import { differenceInCalendarDays, format, parseISO } from 'date-fns';
import type { Garden, GardenGroup, GardenLog, GardenMoisture, GardenMutationResult, GardenPot } from '$types/generated';
import { DATE_FORMATS } from '$utils/dateFormats';
import { getToken } from '$lib/auth';
import fetchClientData, { clearCache, getGraphqlUrl } from '$utils/fetchClientData';

// The garden - see household_api's garden domain, which does the joining and works out what
// needs watering and feeding. This holds the query, the mutation call and the wording.

const CACHE_KEY = `garden`;

type Option = { value: string; label: string };

export const PLANT_KINDS: Option[] = [
	{ value: `native`, label: `Native` },
	{ value: `vegetable`, label: `Vegetable` },
	{ value: `herb`, label: `Herb` },
	{ value: `fruit`, label: `Fruit` },
	{ value: `flower`, label: `Flower` },
	{ value: `other`, label: `Other` },
];

export const WATER_NEEDS: Option[] = [
	{ value: ``, label: `Not sure` },
	{ value: `low`, label: `Low` },
	{ value: `medium`, label: `Medium` },
	{ value: `high`, label: `High` },
];

// In Perth terms: full sun here means coping with a summer afternoon.
export const SUN_LEVELS: Option[] = [
	{ value: ``, label: `Not sure` },
	{ value: `full`, label: `Full sun` },
	{ value: `part`, label: `Part shade` },
	{ value: `shade`, label: `Shade` },
];

export const SUN_HINT = `In Perth terms. Full sun means it copes with a summer afternoon in the sun. Part shade means morning sun, or shade in the afternoon.`;

export const SUMMER_SUN_LEVELS: Option[] = [
	{ value: ``, label: `Same as the rest of the year` },
	...SUN_LEVELS.slice(2),
];

export const PLANTING_STATUSES: Option[] = [
	{ value: `growing`, label: `Growing` },
	{ value: `struggling`, label: `Struggling` },
	{ value: `dead`, label: `Dead` },
];

export const POT_TYPES: Option[] = [
	{ value: `pot`, label: `Pot` },
	{ value: `raised_bed`, label: `Raised bed` },
	{ value: `garden_bed`, label: `Garden bed` },
];

export const LOG_TYPES: Option[] = [
	{ value: `moisture`, label: `Moisture` },
	{ value: `water`, label: `Watered` },
	{ value: `feed`, label: `Fed` },
];

export const MOISTURE_LEVELS: Option[] = [
	{ value: `dry`, label: `Dry` },
	{ value: `moist`, label: `Moist` },
	{ value: `wet`, label: `Wet` },
];

export const labelFor = (options: Option[], value: string | null | undefined) => options.find((option) => option.value === value)?.label ?? value ?? ``;

const QUERY = `
	query {
		garden {
			homeAssistantAvailable schedule rain
			tasks { id kind title detail potIds }
			zones { id name watering lastWatered lastMinutes pots }
			groups { id name notes pots }
			pots {
				id name type location size sun zone zoneName group groupName dryAt wetAt notes lastWatered needsWater warnings
				plants { id name status notes advice }
				moisture { at level reading wateredSince }
				feed { weeks with last due status }
			}
			plants {
				id name botanicalName kind water sun summerSun lowPhosphorus feedWeeks feedWith plantMonths plantNow goodWith avoidWith notes pots
				image { url credit page }
				sources { title url }
			}
			log { id type at potId name minutes level reading source notes }
		}
	}
`;

export function fetchGarden(options: { onStale?: (data: Garden | null) => void; skipCache?: boolean } = {}): Promise<Garden | null> {
	return fetchClientData({
		cacheKey: CACHE_KEY,
		gqlQuery: QUERY,
		skipCache: options.skipCache,
		onStale: options.onStale ? (data) => options.onStale?.(data?.garden ?? null) : undefined,
	}).then((data) => data?.garden ?? null);
}

/** Runs one garden mutation, with everything typed sent as variables. */
export async function gardenMutation(name: string, signature: string, args: string, variables: Record<string, unknown>): Promise<GardenMutationResult> {
	const token = await getToken();

	try {
		const json = await fetch(getGraphqlUrl(), {
			method: `POST`,
			headers: {
				'Content-Type': `application/json`,
				...(token ? { Authorization: `Bearer ${token}` } : {}),
			},
			body: JSON.stringify({
				query: `mutation(${signature}) { ${name}(${args}) { success id message } }`,
				variables,
			}),
		}).then((r) => r.json());

		const result = json?.data?.[name] as GardenMutationResult | undefined;
		if (json?.errors || !result) {
			console.error(`[garden] ${name} failed:`, json?.errors ?? json);
			return { success: false, id: null, message: `Couldn't save. Try again.` };
		}
		if (result.success) clearCache(CACHE_KEY);
		return result;
	}
	catch (err) {
		console.error(`[garden] ${name} failed:`, err);
		return { success: false, id: null, message: `Couldn't reach the server. Try again.` };
	}
}

/** "Basil, , tomato" -> ["Basil", "tomato"] */
export const splitList = (value: string): string[] => value.split(`,`).map((entry) => entry.trim()).filter(Boolean);

/** A number input binds a number, null or an empty string. */
export const toNumber = (value: string | number | null | undefined): number | null => {
	if (value === null || value === undefined || String(value).trim() === ``) return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
};

/** "Today, 6:30am", "Yesterday, 6:30am", "Tuesday, 6:30am", then "24 Dec, 6:30am". */
export function describeWhen(iso: string, now: Date = new Date()): string {
	const date = parseISO(iso);
	const days = differenceInCalendarDays(now, date);
	const day = days === 0 ? `Today` : days === 1 ? `Yesterday` : days > 1 && days < 7 ? format(date, DATE_FORMATS.dayName) : format(date, DATE_FORMATS.short);
	return `${day}, ${format(date, `h:mmaaa`)}`;
}

/** "Dry (2)", "Moist", or just the number when the pot has no levels to compare it with. */
export function describeMoisture(moisture: Pick<GardenMoisture | GardenLog, `level` | `reading`>): string {
	const level = labelFor(MOISTURE_LEVELS, moisture.level);
	if (!level) return `Reading ${moisture.reading}`;
	return moisture.reading === null ? level : `${level} (${moisture.reading})`;
}

export function describeLog(log: GardenLog): string {
	if (log.type === `moisture`) return describeMoisture(log);
	if (log.type === `feed`) return `Fed`;
	return log.minutes ? `Watered for ${log.minutes} min` : `Watered`;
}

/** "Feed due", "Feed due in 5 days", or null when there's nothing coming up. */
export function describeFeed(feed: GardenPot[`feed`], now: Date = new Date()): string | null {
	if (!feed) return null;
	if (feed.status === `never`) return `No feed logged yet`;
	if (feed.status === `due` || !feed.due) return `Feed due`;
	const days = Math.max(1, differenceInCalendarDays(parseISO(feed.due), now));
	return feed.status === `soon` ? `Feed due in ${days} day${days === 1 ? `` : `s`}` : null;
}

/** Pots needing something, so they sort first. */
export const needsAttention = (pot: GardenPot): boolean => pot.needsWater || pot.feed?.status === `due`;

/** What a task's "Log it" button records, if it has one. */
export const taskLogType = (kind: string): string | null => ({ water: `water`, feed: `feed`, log: `feed` })[kind] ?? null;

/** Pots under each group in the order groups come, then the rest under no heading. */
export function groupPots<T extends Pick<GardenPot, `group`>>(pots: T[], groups: GardenGroup[]): { group: GardenGroup | null; pots: T[] }[] {
	const sections = groups.map((group) => ({ group, pots: pots.filter((pot) => pot.group === group.id) }));
	const ungrouped = pots.filter((pot) => !pot.group || !groups.some((group) => group.id === pot.group));
	return [...sections, ...(ungrouped.length ? [{ group: null, pots: ungrouped }] : [])];
}
