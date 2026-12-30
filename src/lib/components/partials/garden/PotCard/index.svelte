<script lang="ts">
	import Card from '$parts/Card/index.svelte';
	import Pill from '$parts/Pill/index.svelte';
	import { describeFeed, describeMoisture, describeWhen, labelFor, SUN_LEVELS } from '$utils/garden';
	import type { GardenPot } from '$types/generated';
	import styles from './index.module.css';

	let {
		pot,
		onEdit,
		onLog,
	}: {
		pot: GardenPot;
		onEdit: () => void;
		onLog: (type: string) => void;
	} = $props();

	let headingId = $derived(`pot-${pot.id}`);
	let feed = $derived(describeFeed(pot.feed));
	let details = $derived([pot.location, pot.size, labelFor(SUN_LEVELS, pot.sun), pot.zoneName ?? `Watered by hand`].filter(Boolean).join(` · `));
</script>

<Card>
	<section
		class={styles.pot}
		aria-labelledby={headingId}
	>
		<header>
			<h3 id={headingId}>{pot.name}</h3>
			<button
				type="button"
				onclick={onEdit}>Edit<span class="sr-only"> {pot.name}</span></button
			>
		</header>
		<p class={styles.muted}>{details}</p>

		{#if pot.needsWater || feed}
			<div class={styles.pills}>
				{#if pot.needsWater}<Pill status="error">Needs water</Pill>{/if}
				{#if feed}<Pill status={pot.feed?.status === `due` ? `warning` : `info`}>{feed}</Pill>{/if}
			</div>
		{/if}

		<p>{pot.plants.length ? pot.plants.map((plant) => plant.name).join(`, `) : `Nothing planted`}</p>

		<dl>
			<dt>Watered</dt>
			<dd>{pot.lastWatered ? describeWhen(pot.lastWatered) : `Nothing logged`}</dd>
			<dt>Moisture</dt>
			<dd>
				{#if pot.moisture}
					{describeMoisture(pot.moisture)}, {describeWhen(pot.moisture.at)}{#if pot.moisture.wateredSince}, watered since{/if}
				{:else}
					No reading yet
				{/if}
			</dd>
			{#if pot.feed}
				<dt>Feed</dt>
				<dd>Every {pot.feed.weeks === 1 ? `week` : `${pot.feed.weeks} weeks`}{#if pot.feed.with}, {pot.feed.with}{/if}</dd>
			{/if}
		</dl>

		{#if pot.warnings.length}
			<ul class={styles.warnings}>
				{#each pot.warnings as warning (warning)}<li>{warning}</li>{/each}
			</ul>
		{/if}
		{#if pot.notes}<p class={styles.muted}>{pot.notes}</p>{/if}

		<div class={styles.actions}>
			<button
				type="button"
				onclick={() => onLog(`moisture`)}>Moisture<span class="sr-only"> reading for {pot.name}</span></button
			>
			<button
				type="button"
				onclick={() => onLog(`water`)}>Watered<span class="sr-only"> {pot.name}</span></button
			>
			<button
				type="button"
				onclick={() => onLog(`feed`)}>Fed<span class="sr-only"> {pot.name}</span></button
			>
		</div>
	</section>
</Card>
