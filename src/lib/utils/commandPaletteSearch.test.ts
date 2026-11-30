import { describe, expect, it } from 'vitest';
import { getPaletteLinkQuery, parseDeepSearch, stripPaletteLink } from './commandPaletteSearch';

describe(`parseDeepSearch`, () => {
	it(`returns null for plain queries`, () => {
		expect(parseDeepSearch(`milk`)).toBeNull();
		expect(parseDeepSearch(``)).toBeNull();
	});

	it(`does not treat quick-add commands as deep search`, () => {
		expect(parseDeepSearch(`/task Buy milk`)).toBeNull();
		expect(parseDeepSearch(`/shop Milk`)).toBeNull();
	});

	it(`searches every section when there's no scope token`, () => {
		expect(parseDeepSearch(`/s milk`)).toEqual({ scope: null, term: `milk` });
	});

	it(`scopes to a section via /token, lower-cases the term`, () => {
		expect(parseDeepSearch(`/s /task Milk`)).toEqual({ scope: `Tasks`, term: `milk` });
		expect(parseDeepSearch(`/s /ref plumber`)).toEqual({ scope: `References`, term: `plumber` });
		expect(parseDeepSearch(`/s /human teeth`)).toEqual({ scope: `Small Human`, term: `teeth` });
	});

	it(`is case-insensitive on both /s and the scope token`, () => {
		expect(parseDeepSearch(`/S /TASK milk`)).toEqual({ scope: `Tasks`, term: `milk` });
	});

	it(`treats an unrecognised token as literal search text, not a scope`, () => {
		expect(parseDeepSearch(`/s /nope milk`)).toEqual({ scope: null, term: `/nope milk` });
	});

	it(`returns an empty term when /s or /s /token is typed with nothing after`, () => {
		expect(parseDeepSearch(`/s`)).toEqual({ scope: null, term: `` });
		expect(parseDeepSearch(`/s /task`)).toEqual({ scope: `Tasks`, term: `` });
	});

	it(`trims surrounding whitespace`, () => {
		expect(parseDeepSearch(`  /s   /budget   nappies  `)).toEqual({ scope: `Budget`, term: `nappies` });
	});
});

describe(`palette links`, () => {
	const base = `https://example.com`;

	it(`ignores URLs that don't ask for the palette`, () => {
		expect(getPaletteLinkQuery(new URL(`${base}/search?q=milk`))).toBeNull();
	});

	it(`opens empty without a query`, () => {
		expect(getPaletteLinkQuery(new URL(`${base}/?palette=1`))).toBe(``);
	});

	it(`decodes the prefilled query`, () => {
		expect(getPaletteLinkQuery(new URL(`${base}/?palette=1&q=%2Ftask%20Mum%20%26%20Dad%20%7C%20tomorrow`))).toBe(`/task Mum & Dad | tomorrow`);
	});

	it(`strips only its own params`, () => {
		expect(stripPaletteLink(new URL(`${base}/?palette=1&q=milk`))).toBe(`/`);
		expect(stripPaletteLink(new URL(`${base}/tasks?palette=1&q=milk&view=all#today`))).toBe(`/tasks?view=all#today`);
	});
});
