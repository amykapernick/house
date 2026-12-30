# Budget

**Status:** built, bank import being tested · [Index](../FEATURES.md)

## What's there

- **Budget tab:** income, expenses, buckets and charts, with an edit mode.
- **Tracking tab:** planned against actual spending, with a weekly check-in.
- **Scratch Pad tab:** what-if scenarios, saved on the device only.
- **`/budget/import`:** sorts a bank CSV into budget items by week, then saves each week's totals.

## Discussed and decided

- **Scratch Pad always mirrors Budget.** Both use the same `BudgetView`, so a change to one appears in the other.
- **Bank transactions are never saved.** The CSV is read in the browser, and only weekly totals and sorting rules are kept.
- Transfers are ignored by default. Any row can be changed by hand, and the choice remembered as a rule for its payee, category or tag.
- The budget page and its edit mode were checked against the Figma design. Everything in the design was there.

## In progress

**Bank import** is on `prod`, but the checklist in [#673](https://github.com/amykapernick/house/issues/673) still needs working through. It was written before the merge, so skip its branch steps. It covers:

- the `budget_rules` collection existing in PocketBase
- weeks running Monday to Sunday, and transfers being ignored
- saving, applying and deleting rules
- running totals, including round-ups and credits
- an error for a CSV with missing columns

Then the page needs a design pass, especially the table on narrow screens ([#712](https://github.com/amykapernick/house/issues/712)).

## Ideas

- Monthly summary ([#307](https://github.com/amykapernick/house/issues/307))
- Once-off income ([#308](https://github.com/amykapernick/house/issues/308))
- Trip budgets are planned for [Travel](travel.md), kept separate from this section

## Loose ends

- [#312](https://github.com/amykapernick/house/issues/312) (testing scenarios) looks covered by Scratch Pad
- [#502](https://github.com/amykapernick/house/issues/502) (edit mode design) is open, though the other budget design issues were closed after the Figma check
