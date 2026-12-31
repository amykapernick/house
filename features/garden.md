# Garden

**Status:** built on 30 December 2026, live since 31 December 2026 · [Index](../FEATURES.md)

## What it does

`/garden` starts with a to-do list worked out by the API: water, move a pot for the season, feed, replant, or log a first feed. Pots that are looked after together (like the veg planters) are a group, so their watering and feeding is one task. Below that are the tap zones, then pots under their groups, each plant in a pot with its own status (growing, struggling or dead), notes and advice. The plant guide has a photo from Wikimedia Commons, the sources its details came from, and notes folded away. There's also a history of tap runs and anything logged by hand. It warns about:

- low-phosphorus plants, which includes many natives, so they don't get the wrong fertiliser
- plants that don't grow well together
- plants in one pot with different water needs
- plants getting more or less sun than they want this month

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

## Groups, tasks and photos (31 December 2026)

- **Sun is in Perth terms.** Full sun means a plant copes with a summer afternoon in the sun. A plant can want less sun from November to March (lettuce, strawberries, blueberries, finger lime), and a pot can be moved for the season, which shows up as a task.
- **Plant details were checked** against sources rather than written from memory, and each plant lists them. The WA Government's school garden guide was the main source for Perth planting months. Corrections from the first pass included the kangaroo paw (most tolerate some phosphorus), blueberries (afternoon shade in Perth), the passionfruit (fed twice a year, not monthly) and the pomegranate (waterlogging makes it drop flower buds).
- **Varieties matter.** A variety's details override its species' where they differ: 'Sunshine Blue' is a heat-tolerant, low-chill blueberry that wants full sun to fruit well, unlike blueberries generally in Perth. The strawberry is Floriana Fresh Start 'Bravo', and the 'Candy Stripe' capsicum is sold as Candy Cane sweet pepper.
- Companion planting ("good with" and "keep away from") is general advice and wasn't checked.
- Photos are linked from Wikimedia Commons, not stored, with the credit each licence asks for.

## Planned

1. **Moisture and light sensors** in Home Assistant, in the pots that matter most. Moisture fills in the readings now logged by hand. Light (luminosity) replaces the guessed full/part/shade for a spot with what it actually gets, through the seasons.
2. **Watering from those readings,** zone by zone, so taps run when pots are dry rather than on a timer.
3. **Moving pots from the light readings:** the existing move tasks would use measured sun instead of the level set by hand.
4. **Plant suggestions** from sun, pot size, season, water needs and neighbours.

## Options looked at

- **Sensors:** Ecowitt soil sensors with their own gateway were preferred over Zigbee ones. Three sensors and a gateway came to about AUD $250 including GST.
- **More zones:** drippers with shut-off taps, reconnecting a spare tap timer, Zigbee valves, or solenoid valves once there are five or more zones. Solenoids controlled by Home Assistant, possibly DIY, are being considered.
- Grouping pots by how thirsty they are would need fewer zones.
