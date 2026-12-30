# App, offline and notifications

**Status:** built · [Index](../FEATURES.md)

## What's there

- **Installable app** that opens offline with saved data. Tasks completed offline sync later.
- **Notifications:** reminders in the app, and web push.
- **Windows widget** with the current schedule block.
- **Focus timer** in the floating actions, separate from the planned [household timers](home.md#household-timers-687).
- **Accounts:** sign-in through Clerk, and a profile page with name, colour, and Notion and Todoist IDs.

## Tried and decided

- **Moved from Next.js to SvelteKit.** A stats embed page was dropped along the way because it was no longer needed.
- **Data loads in the browser, not on the server,** because sign-in tokens only last about a minute.
- Pages show saved data while fresh data loads.
- **PocketBase was added alongside Notion** for data the app edits often. Notion is still used where writing longer notes matters.
- The widget has no signed-in session, so it uses its own token that only reads the schedule.

## What's left

- Check offline support in a real browser ([#330](https://github.com/amykapernick/house/issues/330)), which couldn't be confirmed by automated tests
- Fix the profile menu ([#381](https://github.com/amykapernick/house/issues/381)) and style it ([#390](https://github.com/amykapernick/house/issues/390), [#446](https://github.com/amykapernick/house/issues/446))
- Active menu item design ([#445](https://github.com/amykapernick/house/issues/445))
- Style the sign-in and profile pages ([#555](https://github.com/amykapernick/house/issues/555) to [#558](https://github.com/amykapernick/house/issues/558))

[Travel](travel.md) will need offline changes to work for more than tasks.
