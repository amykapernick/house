<script lang="ts">
	import Card from '$parts/Card/index.svelte';
	import Pill from '$parts/Pill/index.svelte';
	import { describeFeed, describeMoisture, describeWhen, labelFor, PLANTING_STATUSES, SUN_LEVELS } from '$utils/garden';
	import type { GardenPot } from '$types/generated';
	import styles from './index.module.css';

	let {
		pot,
		onEdit,
		onLog,
		headingLevel = 3,
	}: {
		pot: GardenPot;
		onEdit: () => void;
		onLog: (type: string) => void;
		/** 4 under a group's heading. */
		headingLevel?: 3 | 4;
	} = $props();

	const statusPill = { struggling: `warning`, dead: `error` } as const;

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
			<svelte:element
				this={`h${headingLevel}`}
				id={headingId}>{pot.name}</svelte:element
			>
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

		{#if pot.plants.length}
			<ul class={styles.plants}>
				{#each pot.plants as plant (plant.id)}
					<li>
						<span class={styles.plantName}>
							{plant.name}
							{#if plant.status !== `growing`}<Pill status={statusPill[plant.status as keyof typeof statusPill]}>{labelFor(PLANTING_STATUSES, plant.status)}</Pill>{/if}
						</span>
						{#if plant.notes}<span class={styles.muted}>{plant.notes}</span>{/if}
						{#each plant.advice as advice (advice)}<span class={styles.advice}>{advice}</span>{/each}
					</li>
				{/each}
			</ul>
		{:else}
			<p>Nothing planted</p>
		{/if}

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
