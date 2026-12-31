<script lang="ts">
	import { untrack } from 'svelte';
	import Modal from '$parts/Modal/index.svelte';
	import type { ModalAction } from '$parts/Modal/index.svelte';
	import Select from '$parts/Select/index.svelte';
	import PillCheckbox from '$parts/PillCheckbox/index.svelte';
	import { gardenMutation, PLANTING_STATUSES, POT_TYPES, SUN_HINT, SUN_LEVELS, toNumber } from '$utils/garden';
	import type { GardenGroup, GardenPlant, GardenPot, GardenZone } from '$types/generated';
	import styles from '../form.module.css';

	let {
		open = $bindable(false),
		pot,
		plants,
		zones,
		groups,
		onSaved,
	}: {
		open?: boolean;
		pot: GardenPot | null;
		plants: GardenPlant[];
		zones: GardenZone[];
		groups: GardenGroup[];
		onSaved: () => void;
	} = $props();

	type Planting = { plantId: string; status: string; notes: string };

	const blank = { name: ``, type: `pot`, location: ``, size: ``, sun: ``, zone: ``, group: ``, notes: `` };
	let form = $state({ ...blank });
	let plantings = $state<Planting[]>([]);
	let dryAt = $state<string | number | null>(``);
	let wetAt = $state<string | number | null>(``);
	let saving = $state(false);
	let error = $state(``);

	const snapshot = () => JSON.stringify([form, plantings, String(dryAt ?? ``), String(wetAt ?? ``)]);
	let initial = $state(``);
	let unsaved = $derived(open && snapshot() !== initial);

	$effect(() => {
		if (!open) return;
		form = {
			name: pot?.name ?? ``,
			type: pot?.type ?? `pot`,
			location: pot?.location ?? ``,
			size: pot?.size ?? ``,
			sun: pot?.sun ?? ``,
			zone: pot?.zone ?? ``,
			group: pot?.group ?? ``,
			notes: pot?.notes ?? ``,
		};
		plantings = pot?.plants.map((plant) => ({ plantId: plant.id, status: plant.status, notes: plant.notes ?? `` })) ?? [];
		dryAt = pot?.dryAt ?? ``;
		wetAt = pot?.wetAt ?? ``;
		error = ``;
		initial = untrack(snapshot);
	});

	let zoneOptions = $derived([{ value: ``, label: `By hand` }, ...zones.map((zone) => ({ value: zone.id, label: zone.name }))]);
	let groupOptions = $derived([{ value: ``, label: `No group` }, ...groups.map((group) => ({ value: group.id, label: group.name }))]);
	let plantNames = $derived(new Map(plants.map((plant) => [plant.id, plant.name])));

	function togglePlant(id: string) {
		plantings = plantings.some((entry) => entry.plantId === id)
			? plantings.filter((entry) => entry.plantId !== id)
			: [...plantings, { plantId: id, status: `growing`, notes: `` }];
	}

	async function run(name: string, signature: string, args: string, variables: Record<string, unknown>) {
		saving = true;
		error = ``;
		const result = await gardenMutation(name, signature, args, variables);
		saving = false;
		if (!result.success) {
			error = result.message ?? `Couldn't save. Try again.`;
			return;
		}
		open = false;
		onSaved();
	}

	const save = () => run(`saveGardenPot`, `$id: ID, $input: GardenPotInput!`, `id: $id, input: $input`, {
		id: pot?.id ?? null,
		input: { ...form, zone: form.zone || null, group: form.group || null, plantings, dryAt: toNumber(dryAt), wetAt: toNumber(wetAt) },
	});

	function remove() {
		if (!pot || !confirm(`Delete ${pot.name}? Its history won't show any more.`)) return;
		run(`deleteGardenPot`, `$id: ID!`, `id: $id`, { id: pot.id });
	}

	let actions: ModalAction[] = $derived([
		...(pot ? [{ label: `Delete`, onclick: remove, variant: `danger`, style: `secondary`, disabled: saving } as ModalAction] : []),
		{ label: `Cancel`, cancel: true, onclick: () => (open = false), style: `secondary`, disabled: saving },
		{ label: saving ? `Saving…` : `Save`, onclick: save, variant: `success`, disabled: !form.name.trim() || saving },
	]);
</script>

<Modal
	bind:open
	{unsaved}
	title={pot ? `Edit ${pot.name}` : `Add a pot or bed`}
	{actions}
>
	<div class={styles.fields}>
		<label for="pot-name">Name</label>
		<input
			id="pot-name"
			type="text"
			bind:value={form.name}
			required
		/>

		<Select
			id="pot-type"
			label="Type"
			bind:value={form.type}
			options={POT_TYPES}
		/>

		<label for="pot-location">Where it is</label>
		<input
			id="pot-location"
			type="text"
			bind:value={form.location}
		/>

		<label for="pot-size">Size</label>
		<input
			id="pot-size"
			type="text"
			bind:value={form.size}
		/>

		<p
			class={styles.hint}
			id="pot-sun-hint"
		>
			{SUN_HINT} Go by how much sun this spot gets in summer.
		</p>
		<Select
			id="pot-sun"
			label="Sun"
			bind:value={form.sun}
			options={SUN_LEVELS}
			aria-describedby="pot-sun-hint"
		/>

		<Select
			id="pot-zone"
			label="Watered by"
			bind:value={form.zone}
			options={zoneOptions}
		/>

		<Select
			id="pot-group"
			label="Group"
			bind:value={form.group}
			options={groupOptions}
		/>

		<fieldset class={styles.pills}>
			<legend>Plants</legend>
			{#each plants as plant (plant.id)}
				<PillCheckbox
					id="pot-plant-{plant.id}"
					label={plant.name}
					checked={plantings.some((entry) => entry.plantId === plant.id)}
					onchange={() => togglePlant(plant.id)}
				/>
			{:else}
				<p class={styles.hint}>Add plants on the Plants tab first.</p>
			{/each}
		</fieldset>

		{#each plantings as planting (planting.plantId)}
			<div class={styles.planting}>
				<p id="pot-planting-{planting.plantId}">{plantNames.get(planting.plantId)}</p>
				<Select
					id="pot-planting-status-{planting.plantId}"
					label="How it's doing"
					bind:value={planting.status}
					options={PLANTING_STATUSES}
					aria-describedby="pot-planting-{planting.plantId}"
				/>
				<label for="pot-planting-notes-{planting.plantId}">Notes<span class="sr-only"> on {plantNames.get(planting.plantId)} in this pot</span></label>
				<input
					id="pot-planting-notes-{planting.plantId}"
					type="text"
					bind:value={planting.notes}
				/>
			</div>
		{/each}

		<p
			class={styles.hint}
			id="pot-levels-hint"
		>
			If your moisture meter gives a number, say what counts as dry and wet in this pot. Every potting mix reads differently.
		</p>
		<label for="pot-dry">Dry at or below</label>
		<input
			id="pot-dry"
			type="number"
			inputmode="decimal"
			min="0"
			step="any"
			aria-describedby="pot-levels-hint"
			bind:value={dryAt}
		/>
		<label for="pot-wet">Wet at or above</label>
		<input
			id="pot-wet"
			type="number"
			inputmode="decimal"
			min="0"
			step="any"
			aria-describedby="pot-levels-hint"
			bind:value={wetAt}
		/>

		<label for="pot-notes">Notes</label>
		<textarea
			id="pot-notes"
			rows="2"
			bind:value={form.notes}
		></textarea>
	</div>

	{#if error}<p
			class={styles.error}
			role="alert"
		>
			{error}
		</p>{/if}
</Modal>
