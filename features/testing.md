# Testing and accessibility

**Status:** built · [Index](../FEATURES.md)

## What's there

- **Unit tests** on every push
- **Accessibility checks** with axe and pa11y, and **browser tests**, on the preview site for each pull request. Failures block it.
- Lint problems and code TODOs become GitHub issues automatically

## Discussed and decided

- **There's only one real database,** so tests that change data must mark it `[e2e-test]` and delete it. Only the meal plan does this so far, and other sections are only checked for loading.
- Every new page has to be added to `tests/a11y/routes.ts`, or it isn't checked for accessibility.

## Tried and changed

- The TODO scanner first filed issues for code in other people's packages. It now skips those, and the issues were closed.
- Lint issues were filed one per problem. They're now grouped by rule.
- Several browser tests failed at random during the calendar move, because they looked for things that had not loaded or matched the wrong item. Fixed in August 2026.

## What's left

- A dashboard of pa11y results over time ([#143](https://github.com/amykapernick/house/issues/143))
- [#141](https://github.com/amykapernick/house/issues/141) (testing on deployment) and [#142](https://github.com/amykapernick/house/issues/142) (accessibility testing) look finished
