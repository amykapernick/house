<script lang="ts">
	import { untrack } from 'svelte';
	import { format } from 'date-fns';
	import Modal from '$parts/Modal/index.svelte';
	import type { ModalAction } from '$parts/Modal/index.svelte';
	import PillCheckbox from '$parts/PillCheckbox/index.svelte';
	import PillRadio from '$parts/PillRadio/index.svelte';
	import { gardenMutation, LOG_TYPES, MOISTURE_LEVELS, toNumber } from '$utils/garden';
	import type { GardenPot } from '$types/generated';
	import styles from '../form.module.css';

	let {
		open = $bindable(false),
		type: startType,
		potIds: startPotIds,
		pots,
		onSaved,
	}: {
		open?: boolean;
		type: string;
		potIds: string[];
		pots: GardenPot[];
		onSaved: () => void;
	} = $props();

	let type = $state(`moisture`);
	let potIds = $state<string[]>([]);
	let level = $state(``);
	let reading = $state<string | number | null>(``);
	let at = $state(``);
	let notes = $state(``);
	let saving = $state(false);
	let error = $state(``);

	const snapshot = () => JSON.stringify([type, potIds, level, String(reading ?? ``), at, notes]);
	let initial = $state(``);
	let unsaved = $derived(open && snapshot() !== initial);

	$effect(() => {
		if (!open) return;
		type = startType;
		potIds = [...startPotIds];
		level = ``;
		reading = ``;
		at = format(new Date(), `yyyy-MM-dd'T'HH:mm`);
		notes = ``;
		error = ``;
		initial = untrack(snapshot);
	});

	let valid = $derived(potIds.length > 0 && Boolean(at) && (type !== `moisture` || Boolean(level) || toNumber(reading) !== null));

	function togglePot(id: string) {
		potIds = potIds.includes(id) ? potIds.filter((entry) => entry !== id) : [...potIds, id];
	}

	async function save() {
		saving = true;
		error = ``;
		const result = await gardenMutation(`logGarden`, `$input: GardenLogInput!`, `input: $input`, {
			input: {
				type,
				potIds,
				at: new Date(at).toISOString(),
				level: type === `moisture` ? level || null : null,
				reading: type === `moisture` ? toNumber(reading) : null,
				notes: notes.trim() || null,
			},
		});
		saving = false;
		if (!result.success) {
			error = result.message ?? `Couldn't save. Try again.`;
			return;
		}
		open = false;
		onSaved();
	}

	let actions: ModalAction[] = $derived([
		{ label: `Cancel`, cancel: true, onclick: () => (open = false), style: `secondary`, disabled: saving },
		{ label: saving ? `Saving…` : `Save`, onclick: save, variant: `success`, disabled: !valid || saving },
	]);
</script>

<Modal
	bind:open
	{unsaved}
	title="Log the garden"
	{actions}
>
	<div class={styles.fields}>
		<fieldset class={styles.pills}>
			<legend>What</legend>
			{#each LOG_TYPES as option (option.value)}
				<PillRadio
					id="log-type-{option.value}"
					name="log-type"
					label={option.label}
					value={option.value}
					bind:group={type}
				/>
			{/each}
		</fieldset>

		<fieldset class={styles.pills}>
			<legend>Where</legend>
			{#each pots as pot (pot.id)}
				<PillCheckbox
					id="log-pot-{pot.id}"
					label={pot.name}
					checked={potIds.includes(pot.id)}
					onchange={() => togglePot(pot.id)}
				/>
			{/each}
		</fieldset>

		{#if type === `moisture`}
			<fieldset class={styles.pills}>
				<legend>How it feels</legend>
				{#each MOISTURE_LEVELS as option (option.value)}
					<PillRadio
						id="log-level-{option.value}"
						name="log-level"
						label={option.label}
						value={option.value}
						bind:group={level}
					/>
				{/each}
			</fieldset>

			<label for="log-reading">Or the meter reading</label>
			<input
				id="log-reading"
				type="number"
				inputmode="decimal"
				min="0"
				step="any"
				bind:value={reading}
			/>
		{/if}

		<label for="log-at">When</label>
		<input
			id="log-at"
			type="datetime-local"
			bind:value={at}
			required
		/>

		<label for="log-notes">Notes</label>
		<textarea
			id="log-notes"
			rows="2"
			bind:value={notes}
		></textarea>
	</div>

	{#if error}<p
			class={styles.error}
			role="alert"
		>
			{error}
		</p>{/if}
</Modal>
