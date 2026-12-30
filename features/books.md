# Books

**Status:** pages built, library sync being replaced · [Index](../FEATURES.md)

## What's there

`/reference/books` is the library, with pages for authors and series. You can add a physical book by scanning its barcode or typing its ISBN.

## Where the sync is up to

The sync filled the library from Calibre (ebooks) and Audiobookshelf (audiobooks). Both servers it depended on were switched off in December 2026 because they weren't being used.

**An alternative is being worked on, but it isn't settled yet.** Until it is, don't pick up the old sync issues ([API #12](https://github.com/amykapernick/kaperscrewe_api/issues/12), [#13](https://github.com/amykapernick/kaperscrewe_api/issues/13), [#14](https://github.com/amykapernick/kaperscrewe_api/issues/14)). The book pages and adding by hand don't depend on it.

## Discussed and decided

- **One entry per book,** whatever formats it's in. Books match on ISBN, then on title and author.
- **Notion wins.** A sync only fills in blanks, so corrections made by hand are kept.

## Tried

1. **Reading Calibre-Web's catalogue feed.** It doesn't include ISBNs or series.
2. **Reading each book's page instead.** Requests hung, which wasn't usable for more than a thousand books.
3. **Sending books straight from Calibre's own database,** with a script on the machine it runs on. This had everything, and is the version in the code.

What each attempt taught us technically is in the API repo's `features/books-sync.md`.
