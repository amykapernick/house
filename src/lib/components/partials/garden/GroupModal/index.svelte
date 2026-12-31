<script lang="ts">
	import { untrack } from 'svelte';
	import Modal from '$parts/Modal/index.svelte';
	import type { ModalAction } from '$parts/Modal/index.svelte';
	import { gardenMutation } from '$utils/garden';
	import type { GardenGroup } from '$types/generated';
	import styles from '../form.module.css';

	// A group of pots looked after together. Pots join one from their own form.

	let {
		open = $bindable(false),
		group,
		onSaved,
	}: {
		open?: boolean;
		group: GardenGroup | null;
		onSaved: () => void;
	} = $props();

	let form = $state({ name: ``, notes: `` });
	let saving = $state(false);
	let error = $state(``);

	const snapshot = () => JSON.stringify(form);
	let initial = $state(``);
	let unsaved = $derived(open && snapshot() !== initial);

	$effect(() => {
		if (!open) return;
		form = { name: group?.name ?? ``, notes: group?.notes ?? `` };
		error = ``;
		initial = untrack(snapshot);
	});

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

	const save = () => run(`saveGardenGroup`, `$id: ID, $input: GardenGroupInput!`, `id: $id, input: $input`, { id: group?.id ?? null, input: form });

	function remove() {
		if (!group || !confirm(`Delete the ${group.name} group? Its pots stay, just not grouped.`)) return;
		run(`deleteGardenGroup`, `$id: ID!`, `id: $id`, { id: group.id });
	}

	let actions: ModalAction[] = $derived([
		...(group ? [{ label: `Delete`, onclick: remove, variant: `danger`, style: `secondary`, disabled: saving } as ModalAction] : []),
		{ label: `Cancel`, cancel: true, onclick: () => (open = false), style: `secondary`, disabled: saving },
		{ label: saving ? `Saving…` : `Save`, onclick: save, variant: `success`, disabled: !form.name.trim() || saving },
	]);
</script>

<Modal
	bind:open
	{unsaved}
	title={group ? `Edit ${group.name}` : `Add a group`}
	{actions}
>
	<div class={styles.fields}>
		<p
			class={styles.hint}
			id="group-hint"
		>
			Pots looked after together, like a row of veg planters. Watering and feeding them becomes one task, and you add pots to it from each pot's form.
		</p>
		<label for="group-name">Name</label>
		<input
			id="group-name"
			type="text"
			aria-describedby="group-hint"
			bind:value={form.name}
			required
		/>
		<label for="group-notes">Notes</label>
		<textarea
			id="group-notes"
			rows="3"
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
