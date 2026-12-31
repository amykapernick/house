# Garden

**Status:** built on 30 December 2026, live since 31 December 2026 · [Index](../FEATURES.md)

## What it does

`/garden` shows pots and beds with what's planted, last watering, moisture and feeds due. It also has a plant guide, and a history of tap runs and anything logged by hand. It warns about:

- low-phosphorus plants, which includes many natives, so they don't get the wrong fertiliser
- plants that don't grow well together
- plants in one pot with different water needs

## Discussed and decided

- **Order of work:** plant details, watering history and moisture readings by hand first. Sensors come next, then watering based on them.
- Watering history comes from the existing tap timer in Home Assistant. No new hardware was needed to start.
- Home Assistant only keeps about 10 days, so the API saves tap runs each time the page loads. If nobody opens it for 10 days, the runs in between are lost.
- Moisture is dry, moist or wet, or a number from a meter. Each pot has its own dry and wet levels, because potting mixes read differently.

## Going live (31 December 2026)

- The migration ran on the household PocketBase, and both repos were deployed.
- The first pots and plants were added: the veg planters and pots on the west side, now watered by hand, and the pots on zone 2. The rest of the garden comes later.
- **Drippers or sprayers** go in a pot's notes, since there's no field for them. Every zone 2 pot has its own dripper.
- **Zone 1** isn't linked to any pot at the moment. Its tap runs are still saved, but they don't count as watering for anything.
- **Worth watching:** the rosemary and pomegranate are low-water, full-sun plants sitting in little sun on automatic watering, and the pomegranate's pot doesn't drain. That probably explains why both are struggling.

## Planned

1. **Moisture sensors** to fill in the readings now logged by hand.
2. **Watering from those readings,** zone by zone.
3. **Plant suggestions** from sun, pot size, season, water needs and neighbours.

## Options looked at

- **Sensors:** Ecowitt soil sensors with their own gateway were preferred over Zigbee ones. Three sensors and a gateway came to about AUD $250 including GST.
- **More zones:** drippers with shut-off taps, reconnecting a spare tap timer, Zigbee valves, or solenoid valves once there are five or more zones. Solenoids controlled by Home Assistant, possibly DIY, are being considered.
- Grouping pots by how thirsty they are would need fewer zones.
