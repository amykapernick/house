# Books

**Status:** removed from the app on 31 December 2026, to come back later · [Index](../FEATURES.md)

## What was there

`/reference/books` was the library, with pages for authors and series, and you could add a physical book by scanning its barcode or typing its ISBN. It was taken out on 31 December 2026 because it no longer worked: it read a Notion database that the switched-off sync had stopped filling. The code is in git history from before that date, and the API's books resolvers are still there. Bring it back when the library has a source the app can read.

## Where the sync is up to

The sync filled the library from Calibre (ebooks) and Audiobookshelf (audiobooks). Both servers it depended on were switched off in December 2026 because they weren't being used.

**An alternative is being worked on, but it isn't settled yet.** Until it is, don't pick up the old sync issues ([API #12](https://github.com/amykapernick/kaperscrewe_api/issues/12), [#13](https://github.com/amykapernick/kaperscrewe_api/issues/13), [#14](https://github.com/amykapernick/kaperscrewe_api/issues/14)). For now the library is kept in Obsidian instead (see below).

## Discussed and decided

- **One entry per book,** whatever formats it's in. Books match on ISBN, then on title and author.
- **Notion wins.** A sync only fills in blanks, so corrections made by hand are kept.
- **For now the library lives in Obsidian, not Notion (2026-12-31).** It's an Obsidian base with one note per book, imported from the whole Calibre library, linking to each book in Jellyfin, which now serves the ebooks and audiobooks. Moving the house app off Notion to match is for later; until then the app's books pages still read the older Notion database.

## Tried

1. **Reading Calibre-Web's catalogue feed.** It doesn't include ISBNs or series.
2. **Reading each book's page instead.** Requests hung, which wasn't usable for more than a thousand books.
3. **Sending books straight from Calibre's own database,** with a script on the machine it runs on. This had everything, and is the version in the code.

What each attempt taught us technically is in the API repo's `features/books-sync.md`.
