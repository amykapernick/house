# Home and kiosk dashboard

**Status:** built, with several additions planned · [Index](../FEATURES.md)

## What's there

- **Home (`/`)** is the signed-in person's day: events, schedule and tasks, upcoming tasks, meals, and habits and allergens due in the next few days, which can be completed there.
- **Dashboard (`/dashboard`)** is the wall display: weather, sun and moon, UV, bin days and the Noongar season, all from Home Assistant.

## Discussed and decided

- Home is about one person's day. The dashboard is for the whole house and shows information rather than tasks.
- The dashboard's data comes from Home Assistant, so the app doesn't need its own weather or bin sources.
- Sections were split into separate widgets in September 2026 (`parts/Dashboard/`), so pages only fetch data and lay widgets out. New cards should follow that.
- Each planned card below is its own issue, with a front end review once it's built.

## Planned

### Chores on Home and the kiosk ([#697](https://github.com/amykapernick/house/issues/697))

Today's chores on Home, completable inline, and a panel on the kiosk. Reuses the existing chores query and component, so there's no API work.

### Household timers ([#687](https://github.com/amykapernick/house/issues/687))

Shared timers for laundry, the oven and so on. The personal focus timer stays separate.

- Each timer stores the time it ends, and every device works out what's left from that. There's no live sync between devices.
- The API has no scheduler, so starting a timer queues a delayed message. When it arrives, the API checks the timer is still running and sends a push notification.
- The kiosk shows an alert when one finishes. The alert is announced to screen readers and never relies on colour alone.
- **Issues:** API [#688](https://github.com/amykapernick/house/issues/688), Home and kiosk [#689](https://github.com/amykapernick/house/issues/689), push [#690](https://github.com/amykapernick/house/issues/690), test [#691](https://github.com/amykapernick/house/issues/691), review [#692](https://github.com/amykapernick/house/issues/692)

### Countdowns ([#679](https://github.com/amykapernick/house/issues/679))

Upcoming dates, soonest first, with a choice of which show on the kiosk. Past ones hide themselves but are kept.

- **Issues:** API [#680](https://github.com/amykapernick/house/issues/680), cards [#681](https://github.com/amykapernick/house/issues/681), review [#682](https://github.com/amykapernick/house/issues/682)

## Open questions

- Countdowns: only dates added by hand, or also trips and flagged calendar events? Pulling those in avoids entering them twice.

## Other ideas

- Design issues, titles only: [#447](https://github.com/amykapernick/house/issues/447) to [#452](https://github.com/amykapernick/house/issues/452)
- Family status "clock" (Notion): images only, no written plan
- More Home Assistant dashboards ([#375](https://github.com/amykapernick/house/issues/375)): title only
- A Hassio widget on the overview (Notion): partly covered by `/dashboard`, but not on Home
