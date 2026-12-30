# Features

What the house app does now, what's in progress, and what's planned. The data behind it comes from `household_api`, which has its own `FEATURES.md` for GraphQL domains and endpoints. How things are built is in `CLAUDE.md`.

Keep this up to date: add, change or move an entry in the same change that adds, changes or removes the feature.

_Last reviewed: 30 December 2026_

- [Built](#built)
- [In progress](#in-progress)
- [Planned](#planned)
- [Ideas and backlog](#ideas-and-backlog)
- [Small fixes noted in the code](#small-fixes-noted-in-the-code)
- [Clean-up](#clean-up)

## Built

Every section needs a sign-in except Recipes and the dev pages. Home opens without one, but only shows a prompt to sign in.

### Day to day

| Section | Route | What it does | Data from |
| --- | --- | --- | --- |
| Home | `/` | The signed-in person's day: events, schedule and tasks, upcoming tasks, meals, and habits and allergens due soon (completable there) | Todoist, Notion, calendars, Mealie, PocketBase |
| Dashboard | `/dashboard` | Wall display (kiosk): weather, sun and moon, UV, bin days, Noongar season | Home Assistant |
| To Do | `/tasks` | Tasks as a list, kanban board or calendar, with due and family filters. Remembers your view. Create, complete and change status, plus due reminders | Todoist, Notion, GitHub issues |
| Habits | `/habits` | Habit tracker with streaks. Complete, backdate and add habits, filter by person | Todoist, PocketBase |
| Chores | `/chores` | Today's chores grouped by routine, with total time for each | Todoist |
| Calendar | `/calendar` | Month, week, day, agenda, resources (a column per person), year and timeline views of events and tasks, with a family filter | Notion, ICS feeds, Home Assistant, tasks |
| Schedule | `/schedule` | Each person's daily routine blocks. Edit the default routine, or override it for a date range | PocketBase |

### Food

| Section | Route | What it does | Data from |
| --- | --- | --- | --- |
| Recipes | `/recipes` | Search, filter, sort, tags, import from a URL, add to the meal plan. Recipe pages scale quantities and convert units | Mealie |
| Meal plan | `/meal-plan` | Week view with add, edit and delete. Planning mode drags recipes (including in-season ones) onto several weeks. Adds a week to the shopping list and creates meat reminders | Mealie, Todoist |
| Shopping list | `/shopping-list` | Items grouped by store, quick add, and freezer stock with serves, linked recipes and an "upcoming" flag | Mealie, Todoist, Notion |
| Shopping cart | `/shopping-list/cart` | Running total while you shop, ticking off matching list items. Stored on the device | Device only |

### Money and gifts

| Section | Route | What it does | Data from |
| --- | --- | --- | --- |
| Budget | `/budget` | **Budget:** income, expenses, buckets and charts, with an edit mode. **Tracking:** planned against actual spend, with a weekly check-in. **Scratch Pad:** what-if scenarios in the same view, stored on the device | PocketBase |
| Budget import | `/budget/import` | Sorts a bank CSV into budget items by week, with saved rules, then saves the week's totals. See [In progress](#in-progress) for testing | PocketBase |
| Gifts | `/gifts` | Occasions, private ideas (single or bulk), wishlist claims, purchases, sizes and past gifts, with theme tags. Hides anything meant for the signed-in person | Family wishlist, PocketBase |

### Garden

| Section | Route | What it does | Data from |
| --- | --- | --- | --- |
| Garden | `/garden` | Pots and beds with what's planted, last watering, moisture readings and feeds due, with warnings for low-phosphorus plants, clashing neighbours and mismatched water needs. A plant guide, and a history of tap runs and anything logged by hand | PocketBase, Home Assistant |

### Family

| Section | Route | What it does | Data from |
| --- | --- | --- | --- |
| Small Human | `/small-human` | Allergens, alerts and overview, then tabs for growth, teeth, swimming, milestones, Auslan, feeding, sleep, clothing, vaccinations, parenting approach, activities and sources. Statuses and clothing sizes are editable | PocketBase, Todoist, Notion, Home Assistant |
| Health | `/health` | Health Connect charts per metric over 7, 30 or 90 days, comparing family members | Home Assistant |
| Profile | `/profile` | Account settings, name, colour, and Notion and Todoist IDs | Clerk, PocketBase |

### Reference and reading

| Section | Route | What it does | Data from |
| --- | --- | --- | --- |
| Reference | `/reference` | Resources (add and edit), suppliers and assets, with archived ones tucked away | Memos, Notion |
| House map | `/reference/house` | Floor plan with areas and items showing Home Assistant state. Edit mode to add, drag, resize and link them. Shows state only, no controls | PocketBase, Home Assistant |
| Books | `/reference/books` | Library with authors and series pages. Add a book | Notion (synced from Calibre and Audiobookshelf) |
| Content | `/content` | Courses and weekly digests with read progress, and an archive of past digests. `/content/save` is the PWA share target for saving articles | Notion |

### Across the app

- **Command palette:** jump to pages, recipes and content. `/task` and `/shop` add items, and `/s` searches everything or one section. Other apps can open it prefilled with `?palette=1&q=`.
- **Search page:** `/search` shows full results for every section.
- **Focus timer:** a personal timer in the floating actions.
- **Installable PWA:** the app shell works offline using cached data. Tasks completed offline sync later.
- **Notifications:** due task reminders in the app, and web push.
- **Windows widget:** shows the current schedule block on the Widgets Board.
- **Appearance:** dark and light themes, and a collapsible sidebar.
- **Colours:** `/design/colours` edits the app's palette with a live preview.
- **Dev pages:** `/dev/components`, `/dev/typography` and `/dev/graphql`.

## In progress

Built or partly built, with something left to do.

| What | Where it's up to | What's left |
| --- | --- | --- |
| Bank CSV import | Merged to `prod`. [#673](https://github.com/amykapernick/house/issues/673) was written before the merge, so its branch steps are out of date | Work through the test checklist in #673, then the design pass for the page and narrow screens ([#712](https://github.com/amykapernick/house/issues/712)) |
| Weekly articles to Karakeep, replacing the written digests | The API side is deployed and the first articles are saved. It sends existing articles unchanged, 5–10 a week, tagged by topic | The first batch filled the free Karakeep plan (50 bookmarks). Choose between paying, self-hosting and clearing space, then send the rest of the backlog and switch the weekly routine over. Until then it keeps writing digests. Past digests stay in `/content` |
| Gifts dropdown bug | Status now uses pills, because the shared `Select` ignored picks inside a modal | Check that person and occasion can be changed in the same form. If not, fix `Select` itself |
| Books sync | The code is in `household_api`, but the library servers it reads audiobooks and covers from were switched off in December 2026. The book pages and adding a book by hand still work | Decide whether to retire the sync, keep only the Calibre part, or bring the servers back. Open issues: [API #12](https://github.com/amykapernick/kaperscrewe_api/issues/12), [#13](https://github.com/amykapernick/kaperscrewe_api/issues/13), [#14](https://github.com/amykapernick/kaperscrewe_api/issues/14) |
| Garden | The page and API are built. Its PocketBase migration hasn't been run yet, so it won't load until it is | Run `npm run pb:migrate` in `household_api`, add the real pots and plants, then the later steps under [Planned](#garden-watering-and-suggestions) |
| Calendar styling | Works on the new calendar library with its default theme | Dark mode and small screens |

## Planned

Scoped in GitHub issues, but not started. In issue order, not priority order.

### Wellness logs ([#674](https://github.com/amykapernick/house/issues/674))

Daily mood, energy, water and sleep for each person, entered by hand and kept separate from the Health Connect data.

- Wellness tab on `/health` with charts, and the last 30 days against the 30 before
- Quick add on Home
- Missing days show as gaps, never zero

### Household timers ([#687](https://github.com/amykapernick/house/issues/687))

Shared timers for things like laundry and the oven, separate from the focus timer.

- Start and view on Home and the kiosk
- Push notification and kiosk alert when one finishes

### Home Assistant webhook ([#693](https://github.com/amykapernick/house/issues/693))

One API endpoint for NFC tags, keypads and automations to trigger app events, starting with completing a chore.

- **To decide:** should the existing `complete-habit` trigger move into it? [API #10](https://github.com/amykapernick/kaperscrewe_api/issues/10) also says the current triggers need fixing.

### Chores on Home and the kiosk ([#697](https://github.com/amykapernick/house/issues/697))

Today's chores outside `/chores`, completable from Home.

### Travel ([#698](https://github.com/amykapernick/house/issues/698))

A `/travel` section with trips read from TripIt. TripIt stays the source of truth.

- Packing lists from reusable templates, and a budget for each trip, both in Notion
- Works offline, including ticking off packing
- Keeps the TripIt feed off the Calendar page so events don't double up
- **To check:** whether Nextleg has a feed or export ([#705](https://github.com/amykapernick/house/issues/705))

### More health data ([#710](https://github.com/amykapernick/house/issues/710), [#711](https://github.com/amykapernick/house/issues/711))

Use the Life Dashboard Companion app to add sleep, weight, blood pressure, workouts and mindfulness to `/health`, with longer history. The API work is blocked until it's set up in Home Assistant.

### Garden watering and suggestions

Follows on from `/garden`, in this order:

1. Moisture sensors, filling in the readings that are logged by hand now.
2. Watering each zone from those readings, possibly with solenoid valves for more zones.
3. Plant suggestions from sun, pot size, season, water needs and neighbours.

## Ideas and backlog

### Need a decision or setup first

| Idea | What it is | Waiting on |
| --- | --- | --- |
| Countdowns ([#679](https://github.com/amykapernick/house/issues/679)) | Upcoming dates on Home and the kiosk | Manual entries only, or trips and flagged events too? |
| Reference popups ([#683](https://github.com/amykapernick/house/issues/683)) | Guest Wi-Fi QR code, contacts and house info to show on screen | Is it still wanted? |
| Goals ([#708](https://github.com/amykapernick/house/issues/708)) | `/goals` page, with a next step on Home that can become a task | A Notion goals database |
| Chore stars and rewards ([#709](https://github.com/amykapernick/house/issues/709)) | Earn stars for chores and spend them on rewards | Chores completed in Todoist itself, rotating chores, approvals, and where balances show |

### Mentioned, but not scoped

- **Vicinae extension:** household results and quick add inside the launcher, using a search index in the API. The palette link was built instead, so this is only worth doing if opening the app gets annoying. Start with quick add.
- **Bright OS on `/health`** ([#547](https://github.com/amykapernick/house/issues/547)): title only.
- **Alerts from other sections** ([#520](https://github.com/amykapernick/house/issues/520)): title only.
- **Family status "clock"** (Notion): images only, no written plan.
- **Controls on the house map** (Notion): turn lights and fans on and off from the map.
- **Live Home Assistant updates** (Notion): use its WebSocket API instead of fetching state.
- **Reminders** (Notion): title only. Task reminders may already cover it.

### Older Notion tasks that look done

The House App project in Notion mostly dates from 2024. These are still open there but appear to be covered by what's built, so they could be closed:

- Recipes from Notion (now Mealie), Meal Planning with Recipes, Grocery List
- Calendar View, Overview Screen, Dashboard for references
- Chores & Recurring items, Integrate with ToDoist, Add Auth
- Fetch info from Home Assistant (for the map)
- Migrate house app from Next.js to SvelteKit, apart from the WebSocket step above

Two are only partly covered: "Add Goals and Tasks from notion" (tasks yes, goals no) and "Hassio Widget for Overview Screen" (on the Dashboard, not Home).

## Small fixes noted in the code

From `TODO` comments.

- **Recipes:** show matching freezer items and serves, put ingredients in columns on big screens, style the unit picker
- **Meal plan:** show freezer items on recipes, and suggest recipes linked to freezer items
- **Shopping list:** add freezer items as one line of text, with autocomplete for type and recipe
- **Small Human:**
  - Alerts may no longer be dismissable
  - The sleep forecast may show a TOG of 0 every night
  - Add tonight's clothing recommendation, and due or given dates for vaccinations
  - Only show upcoming teeth for the next month or two
- **Habits:** replace the table layout, and use CSS anchor positioning ([#624](https://github.com/amykapernick/house/issues/624))
- **Navigation:** fix the profile menu, and allow both icon versions ([#648](https://github.com/amykapernick/house/issues/648))
- **GraphQL page:** look up the schema without autocomplete

## Clean-up

- Remove unused icons, components and styles ([#643](https://github.com/amykapernick/house/issues/643), [#644](https://github.com/amykapernick/house/issues/644), [#645](https://github.com/amykapernick/house/issues/645))
- Move the remaining page styles to CSS Modules. The `TODO` comments point to #641, which is closed
- Tidy the `Select` styles ([#559](https://github.com/amykapernick/house/issues/559))
- API: store the schedule as proper records, not a JSON dump ([API #5](https://github.com/amykapernick/kaperscrewe_api/issues/5)), and rework health data into named metrics ([API #11](https://github.com/amykapernick/kaperscrewe_api/issues/11))
- 21 open [`fender` issues](https://github.com/amykapernick/house/issues?q=is%3Aissue+is%3Aopen+label%3Afender) have a title and no description. They cover Small Human, Health, Content, Profile and Sign In, and need detail or closing
