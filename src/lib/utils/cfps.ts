import { format, parseISO } from 'date-fns';
import type { Cfp } from '$types/generated';
import { DATE_FORMATS } from '$utils/dateFormats';
import { getToken } from '$lib/auth';
import fetchClientData, { clearCache, getGraphqlUrl } from '$utils/fetchClientData';

// Calls for proposals on the speaking digest page - see household_api's cfps domain, which reads
// them from the latest speaking digest. Marking one interesting adds it to the Notion events
// database; nothing else is saved.

/** The content topic whose digest page lists CfPs. Matches the weekly reading routine's prompt. */
export const CFP_TOPIC_SLUG = `speaking`;

const CACHE_KEY = `cfps`;

const FIELDS = `id name cfpUrl location cfpOpens cfpCloses eventStarts eventEnds travel confirmed inEvents`;

export function fetchCfps(options: { onStale?: (cfps: Cfp[]) => void } = {}): Promise<Cfp[]> {
	return fetchClientData({
		cacheKey: CACHE_KEY,
		gqlQuery: `query { cfps { ${FIELDS} } }`,
		onStale: options.onStale ? (data) => options.onStale?.(data?.cfps ?? []) : undefined,
	}).then((data) => data?.cfps ?? []);
}

/** Adds a CfP to the Notion events database, and returns it as it is now, or a message saying what went wrong. */
export async function addCfpToEvents(cfpUrl: string): Promise<{ cfp: Cfp | null; message: string | null }> {
	const token = await getToken();

	try {
		const json = await fetch(getGraphqlUrl(), {
			method: `POST`,
			headers: {
				'Content-Type': `application/json`,
				...(token ? { Authorization: `Bearer ${token}` } : {}),
			},
			body: JSON.stringify({
				query: `mutation($cfpUrl: String!) { addCfpToEvents(cfpUrl: $cfpUrl) { success message cfp { ${FIELDS} } } }`,
				variables: { cfpUrl },
			}),
		}).then((r) => r.json());

		const result = json?.data?.addCfpToEvents;
		if (json?.errors || !result?.success) {
			console.error(`[cfps] addCfpToEvents failed:`, json?.errors ?? result);
			return { cfp: null, message: result?.message ? `Couldn't save: ${result.message}` : `Couldn't save. Try again.` };
		}

		clearCache(CACHE_KEY);
		// A new Notion event shows on the calendar and in search.
		clearCache(`search-events`);
		return { cfp: result.cfp, message: null };
	}
	catch (err) {
		console.error(`[cfps] addCfpToEvents failed:`, err);
		return { cfp: null, message: `Couldn't reach the server. Try again.` };
	}
}

const day = (value: string, withYear: boolean) => format(parseISO(value), withYear ? DATE_FORMATS.full : DATE_FORMATS.short);

/** "2 Nov 2026 to 17 Jan 2027", "31 May to 4 Jun 2027", "Closes 17 Jan 2027" and so on. Empty if neither is known. */
export function formatRange(start: string | null | undefined, end: string | null | undefined, onlyEnd = `Until`): string {
	if (start && end && start !== end) {
		return `${day(start, start.slice(0, 4) !== end.slice(0, 4))} to ${day(end, true)}`;
	}
	if (start) return day(start, true);
	if (end) return `${onlyEnd} ${day(end, true)}`;
	return ``;
}

/** Whole days from today (YYYY-MM-DD) until a CfP closes, or null without a close date. */
export function daysUntil(closes: string | null | undefined, today: string): number | null {
	if (!closes) return null;
	return Math.round((parseISO(closes).getTime() - parseISO(today).getTime()) / 86_400_000);
}

/** Wording for how soon a CfP closes, or null when it's more than four weeks away. */
export function closingSoon(closes: string | null | undefined, today: string): string | null {
	const days = daysUntil(closes, today);
	if (days === null || days > 28) return null;
	if (days <= 0) return `Closes today`;
	if (days === 1) return `Closes tomorrow`;
	return `Closes in ${days} days`;
}
