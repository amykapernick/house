# House Management App

SvelteKit 5 frontend (Svelte 5 runes, Vite 8) for household management — tasks, calendar, reference pages, and baby tracker.

## Architecture

- **Frontend:** SvelteKit with client-side data fetching after Clerk JS auth
- **API:** Separate repo (`kaperscrewe_api`) — Azure Functions v4 GraphQL API on `localhost:7071`
- **Proxy:** `/api/graphql/+server.ts` proxies client requests to the API (avoids CORS in Codespaces)
- **Auth:** Clerk JS SDK — initialised in `+layout.svelte`, stores in `$lib/auth.ts`. Clerk session JWTs expire after ~60 seconds so all authenticated data is fetched client-side with fresh tokens, not server-side
- **Caching:** `fetchClientData` caches responses in localStorage for 30 minutes via `cacheKey`. Cache is shared across pages

## Features List

`FEATURES.md` (repo root) is a simple index of every section and its status. Each section has a file in `features/` with what's been discussed, planned and tried: read it before working on that section. Update both in the same change that adds, changes or removes a feature, and record decisions and failed attempts. This repo is public, so keep private details (hostnames, IDs, anything personal) out.

## Key Paths

- `src/routes/` — SvelteKit pages
- `src/lib/components/` — Svelte components (layouts, partials, parts)
- `src/lib/utils/fetchClientData.ts` — client-side GraphQL fetch with localStorage caching
- `src/lib/auth.ts` — Clerk auth stores and init
- `src/lib/styles/` — PostCSS styles (mixins, global, config with colour/font variables)
- `src/routes/api/graphql/+server.ts` — proxy to API
- `static/` — fonts, icons, manifest

## Conventions

- **No component libraries, no Tailwind** — all CSS is custom, written in scoped `<style>` blocks using the PostCSS pipeline
- PostCSS plugins: postcss-advanced-variables, postcss-nesting, postcss-mixins, postcss-hexrgba
- Colour variables defined in `src/lib/styles/config/colours.js`, used as CSS custom properties (`var(--purple_bright)`)
- Mixins imported with `@import '@mixins'` in component styles
- **Icon-only buttons** get their name from visually hidden text inside the button (`<span class="sr-only">Remove {item.name}</span>`), with the icon or glyph `aria-hidden="true"` - never `aria-label` or `title`

## Page Data Pattern

```svelte
$effect(() => {
    if ($isAuthenticated) {
        fetchClientData({ cacheKey: 'key', gqlQuery: `...` })
            .then((res) => { data = res.thing ?? []; loading = false; });
    }
});
```

## Calendar

Uses `@svar-ui/svelte-calendar` (free/MIT tier — Month/Week/Day views only) via `CalendarBase`, which also registers two custom SVAR views through the library's `registerCalendarView`/`ViewModel` extension mechanism: Agenda (`agendaView.ts`, `mode: "list"`) and Resources (`resourcesView.ts`, a per-family-member column via a `unit`-type scale). Year (`YearView`) and Timeline (`TimelineView`) aren't SVAR views at all — the free tier's `combined` scale type (needed for a real hour-level Gantt axis) isn't implemented, and Year/Agenda/Resources/Timeline are PRO-only as *built-in* views regardless — so both are fully bespoke Svelte components that a caller swaps in for `CalendarBase` entirely (conditional rendering, own nav/title state), the same pattern for both. `CalendarBase`'s `customViews` prop renders their toolbar buttons via `registerToolbarItem`. Three event sources parsed to a common format: tasks (`parseTasks`), Notion events (`parseEvents`), ICS feeds (`parseEvents`). ICS events fetched separately to avoid blocking. `src/lib/utils/calendar/toSvarEvent.ts` adapts the app's own event shape to SVAR's `CalendarEvent` (`text` not `title`, colour/resource fields carried in its open `[key: string]: any` bag) — only used inside `CalendarBase`, so `parseTasks`/`parseEvents`/the app's own `Event` type stay library-agnostic.

