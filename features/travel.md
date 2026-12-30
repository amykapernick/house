# Travel

**Status:** planned, not started ([#698](https://github.com/amykapernick/house/issues/698)) · [Index](../FEATURES.md)

## The plan

A `/travel` page with upcoming and past trips. Each trip has its dates, packing lists and a budget.

## Discussed and decided

- **TripIt stays the source of truth.** Trips are read live from its calendar feed, and can't be added in the app.
- **The feed stays off the Calendar page.** Most trips already sync to other calendars, so they'd show twice.
- **Packing lists and trip budgets live in Notion,** matched to the TripIt trip. Packing lists are per person and start from a reusable template.
- **It has to work offline.** Trips load without having been opened first, and packing ticks made offline save later.
- Trip budgets show planned and actual by category, with currency, and are separate from the household [Budget](budget.md).

## Order of work

1. **Setup:** add the TripIt feed, and create the Notion packing and budget databases
2. Keep the feed off the Calendar page ([#699](https://github.com/amykapernick/house/issues/699))
3. Read trips in the API ([#700](https://github.com/amykapernick/house/issues/700))
4. Trip list and detail pages ([#701](https://github.com/amykapernick/house/issues/701))
5. Packing lists ([#702](https://github.com/amykapernick/house/issues/702)) and budgets ([#703](https://github.com/amykapernick/house/issues/703))
6. Offline support ([#704](https://github.com/amykapernick/house/issues/704)), extending what already works for tasks
7. Test offline before a real trip ([#706](https://github.com/amykapernick/house/issues/706)), then a front end review ([#707](https://github.com/amykapernick/house/issues/707))

## Open question

- Does Nextleg have a calendar feed or export ([#705](https://github.com/amykapernick/house/issues/705))? If so, it can be added the same way as TripIt.
