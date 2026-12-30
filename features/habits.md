# Habits

**Status:** built · [Index](../FEATURES.md)

## What's there

`/habits` tracks habits with streaks over a week, month or year, grouped by person. You can complete, backdate and add them. Habits due soon also show on Home.

## Discussed and decided

- Habits are Todoist tasks, with completions recorded in PocketBase so streaks and backdating work.
- Habits can be completed from outside the app, such as from a phone shortcut or Home Assistant, through the API's `complete-habit` trigger.

## Planned and open

- **To decide:** should `complete-habit` move to the new [Home Assistant webhook](home-assistant.md)?
- Replace the table layout (code TODO)
- Use CSS anchor positioning for the tooltips ([#624](https://github.com/amykapernick/house/issues/624)). It was closed by mistake once and reopened