Styling is intentionally minimal/functional (SVAR's own Willow theme, no dark mode, no responsive polish) pending a follow-up pass — see git history around the `@svar-ui/svelte-calendar` migration for what shipped functional-only vs. what's still open.

## CI/CD

`.github/workflows/azure-static-web-apps-black-pebble-05ac82803.yml` runs on push/PR to `prod` (except pushes that only change `.md` files): a fast `unit_tests` job (Vitest, no deploy dependency), lints, files GitHub issues for TODO comments via `ribtoks/tdg-github-action` (excludes `node_modules|dist|build|.svelte-kit`), then runs `npm run build` itself and uploads `build/` with `skip_app_build: true`. The deploy action's own Oryx build isn't used: Clerk's Solana wallet dependencies pull in `react-native`, whose Gradle files make Oryx detect Java, which fails since its November 2026 release. Note: GitHub Actions runs the workflow YAML as it existed at the *triggering* commit, not the latest on the branch — a workflow fix only takes effect for pushes made after it lands.

On PRs (not pushes to `prod`), the `Build And Deploy` step also creates an Azure SWA *preview* environment with its own URL (`steps.builddeploy.outputs.static_web_app_url`). The `accessibility_tests` job runs against that live preview — before merge to `prod` — using Playwright (`@axe-core/playwright` for accessibility, plus functional E2E specs) and `pa11y` (HTML_CodeSniffer engine, reusing the Clerk session cookies from Playwright's auth setup rather than logging in twice). Failures block the PR. Requires these repo secrets (configured 2026-07-09): `CLERK_SECRET_KEY`, `CLERK_TEST_USER_EMAIL`, `CLERK_TEST_USER_PASSWORD` (a dedicated Clerk test user for signing in during CI).

## Testing

- **Unit tests**: `vitest` (`npm run test:unit`), config in `vitest.config.ts` — deliberately standalone, not reusing `vite.config.ts`, because that file does a live fetch to the real API at load time to generate `colours.generated.css`, which would make every unit test run network-dependent. Tests are colocated `*.test.ts` files next to the source they cover (e.g. `src/lib/utils/monthlyAmount.test.ts`).
- **E2E / accessibility**: Playwright, `testDir: './tests'`, three projects distinguished by filename suffix regardless of subfolder — `setup/auth.setup.ts` (signs in via `@clerk/testing`, saves `tests/setup/.auth/state.json`), anything matching `*public.spec.ts`, anything matching `*authenticated.spec.ts` (depends on `setup`, reuses its `storageState`). `tests/a11y/` holds the axe scans (route list in `tests/a11y/routes.ts`, scanned by both `@axe-core/playwright` and the `pa11y` runner) and `tests/e2e/` holds functional flow specs. **Any new page — a new `menuItems`/`authOnlyRoutes` entry or standalone static route — must be added to `tests/a11y/routes.ts`, or it silently gets no a11y coverage.** Dynamic detail routes (e.g. `/recipes/[slug]`, `/content/[slug]`) can't go in that list since they need a real item to load rather than a fixed path; those get dedicated click-through tests instead (navigate to the index page, click the first item) in `axe-public.spec.ts`/`axe-authenticated.spec.ts` — and are only covered by axe, not pa11y, since the pa11y runner just visits static URLs.
- **E2E mutation safety**: this is a single-tenant personal app — one production API + PocketBase instance, no staging environment. Any E2E test that mutates data must create it with a distinctive marker (`[e2e-test]` prefix) and delete it in cleanup, never leave residue in real household data. Only `mealPlans`' `createMealPlanEntry`/`deleteMealPlanEntry` has a clean, isolated create+delete pair the UI directly supports — see `tests/e2e/meal-plan-authenticated.spec.ts`, which also has an `afterEach` safety net that deletes directly via GraphQL in case a mid-test assertion fails before the UI's own delete step runs. Everything else (budget, shopping list, tasks, schedule, small human) only gets read-only smoke coverage in `tests/e2e/smoke-*.spec.ts` — before adding a new mutating E2E test, check whether a clean delete/undo mutation actually exists first.

## GraphQL Type Generation

`codegen.ts` (`graphql-codegen`, run via `npm run generate`) reads schema from the sibling `../household_api/src/graphql/**/*.graphql` and writes `src/lib/types/generated.ts`, which is committed to git.

- **Local dev:** `predev` npm script runs `generate` automatically before every `npm run dev`, using the sibling checkout.
- **CI:** `household_api`'s deploy workflow dispatches a `schema-updated` `repository_dispatch` event to this repo whenever its `.graphql` files change on `prod`. `.github/workflows/schema-updated.yml` receives it, writes the schema into `../household_api/src/graphql/...`, runs `npm run generate`, and pushes the regenerated `generated.ts` straight to `prod`, then starts the build-and-deploy workflow with `gh workflow run` (GitHub doesn't start workflows for pushes made with the default workflow token). No secret lives in this (public) repo for this; the dispatch token is held by `household_api`.

## Auslan Sign Gifs

`src/lib/components/parts/smallHuman/Auslan.svelte` prefers a locally-hosted `static/signs/{signId}.gif` over the live Signbank video (`reference.video`) when opening a sign's modal, falling back to the video via an `<img onerror>` check if no gif exists yet for that sign — no manifest or build step needed on this side.

- **Manual/backfill:** `household_api`'s `npm run generate:sign-gifs` script pulls signs straight from PocketBase and writes gifs into this repo's `static/signs/` via the sibling checkout (skips signs that already have one).
- **Automatic:** `household_api`'s scheduled small-human tracker function dispatches an `auslan-signs-updated` `repository_dispatch` event (with `{id, video}` for every sign) after each update. `.github/workflows/auslan-signs-updated.yml` receives it, runs `scripts/generateSignGifsFromPayload.mjs` (ffmpeg, skips signs with an existing gif) and pushes any new gifs straight to `prod`, then starts the build-and-deploy workflow the same way as the schema one. No secret lives in this (public) repo for this; the dispatch token is held by `household_api`.

## Colours

`/design/colours` is an authenticated, editable view over the PocketBase `colours` collection — the source data `vite.config.ts` fetches at build time to generate `src/lib/styles/global/colours.generated.css` (every `--{name}` CSS custom property the app uses). Editing follows the same edit-mode pattern as `/budget` (working-copy clone, diffed batched save via `createColour`/`updateColour`/`deleteColour`), with two things specific to colours:

- **Live preview while editing:** since the real CSS is only baked at build time, the page reuses `buildColoursCss` client-side against the in-progress working copy on every change, injecting the result into a `<style id="live-colours-preview">` element so edits are visible immediately without waiting for a rebuild.
- **Rebuild on save:** saving writes straight to PocketBase, which has no effect on the live site by itself. Each mutation resolver in `household_api` fires a `colours-updated` `repository_dispatch` (same mechanism as the schema/Auslan flows below). `.github/workflows/colours-updated.yml` receives it, waits a minute so a batch of saves becomes one build, and starts the build-and-deploy workflow with `gh workflow run` — there's no file to regenerate/commit here, since `colours.generated.css` is gitignored and always fetched fresh from the API at build time.

## Windows Widget

`static/manifest.json`'s `widgets` array defines a "Household Schedule" widget for the Windows 11 Widgets Board, rendered via `static/widgets/schedule-template.json` (an Adaptive Card template with `${block}`/`${timeLeft}` bindings). `src/service-worker.ts` handles `widgetinstall`/`widgetuninstall`/`periodicsync` (registering/refreshing on the manifest's `update` interval) and pushes content via `self.widgets.updateByTag`, per Microsoft's PWA-widgets model — see [Display a PWA widget in the Windows Widgets Board](https://learn.microsoft.com/en-us/microsoft-edge/progressive-web-apps/how-to/widgets).

