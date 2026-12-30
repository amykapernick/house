# Features

A simple list of what the house app does and what's coming. Each section has its own file in [`features/`](features) with what's been discussed, tried and planned.

The API has its own `FEATURES.md` for GraphQL domains and endpoints. How things are built is in `CLAUDE.md`.

**Keeping this up to date:** when a feature is added, changed or removed, update its line here and its own file in the same change. New sections get a new file.

_Last reviewed: 30 December 2026_

## Sections

Every section needs a sign-in except Recipes and the dev pages. Home opens without one, but only shows a prompt to sign in.

### Day to day

| Section | What it does | Status |
| --- | --- | --- |
| [Home and kiosk dashboard](features/home.md) | Your day at a glance, and the wall display | Built. Chores, timers and countdowns planned |
| [Tasks and chores](features/tasks-and-chores.md) | Tasks from Todoist, Notion and GitHub, and daily chores | Built. Stars and rewards in the backlog |
| [Habits](features/habits.md) | Habit tracker with streaks | Built |
| [Calendar](features/calendar.md) | Events and tasks in seven views | Built. Dark mode and small screens to do |
| [Schedule](features/schedule.md) | Daily routine for each person | Built |

### Food

| Section | What it does | Status |
| --- | --- | --- |
| [Recipes](features/recipes.md) | Search, import, scale and convert | Built |
| [Meal plan](features/meal-plan.md) | Plan by week, or drag recipes over several | Built |
| [Shopping list, freezer and cart](features/shopping-list.md) | List by store, freezer stock and running total | Built |

### Money, gifts and home

| Section | What it does | Status |
| --- | --- | --- |
| [Budget](features/budget.md) | Budget, tracking, what-ifs and bank import | Built. Bank import being tested |
| [Gifts](features/gifts.md) | Occasions, ideas, claims and purchases | Built. One bug to check |
| [Garden](features/garden.md) | Pots, plants, watering, moisture and feeding | Built, not live yet |

### Family

| Section | What it does | Status |
| --- | --- | --- |
| [Small Human](features/small-human.md) | Growth, sleep, feeding, milestones, clothing and more | Built. Fixes to check |
| [Health](features/health.md) | Health Connect charts | Built. Wellness logs and more metrics planned |
| [Travel](features/travel.md) | Trips, packing and trip budgets | Planned |
| [Goals](features/goals.md) | Goals with a next step | Backlog |

### Reference and reading

| Section | What it does | Status |
| --- | --- | --- |
| [Reference](features/reference.md) | Resources, suppliers and assets | Built. Pop-ups need a decision |
| [House map](features/house-map.md) | Floor plan with Home Assistant state | Built |
| [Books](features/books.md) | Library with authors and series | Built. Library sync being replaced |
| [Content and reading](features/content.md) | Courses, digests and saved articles | Built. Weekly digest being replaced |

### Across the app

| Section | What it does | Status |
| --- | --- | --- |
| [Search and command palette](features/search-and-palette.md) | Find anything, and quick add | Built |
| [App, offline and notifications](features/app.md) | Install, offline, push, widget and focus timer | Built |
| [Home Assistant](features/home-assistant.md) | House data, and triggers from tags and automations | Built. Webhook planned |
| [Design and components](features/design-system.md) | Themes, colours and shared parts | Ongoing |
| [Testing and accessibility](features/testing.md) | Automated checks | Built |

## In progress

- **[Garden](features/garden.md):** run the migration and deploy
- **[Bank import](features/budget.md#in-progress):** work through the test checklist, then a design pass
- **[Weekly articles](features/content.md#whats-changing):** choose what to do about the full Karakeep plan
- **[Books](features/books.md):** an alternative to the library sync is being worked on
- **[Gifts](features/gifts.md#whats-left):** check the dropdowns inside pop-ups
- **[Calendar](features/calendar.md#whats-left):** dark mode and small screens

## Planned

Scoped in GitHub issues, but not started. Not in priority order.

- [Wellness logs](features/health.md#wellness-logs-674)
- [More health metrics](features/health.md#more-metrics-710-711)
- [Household timers](features/home.md#household-timers-687)
- [Chores on Home and the kiosk](features/home.md#chores-on-home-and-the-kiosk-697)
- [Home Assistant webhook](features/home-assistant.md#planned-one-webhook-693)
- [Travel](features/travel.md)

## Needs a decision first

| Feature | Question |
| --- | --- |
| [Countdowns](features/home.md#countdowns-679) | Only dates added by hand, or trips and flagged events too? |
| [Reference popups](features/reference.md#reference-popups-683) | Is it still wanted? |
| [Goals](features/goals.md) | Needs a goals database in Notion |
| [Chore stars and rewards](features/tasks-and-chores.md#chore-stars-and-rewards-709-backlog) | Todoist completions, rotating chores, approvals, and where balances show |

## Tidying up

Each file lists GitHub issues that look finished under "Loose ends". The House App project in Notion also has older tasks that seem to be covered by what's built:

- Recipes from Notion (now Mealie), Meal Planning with Recipes, Grocery List
- Calendar View, Overview Screen, Dashboard for references
- Chores & Recurring items, Integrate with ToDoist, Add Auth
- Fetch info from Home Assistant, for the map
- Migrate house app from Next.js to SvelteKit
