# Calendar

**Status:** built, styling unfinished · [Index](../FEATURES.md)

## What's there

`/calendar` has month, week, day, agenda, resources (a column per person), year and timeline views. It shows events from Notion, ICS feeds and Home Assistant calendars alongside tasks, with a family filter. Tasks have a dashed border and checkbox so they look different from events.

## Tried and changed

- **First version:** `@event-calendar/core`. It needed two patches to the library, for splitting day headers and for event colours.
- **Current version (August 2026):** moved to the free version of `@svar-ui/svelte-calendar`, which needs neither patch ([#672](https://github.com/amykapernick/house/pull/672)).
- The free version only includes month, week and day. **Agenda and Resources** are built with the library's own support for custom views.
- **Year and Timeline** are entirely our own components. The timeline needs a combined date and time scale the free version doesn't have.
- ICS events used to load through a separate query so they didn't hold up the page. They now come from the main events query, which copes with one source being down.
- Removing the shared `ViewSwitcher` broke the production build in October 2026, because the calendar still imported it. The page now controls its own view and navigation.

## What's left

- Dark mode and small screens. The calendar still uses the library's default Willow theme
- Style the task pop-up ([#334](https://github.com/amykapernick/house/issues/334))
- Design issues for each view: [#485](https://github.com/amykapernick/house/issues/485) to [#490](https://github.com/amykapernick/house/issues/490)

## Related plans

The [Travel](travel.md) section will keep the TripIt feed off this page, because most trips are already in other calendars.
