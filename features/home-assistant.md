# Home Assistant

**Status:** used across the app, webhook planned · [Index](../FEATURES.md)

## What's there

Home Assistant supplies the [kiosk dashboard](home.md), [house map](house-map.md), [health](health.md) charts, household calendars, and [garden](garden.md) watering history. It also starts several of the API's regular jobs.

Phones, NFC tags and automations can already complete a habit or save an article through the API.

## Planned: one webhook ([#693](https://github.com/amykapernick/house/issues/693))

One endpoint for NFC tags, keypads and automations to trigger app events, starting with completing a chore.

- **Home Assistant decides what each tag means.** The app only receives an event, such as "this chore is done".
- Its keys can't unlock anything else, and can be replaced at any time.
- Tapping a tag twice doesn't complete the chore twice.
- Every call is logged, including rejected ones.
- **Issues:** endpoint [#694](https://github.com/amykapernick/house/issues/694), chores [#695](https://github.com/amykapernick/house/issues/695), test [#696](https://github.com/amykapernick/house/issues/696)

## Open question

Should completing a habit move to the webhook too? [API #10](https://github.com/amykapernick/kaperscrewe_api/issues/10) says the current triggers need fixing, but not what's wrong, so it makes sense to settle both together.

## Ideas

- Voice commands ([#370](https://github.com/amykapernick/house/issues/370)): probably through Home Assistant, with no plan yet

## Loose ends

- [#389](https://github.com/amykapernick/house/issues/389) (triggers, such as completing habits) looks covered by what's there
