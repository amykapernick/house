# Meal plan

**Status:** built · [Index](../FEATURES.md)

## What's there

`/meal-plan` is a week view where you add, edit and delete meals. Planning mode lets you drag recipes, including in-season ones, onto several weeks at once. You can also add a week's ingredients to the shopping list.

## Discussed and decided

- **Freezer reminders** started as "reminders for groceries and getting stuff out of the freezer". The freezer half is built: saving a plan makes one 5pm Todoist task for each day that needs meat taken out, with earlier alerts. It's one per day, not per recipe, and saving again doesn't create duplicates.
- The meal plan is the only section whose automated tests change real data, because it's the only one with a clean way to add and then delete. Test meals are marked `[e2e-test]` and removed afterwards.

## Planned

- Show freezer items on planned recipes, and suggest recipes linked to what's in the freezer
- Design pass for planning mode and the add and edit form ([#333](https://github.com/amykapernick/house/issues/333), [#368](https://github.com/amykapernick/house/issues/368), [#369](https://github.com/amykapernick/house/issues/369), [#503](https://github.com/amykapernick/house/issues/503) to [#507](https://github.com/amykapernick/house/issues/507))

## Ideas

- **Automated meal planning** ([#87](https://github.com/amykapernick/house/issues/87), [#374](https://github.com/amykapernick/house/issues/374)): raised twice, but there's no written plan for how it would choose meals
