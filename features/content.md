# Content and reading

**Status:** built, weekly articles switched over on 31 December 2026 · [Index](../FEATURES.md)

## What's there

- **`/content`** has courses and weekly digests, with read progress.
- **`/content/archive`** keeps past digests.
- **`/content/save`** saves an article shared from a phone.
- Newsletters sent to a special address are added automatically.

## Weekly articles

The weekly digest used to be written by AI from web research. Since 31 December 2026 it's been **5–10 existing articles a week, saved to Karakeep unchanged**. Conference speaking is the exception (see below).

### Discussed and decided

- Never summarise or rewrite an article. It's saved as a link to the original.
- Each is tagged with its topic, plus up to five tags based on the article.
- There's no limit per topic, only the weekly total.
- Guidance for each topic goes in its Notion page, not in extra fields. Claude adds any questions to the same page.
- Anything already in Karakeep is skipped.

### Tried

1. The digest ran inside a Home Assistant request, and took too long.
2. It moved to a background queue, then to a scheduled Claude routine.
3. For the articles, **Feedly** was the first choice, but its API needs an Enterprise plan. **Karakeep** replaced it.

### Switching over (31 December 2026)

- Karakeep is now on a **paid plan**, so the 50-bookmark limit is gone.
- The rest of the backlog went in: 118 new articles, plus 47 already there. The list was rebuilt from the old digests the same way as the first time.
- The weekly Claude routine (Sundays, 7pm) now finds articles for every topic except **speaking**.
- **Speaking** is about calls for proposals, which are dates and deadlines rather than articles, so it still gets a weekly digest in `/content`.

Past digests stay in `/content`.

## Loose ends

- Some items have broken tables and stray image captions ([#373](https://github.com/amykapernick/house/issues/373))
- Design pass ([#550](https://github.com/amykapernick/house/issues/550) to [#554](https://github.com/amykapernick/house/issues/554))
