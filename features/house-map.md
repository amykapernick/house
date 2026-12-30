# House map

**Status:** built, shows state only · [Index](../FEATURES.md)

## What's there

`/reference/house` is a floor plan with areas and items showing their Home Assistant state. Edit mode adds, drags, resizes and links them, picking from areas and items that aren't on the map yet.

## Tried and changed

- An earlier version of the map existed before the SvelteKit move, and was used as the starting point.
- Areas and items began as files in the API, with placeholder sensor values. They're now in PocketBase and linked to Home Assistant.

## Ideas (from Notion)

- **Controls:** turn lights and fans on and off from the map. The API only allows weather forecast calls to Home Assistant at the moment, so each control would need to be allowed on purpose.
- **Live updates:** use Home Assistant's WebSocket API, so the map changes without reloading.

## Loose ends

[API #4](https://github.com/amykapernick/kaperscrewe_api/issues/4) (move items to PocketBase) looks finished.