The widget's data comes from `household_api`'s `/widget-schedule` function (not this repo, and not a GraphQL resolver — see that repo's CLAUDE.md), because two constraints rule out doing it here: this repo has no production server runtime (`adapter-static`), and the fetch happens from a background service worker with no signed-in Clerk session to mint a JWT from. Two things worth knowing if you touch this:

- **Auth:** the service worker attaches `Authorization: Bearer base64(VITE_WIDGET_ACCESS_TOKEN)` when fetching the widget's `data` URL itself (Microsoft's reference implementation just does a plain `fetch()`, but that fetch call is ours to write) — deliberately not passed as a URL query param, to keep it out of `manifest.json` and server access logs. `VITE_WIDGET_ACCESS_TOKEN` is a low-value/rotatable token, not a strong secret — it ships in the built JS like any other `VITE_` var, matching what `household_api` checks directly in `widget-schedule.ts` (not via the shared Clerk/`isAuthenticated` chokepoint).
- **API URL:** `static/manifest.json`'s widget `data` field holds a literal `__API_URL__` placeholder rather than a real URL, since this repo is public and Amy didn't want the API's base URL hardcoded in git even though it isn't secret. `scripts/injectManifestApiUrl.mjs` substitutes it in `build/manifest.json` via a `postbuild` npm script, reading the same `API_URL` env var the workflow's Build step receives.

## Gifts

`/gifts` is household-only gift planning (occasions, private ideas, purchases, past gifts) on top of the family wishlist. All of it comes from `household_api`'s `gifts` GraphQL domain - see that repo's CLAUDE.md. The API does the joining, filtering and totals, and strips anything about gifts for the signed-in person, so this side only queries and renders: `src/lib/utils/gifts.ts` has the three queries (`fetchGiftsOverview`, `fetchGiftPerson`, `fetchGiftHistory`, cached under the `gifts` prefix) and `giftMutation`, which drops every `gifts*` cache entry (`clearCachePrefix`) on success. Don't add client-side filtering or maths here; add a field or argument to the API instead. Household members are linked to wishlist people by name in the API; `partials/gifts/Household` only appears if the signed-in user isn't linked (no unique name match), to link them by hand. Ideas and purchases have at most one `tag` (one of the kids' seven-gift theme or Santa, labels in `GIFT_TAGS`, picked with `partials/gifts/GiftTag`); `OccasionCard` groups a kid's gifts under a heading per theme from the API's `sections` rather than grouping tags itself. `partials/gifts/BulkIdeaModal` adds several ideas at once (`addGiftIdeas`, parsed by the API in the family wishlist's bulk add format, with a `#tag` per line rather than a picker).

## Not Yet Migrated

- SVG icon components for house map

Recipes, meal planning, and shopping list are backed by Mealie (via `household_api`'s `/mealie` proxy) — that migration is complete, not pending.
