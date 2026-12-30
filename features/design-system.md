# Design and components

**Status:** ongoing · [Index](../FEATURES.md)

## What's there

- Dark and light themes, and a collapsible sidebar
- **`/design/colours`** edits the palette with a live preview. Saving rebuilds the site, because colours are set at build time.
- **`/dev/components`** and **`/dev/typography`** show each part on its own

## Discussed and decided

- **No component libraries and no Tailwind.** Everything is custom CSS.
- New features are often built working first, with minimal styling, then get a design pass. That's why so many styling issues are open.
- Buttons that only have an icon use visually hidden text for their name, not `aria-label` or `title`.
- Statuses are styled with data attributes, not by matching class names between components.

## In progress

- **CSS Modules:** components have moved, and most page files still have a TODO. They point to #641, which is closed, so it needs reopening or replacing.
- **Missing shared components:** toast, empty state, confirmation, dropdown menu, loading skeleton, tooltip, data table, stepper, family filter, charts and milestone card ([#416](https://github.com/amykapernick/house/issues/416) to [#423](https://github.com/amykapernick/house/issues/423), [#426](https://github.com/amykapernick/house/issues/426) to [#432](https://github.com/amykapernick/house/issues/432)). Some already exist in the code, so check before starting.
- **Styling still to do** is tracked in [#132](https://github.com/amykapernick/house/issues/132)

## Ideas

- Proper theming ([#332](https://github.com/amykapernick/house/issues/332)): title only. Dark and light already work, so it needs a description

## Clean-up

- Unused icons, components and styles ([#643](https://github.com/amykapernick/house/issues/643), [#644](https://github.com/amykapernick/house/issues/644), [#645](https://github.com/amykapernick/house/issues/645))
- `Select` styles ([#559](https://github.com/amykapernick/house/issues/559)), and check it works inside pop-ups (see [Gifts](gifts.md))
- Allow both versions of an icon at once ([#648](https://github.com/amykapernick/house/issues/648))
- The [`fender` issues](https://github.com/amykapernick/house/issues?q=is%3Aissue+is%3Aopen+label%3Afender) are mostly titles matching parts of the design. Each needs comparing with what's built, then detail or closing
