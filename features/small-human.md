# Small Human

**Status:** built, with fixes to check · [Index](../FEATURES.md)

## What's there

`/small-human` has allergens, alerts and an overview, then tabs for growth, teeth, swimming, milestones, Auslan, feeding, sleep, clothing, vaccinations, parenting approach, activities and sources. Statuses and clothing sizes can be edited.

## Discussed and decided

- **Each outside update is saved as a new snapshot,** so earlier versions are kept. Edits in the app change the latest one.
- Reference charts, such as sleep sack warmth and clothing for each temperature, live in Notion so they can be changed without a deploy.
- **The AI only rewrites descriptive text.** Measurements, calculated values, sizes and rules are left alone. If something looks wrong it reports it, and doesn't change it.
- Clothing sizes come from parents. The AI only checks them against age.

## Tried and changed

- Tracker data started in a Notion page, then moved to PocketBase.
- The AI update first ran inside a Home Assistant request, and usually timed out. It's now a scheduled Claude routine, three mornings a week.
- **Sleep forecast:** missing temperature ranges made every night match the lightest option, and a fixed indoor offset then recommended far too warm a sack. It now works from the sensor in Oliver's room: how the room compared with outside over the last 10 nights, applied to the forecast lows. Before January 2027 it was reading the main bedroom's sensor by mistake.
- **Clothing forecast:** outfits were picked from the overnight low, giving beanies on 28° days. They now use the day's high.
- Auslan signs play a local gif, made automatically from the Signbank video, and fall back to the video.

## Fixes to check

- Alerts may no longer be dismissable ([#115](https://github.com/amykapernick/house/issues/115) is still open too)
- The sleep forecast has a TODO about showing a TOG of 0 every night. The API side was fixed in November 2026, so check whether it still happens

## Planned

- Tonight's clothing recommendation
- Show the pyjama layer in the sleep outfit ([#639](https://github.com/amykapernick/house/issues/639))
- Due or given dates for vaccinations
- Only show upcoming teeth for the next month or two
- Track illness, medication and appointments ([#123](https://github.com/amykapernick/house/issues/123))
- More in the overview ([#114](https://github.com/amykapernick/house/issues/114)), and hide or lazy load completed cards ([#117](https://github.com/amykapernick/house/issues/117))

### Reading for each stage

Upcoming reading for the current age ([#109](https://github.com/amykapernick/house/issues/109)), broader than the current "toddler prep" ([#110](https://github.com/amykapernick/house/issues/110)), found automatically each week ([#111](https://github.com/amykapernick/house/issues/111)). This was raised before the [Karakeep articles](content.md) existed, which may now be the better way to do it.

## Loose ends

- [#121](https://github.com/amykapernick/house/issues/121) (sleep) and [#122](https://github.com/amykapernick/house/issues/122) (clothing) look finished, as both sections exist
- Design issues with titles only: [#515](https://github.com/amykapernick/house/issues/515), [#517](https://github.com/amykapernick/house/issues/517), [#519](https://github.com/amykapernick/house/issues/519), [#539](https://github.com/amykapernick/house/issues/539), [#542](https://github.com/amykapernick/house/issues/542)
- Alerts from other sections ([#520](https://github.com/amykapernick/house/issues/520)): title only
