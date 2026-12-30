# Tasks and chores

**Status:** built · [Index](../FEATURES.md)

## What's there

- **To Do (`/tasks`)** shows tasks from Todoist, Notion and GitHub issues as a list, kanban board or calendar, with due and family filters. It remembers your view.
- You can create and complete tasks and change their status. Tasks can also be completed from the Calendar.
- **Chores (`/chores`)** shows today's chores grouped by routine, with the total time for each.
- Due reminders show in the app, and the API sends a daily push for tasks due that day.

## Discussed and decided

- **Todoist stays the source for chores,** including repeat rules. The app shows and completes them and doesn't keep its own copy.
- GitHub issues always belong to whoever is signed in, because GitHub users aren't mapped to family members.
- Which GitHub accounts and organisations are searched is set per person in PocketBase, not in code.

## Tried and changed

- GitHub tasks were read-only at first, and only came from two repos. They now cover everything in the person's search scope, and can be completed (October 2026).
- The first GitHub search quietly returned nothing, because it used the API's local folder name instead of its repo name.
- Completing a Notion task needed a new way to write to Notion. Before that, only Todoist tasks could be completed.

## Planned

- [Chores on Home and the kiosk](home.md#chores-on-home-and-the-kiosk-697)
- Completing a chore from an NFC tag or keypad, through the [Home Assistant webhook](home-assistant.md)

### Chore stars and rewards ([#709](https://github.com/amykapernick/house/issues/709), backlog)

Everyone earns stars for chores and spends them on rewards, with no roles or permissions. Draft design:

- A chore's star value is set with a Todoist label such as `stars-3`, or in PocketBase.
- Stars are a list of entries that's only ever added to. A reward is a negative entry, and the balance is always the sum.

**Open questions**

- Chores ticked off in Todoist itself would skip the app. Is that fine, or should stars come from Todoist's completed history?
- Do chores need to rotate between people? Todoist only allows one assignee.
- Do rewards need approval?
- Where should balances show: Home, the kiosk or Profile?

## Loose ends

- [#99](https://github.com/amykapernick/house/issues/99) (Chores) looks finished
- Design issues, titles only: [#473](https://github.com/amykapernick/house/issues/473) to [#478](https://github.com/amykapernick/house/issues/478)
- Task and chore items have styling TODOs in the code
- Reminders (Notion): title only, and may already be covered
