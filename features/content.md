# Content and reading

**Status:** built, weekly digest being replaced · [Index](../FEATURES.md)

## What's there

- **`/content`** has courses and weekly digests, with read progress.
- **`/content/archive`** keeps past digests.
- **`/content/save`** saves an article shared from a phone.
- Newsletters sent to a special address are added automatically.

## What's changing

The weekly digest is written by AI from web research. It's being replaced by **5–10 existing articles a week, saved to Karakeep unchanged**.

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

### What's left

The first 50 articles filled Karakeep's free plan, with 115 still to send.

1. **Choose:** pay for Karakeep, host it ourselves, or clear space. Deleting articles also means they could be sent again.
2. Send the rest of the backlog.
3. Switch the weekly routine over and do a test run. Until then it keeps writing digests.

Past digests stay in `/content`.

## Loose ends

- Some items have broken tables and stray image captions ([#373](https://github.com/amykapernick/house/issues/373))
- Design pass ([#550](https://github.com/amykapernick/house/issues/550) to [#554](https://github.com/amykapernick/house/issues/554))
