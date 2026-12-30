# Health

**Status:** built, two additions planned · [Index](../FEATURES.md)

## What's there

`/health` charts Health Connect data for each metric over 7, 30 or 90 days, and compares family members. The data comes from phones through Home Assistant.

## Discussed and decided

- Hand-entered wellness data stays separate from what phones report.
- A missing day is a gap in the chart, never a zero.

## Planned

### Wellness logs ([#674](https://github.com/amykapernick/house/issues/674))

Daily mood, energy, water and sleep for each person, in a new tab on `/health`, with quick add on Home. Each metric compares the last 30 days with the 30 before.

- **Issues:** API [#675](https://github.com/amykapernick/house/issues/675), tab [#676](https://github.com/amykapernick/house/issues/676), Home [#677](https://github.com/amykapernick/house/issues/677), review [#678](https://github.com/amykapernick/house/issues/678)

### More metrics ([#710](https://github.com/amykapernick/house/issues/710), [#711](https://github.com/amykapernick/house/issues/711))

Use the Life Dashboard Companion app, which is open source and sends data straight to Home Assistant with no cloud account. It adds sleep, weight, blood pressure, workouts and mindfulness, with about a year of history.

- The API work can't start until the app is set up on each phone and its sensor names are known.
- **To decide:** keep the current Health Connect sensors, or remove them so nothing is counted twice?

## Ideas and loose ends

- Bright OS ([#547](https://github.com/amykapernick/house/issues/547)): title only
- Design pass ([#386](https://github.com/amykapernick/house/issues/386), [#546](https://github.com/amykapernick/house/issues/546), [#548](https://github.com/amykapernick/house/issues/548), [#549](https://github.com/amykapernick/house/issues/549))
- API: use named metrics for current values, as history already does ([API #11](https://github.com/amykapernick/kaperscrewe_api/issues/11))
