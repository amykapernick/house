<script lang="ts">
	import { untrack } from 'svelte';
	import Modal from '$parts/Modal/index.svelte';
	import type { ModalAction } from '$parts/Modal/index.svelte';
	import Select from '$parts/Select/index.svelte';
	import PillCheckbox from '$parts/PillCheckbox/index.svelte';
	import { gardenMutation, PLANT_KINDS, splitList, SUMMER_SUN_LEVELS, SUN_HINT, SUN_LEVELS, toNumber, WATER_NEEDS } from '$utils/garden';
	import { MONTHS } from '$utils/gifts';
	import type { GardenPlant } from '$types/generated';
	import styles from '../form.module.css';

	let {
		open = $bindable(false),
		plant,
		onSaved,
	}: {
		open?: boolean;
		plant: GardenPlant | null;
		onSaved: () => void;
	} = $props();

	let form = $state({ name: ``, botanicalName: ``, kind: `native`, water: ``, sun: ``, summerSun: ``, lowPhosphorus: false, feedWith: ``, notes: ``, image: ``, imageCredit: ``, imagePage: `` });
	let feedWeeks = $state<string | number | null>(``);
	let months = $state<number[]>([]);
	let goodWith = $state(``);
	let avoidWith = $state(``);
	let saving = $state(false);
	let error = $state(``);

	const snapshot = () => JSON.stringify([form, String(feedWeeks ?? ``), months, goodWith, avoidWith]);
	let initial = $state(``);
	let unsaved = $derived(open && snapshot() !== initial);

	$effect(() => {
		if (!open) return;
		form = {
			name: plant?.name ?? ``,
			botanicalName: plant?.botanicalName ?? ``,
			kind: plant?.kind ?? `native`,
			water: plant?.water ?? ``,
			sun: plant?.sun ?? ``,
			summerSun: plant?.summerSun ?? ``,
			lowPhosphorus: plant?.lowPhosphorus ?? false,
			feedWith: plant?.feedWith ?? ``,
			notes: plant?.notes ?? ``,
			image: plant?.image?.url ?? ``,
			imageCredit: plant?.image?.credit ?? ``,
			imagePage: plant?.image?.page ?? ``,
		};
		feedWeeks = plant?.feedWeeks ?? ``;
		months = [...(plant?.plantMonths ?? [])];
		goodWith = plant?.goodWith.join(`, `) ?? ``;
		avoidWith = plant?.avoidWith.join(`, `) ?? ``;
		error = ``;
		initial = untrack(snapshot);
	});

	function toggleMonth(month: number) {
		months = (months.includes(month) ? months.filter((entry) => entry !== month) : [...months, month]).sort((a, b) => a - b);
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

	function save() {
		const weeks = toNumber(feedWeeks);
		return run(`saveGardenPlant`, `$id: ID, $input: GardenPlantInput!`, `id: $id, input: $input`, {
			id: plant?.id ?? null,
			input: {
				...form,
				summerSun: form.summerSun || null,
				// Not edited here, so sent back as they are.
				sources: (plant?.sources ?? []).map(({ title, url }) => ({ title, url })),
				feedWeeks: weeks === null ? null : Math.round(weeks),
				plantMonths: months,
				goodWith: splitList(goodWith),
				avoidWith: splitList(avoidWith),
			},
		});
	}

	function remove() {
		if (!plant || !confirm(`Delete ${plant.name}? It'll come out of any pots it's in.`)) return;
		run(`deleteGardenPlant`, `$id: ID!`, `id: $id`, { id: plant.id });
	}

	let actions: ModalAction[] = $derived([
		...(plant ? [{ label: `Delete`, onclick: remove, variant: `danger`, style: `secondary`, disabled: saving } as ModalAction] : []),
		{ label: `Cancel`, cancel: true, onclick: () => (open = false), style: `secondary`, disabled: saving },
		{ label: saving ? `Saving…` : `Save`, onclick: save, variant: `success`, disabled: !form.name.trim() || saving },
	]);
</script>

<Modal
	bind:open
	{unsaved}
	title={plant ? `Edit ${plant.name}` : `Add a plant`}
	{actions}
>
	<div class={styles.fields}>
		<label for="plant-name">Name</label>
		<input
			id="plant-name"
			type="text"
			bind:value={form.name}
			required
		/>

		<label for="plant-botanical">Botanical name</label>
		<input
			id="plant-botanical"
			type="text"
			bind:value={form.botanicalName}
		/>

		<Select
			id="plant-kind"
			label="Kind"
			bind:value={form.kind}
			options={PLANT_KINDS}
		/>

		<Select
			id="plant-water"
			label="Water needs"
			bind:value={form.water}
			options={WATER_NEEDS}
		/>

		<p
			class={styles.hint}
			id="plant-sun-hint"
		>
			{SUN_HINT}
		</p>
		<Select
			id="plant-sun"
			label="Sun"
			bind:value={form.sun}
			options={SUN_LEVELS}
			aria-describedby="plant-sun-hint"
		/>
		<Select
			id="plant-summer-sun"
			label="Sun in summer (November to March)"
			bind:value={form.summerSun}
			options={SUMMER_SUN_LEVELS}
		/>

		<label for="plant-feed-weeks">Feed every (weeks)</label>
		<input
			id="plant-feed-weeks"
			type="number"
			inputmode="numeric"
			min="1"
			step="1"
			bind:value={feedWeeks}
		/>

		<label for="plant-feed-with">Feed with</label>
		<input
			id="plant-feed-with"
			type="text"
			bind:value={form.feedWith}
		/>

		<div class={styles.check}>
			<input
				id="plant-phosphorus"
				type="checkbox"
				bind:checked={form.lowPhosphorus}
			/>
			<label for="plant-phosphorus">Low-phosphorus fertiliser only</label>
		</div>

		<fieldset class={styles.pills}>
			<legend>When to plant</legend>
			{#each MONTHS as month, index (month)}
				<PillCheckbox
					id="plant-month-{index + 1}"
					label={month}
					checked={months.includes(index + 1)}
					onchange={() => toggleMonth(index + 1)}
				/>
			{/each}
		</fieldset>

		<p
			class={styles.hint}
			id="plant-list-hint"
		>
			Plant names with commas between them. A pot warns you when it has two that should be kept apart.
		</p>
		<label for="plant-good">Grows well with</label>
		<input
			id="plant-good"
			type="text"
			aria-describedby="plant-list-hint"
			bind:value={goodWith}
		/>
		<label for="plant-avoid">Keep away from</label>
		<input
			id="plant-avoid"
			type="text"
			aria-describedby="plant-list-hint"
			bind:value={avoidWith}
		/>

		<label for="plant-notes">Notes</label>
		<textarea
			id="plant-notes"
			rows="2"
			bind:value={form.notes}
		></textarea>

		<details class={styles.details}>
			<summary>Photo</summary>
			<div class={styles.fields}>
				<p
					class={styles.hint}
					id="plant-photo-hint"
				>
					A web address starting with https, such as a photo from Wikimedia Commons, with the credit its licence asks for.
				</p>
				<label for="plant-image">Photo address</label>
				<input
					id="plant-image"
					type="url"
					aria-describedby="plant-photo-hint"
					bind:value={form.image}
				/>
				<label for="plant-image-credit">Credit</label>
				<input
					id="plant-image-credit"
					type="text"
					bind:value={form.imageCredit}
				/>
				<label for="plant-image-page">Photo's page</label>
				<input
					id="plant-image-page"
					type="url"
					bind:value={form.imagePage}
				/>
			</div>
		</details>
	</div>

	{#if error}<p
			class={styles.error}
			role="alert"
		>
			{error}
		</p>{/if}
</Modal>
