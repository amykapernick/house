# Shopping list, freezer and cart

**Status:** built · [Index](../FEATURES.md)

## What's there

- **`/shopping-list`** groups items by store, with quick add. Each item shows the recipes it came from.
- **Freezer stock** sits on the same page, with serves, linked recipes and an "upcoming" flag.
- **`/shopping-list/cart`** keeps a running total while you shop and ticks off matching list items.

## Discussed and decided

- The list comes from Mealie, with Todoist shopping items added. Freezer stock is in Notion.
- The cart is only saved on the device. It's for one shopping trip, not a spending record.

## Planned

- Add freezer items as one line of text, `ingredient * qty #type @recipe`, with suggestions for type and recipe as you type
- Turn the input with buttons into a shared component, based on the autocomplete one
- Design pass ([#508](https://github.com/amykapernick/house/issues/508) to [#511](https://github.com/amykapernick/house/issues/511))

## Loose ends

- [#89](https://github.com/amykapernick/house/issues/89) (stores) looks finished, as the list is already grouped by store
- [#377](https://github.com/amykapernick/house/issues/377) "Check auto-add shopping list" has no description
