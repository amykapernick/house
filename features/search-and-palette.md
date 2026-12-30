# Search and command palette

**Status:** built · [Index](../FEATURES.md)

## What's there

- **Command palette** (Ctrl or Cmd + K): jumps to pages, recipes and content. `/task` and `/shop` add items, and `/s` searches everything or one section.
- **`/search`** shows full results for every section.
- Other apps can open the palette already filled in, using `?palette=1&q=`.

## Tried and decided

**Searching from the desktop launcher (Vicinae).** The first idea was a full extension, with a search index in the API and its own limited token. Budget was to be left out of the results. A link that opens the app's palette was built instead, because it needed far less.

The extension is parked. It's only worth doing if opening the app gets annoying, and it should start with quick add.

## What's left

- Style the palette ([#331](https://github.com/amykapernick/house/issues/331), [#412](https://github.com/amykapernick/house/issues/412), and [#453](https://github.com/amykapernick/house/issues/453) to [#456](https://github.com/amykapernick/house/issues/456))
- Loading messages ([#461](https://github.com/amykapernick/house/issues/461))
- Remove the old TODO asking for a search page, which now exists

Planned sections such as goals, travel and countdowns should be added to both when they're built.
