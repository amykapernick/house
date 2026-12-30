# Schedule

**Status:** built · [Index](../FEATURES.md)

## What's there

`/schedule` shows each person's daily routine blocks. You can edit the default routine, or override it for a range of dates, by dragging blocks. The current block also shows on Home and in the Windows widget.

## Discussed and tried

- Blocks used to store raw hex colours. They were all moved to colour names, so they follow the app's palette.
- The Windows widget gets its data from its own small API endpoint. A widget has no signed-in session, so it uses a token that can't reach anything else.

## What's left

- Store the schedule as proper records. Each routine is currently saved as one block of JSON ([API #5](https://github.com/amykapernick/kaperscrewe_api/issues/5))
- Design pass ([#491](https://github.com/amykapernick/house/issues/491), [#492](https://github.com/amykapernick/house/issues/492))
