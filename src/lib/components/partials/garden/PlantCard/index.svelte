<script lang="ts">
	import Card from '$parts/Card/index.svelte';
	import Pill from '$parts/Pill/index.svelte';
	import { labelFor, PLANT_KINDS, SUN_LEVELS } from '$utils/garden';
	import { MONTHS } from '$utils/gifts';
	import type { GardenPlant } from '$types/generated';
	import styles from './index.module.css';

	let { plant, onEdit }: { plant: GardenPlant; onEdit: () => void } = $props();

	let headingId = $derived(`plant-${plant.id}`);

	let facts = $derived([
		[`Water`, plant.water ? `${plant.water.charAt(0).toUpperCase()}${plant.water.slice(1)}` : ``],
		[`Sun`, plant.sun ? labelFor(SUN_LEVELS, plant.sun) : ``],
		[`Feed`, [plant.feedWeeks ? `Every ${plant.feedWeeks === 1 ? `week` : `${plant.feedWeeks} weeks`}` : ``, plant.feedWith].filter(Boolean).join(`, `)],
		[`Plant in`, plant.plantMonths.map((month) => MONTHS[month - 1].slice(0, 3)).join(`, `)],
		[`Good with`, plant.goodWith.join(`, `)],
		[`Keep away from`, plant.avoidWith.join(`, `)],
		[`Growing in`, plant.pots.join(`, `)],
	].filter(([, value]) => value));
</script>

<Card>
	<section
		class={styles.plant}
		aria-labelledby={headingId}
	>
		<header>
			<h3 id={headingId}>{plant.name}</h3>
			<button
				type="button"
				onclick={onEdit}>Edit<span class="sr-only"> {plant.name}</span></button
			>
		</header>
		{#if plant.botanicalName}<p><i>{plant.botanicalName}</i></p>{/if}
		<div class={styles.pills}>
			<Pill>{labelFor(PLANT_KINDS, plant.kind)}</Pill>
			{#if plant.plantNow}<Pill status="success">Plant now</Pill>{/if}
			{#if plant.lowPhosphorus}<Pill status="warning">Low phosphorus only</Pill>{/if}
		</div>
		{#if facts.length}
			<dl>
				{#each facts as [name, value] (name)}
					<dt>{name}</dt>
					<dd>{value}</dd>
				{/each}
			</dl>
		{/if}
		{#if plant.notes}<p>{plant.notes}</p>{/if}
	</section>
</Card>
