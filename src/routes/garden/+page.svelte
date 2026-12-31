<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { isAuthenticated } from '$lib/auth';
	import { describeLog, describeWhen, fetchGarden, gardenMutation, groupPots, needsAttention, taskLogType } from '$utils/garden';
	import { getPageTitle } from '$utils/pageTitle';
	import Title from '$parts/Title/index.svelte';
	import Tabs from '$parts/Tabs/index.svelte';
	import Card from '$parts/Card/index.svelte';
	import Skeleton from '$parts/Skeleton/index.svelte';
	import EmptyState from '$parts/EmptyState/index.svelte';
	import PotCard from '$partials/garden/PotCard/index.svelte';
	import PlantCard from '$partials/garden/PlantCard/index.svelte';
	import PotModal from '$partials/garden/PotModal/index.svelte';
	import PlantModal from '$partials/garden/PlantModal/index.svelte';
	import LogModal from '$partials/garden/LogModal/index.svelte';
	import GroupModal from '$partials/garden/GroupModal/index.svelte';
	import type { Garden, GardenGroup, GardenLog, GardenPlant, GardenPot } from '$types/generated';
	import styles from './+page.module.css';

	const tabs = [
		{ id: `pots`, label: `Pots` },
		{ id: `plants`, label: `Plants` },
		{ id: `history`, label: `History` },
	];

	let garden = $state<Garden | null>(null);
	let loading = $state(true);
	let notice = $state(``);
	let activeTab = $state(tabs[0].id);

	$effect(() => {
		const hash = page.url.hash.slice(1);
		if (hash && tabs.some((tab) => tab.id === hash)) activeTab = hash;
	});

	function setActiveTab(id: string) {
		activeTab = id;
		// eslint-disable-next-line svelte/no-navigation-without-resolve -- resolve() is used; the rule can't trace it through the hash concatenation
		goto(`${resolve(`/garden`)}#${id}`, { replaceState: true, noScroll: true, keepFocus: true });
	}

	function handle(data: Garden | null) {
		garden = data;
		loading = false;
	}

	function load(skipCache = false) {
		fetchGarden({ onStale: skipCache ? undefined : handle, skipCache }).then(handle);
	}

	$effect(() => {
		if ($isAuthenticated) untrack(() => load());
	});

	function afterSave() {
		notice = ``;
		load(true);
	}

	// Pots needing water or a feed go first.
	let pots = $derived([...(garden?.pots ?? [])].sort((a, b) => Number(needsAttention(b)) - Number(needsAttention(a))));
	let sections = $derived(groupPots(pots, garden?.groups ?? []));
	let grouped = $derived(Boolean(garden?.groups.length));

	let groupOpen = $state(false);
	let editingGroup = $state<GardenGroup | null>(null);

	function openGroup(group: GardenGroup | null) {
		editingGroup = group;
		groupOpen = true;
	}

	let potOpen = $state(false);
	let editingPot = $state<GardenPot | null>(null);

	function openPot(pot: GardenPot | null) {
		editingPot = pot;
		potOpen = true;
	}

	let plantOpen = $state(false);
	let editingPlant = $state<GardenPlant | null>(null);

	function openPlant(plant: GardenPlant | null) {
		editingPlant = plant;
		plantOpen = true;
	}

	let logOpen = $state(false);
	let logType = $state(`moisture`);
	let logPotIds = $state<string[]>([]);

	function openLog(type: string, potIds: string[] = []) {
		logType = type;
		logPotIds = potIds;
		logOpen = true;
	}

	async function deleteLog(log: GardenLog) {
		if (!confirm(`Delete "${describeLog(log)}" for ${log.name}?`)) return;
		const result = await gardenMutation(`deleteGardenLog`, `$id: ID!`, `id: $id`, { id: log.id });
		afterSave();
		notice = result.success ? `` : result.message ?? ``;
	}
</script>

<svelte:head>
	<title>{getPageTitle(`Garden`)}</title>
	<meta
		name="description"
		content="What's planted where, when it was watered and fed, and what needs doing"
	/>
</svelte:head>

<Title>Garden</Title>

{#if loading}
	<Skeleton rows={3} />
{:else if !garden}
	<EmptyState
		title="Couldn't load the garden"
		message="Try again in a moment."
	/>
{:else}
	<section
		class={styles.tasks}
		aria-labelledby="tasks-heading"
	>
		<h2 id="tasks-heading">To do</h2>
		{#if garden.tasks.length}
			<ul>
				{#each garden.tasks as task (task.id)}
					{@const logType = taskLogType(task.kind)}
					<li>
						<span>
							<strong>{task.title}</strong>
							{#if task.detail}<span class={styles.muted}>{task.detail}</span>{/if}
						</span>
						{#if logType}
							<button
								type="button"
								onclick={() => openLog(logType, task.potIds)}
								>Log it<span class="sr-only">: {task.title}</span></button
							>
						{/if}
					</li>
				{/each}
			</ul>
		{:else}
			<p>Nothing needs doing right now.</p>
		{/if}
	</section>

	<section
		class={styles.zones}
		aria-labelledby="zones-heading"
	>
		<h2 id="zones-heading">Watering</h2>
		{#if !garden.homeAssistantAvailable}
			<p role="status">Home Assistant isn't reachable right now, so the latest runs may be missing.</p>
		{/if}
		{#if garden.schedule}<p>{garden.schedule}</p>{/if}
		{#if garden.rain !== null}<p class={styles.muted}>{garden.rain} mm of rain in the last 24 hours</p>{/if}
		<div class={styles.grid}>
			{#each garden.zones as zone (zone.id)}
				<Card>
					<h3>{zone.name}</h3>
					<p>
						{#if zone.watering}
							Watering now
						{:else if zone.lastWatered}
							{describeWhen(zone.lastWatered)}{#if zone.lastMinutes}, for {zone.lastMinutes} min{/if}
						{:else}
							No runs recorded yet
						{/if}
					</p>
					<p class={styles.muted}>{zone.pots.length ? zone.pots.join(`, `) : `No pots on this zone yet`}</p>
				</Card>
			{/each}
		</div>
	</section>

	{#if notice}<p role="status">{notice}</p>{/if}

	<Tabs
		{tabs}
		active={activeTab}
		onSelect={setActiveTab}
	/>

	{#if activeTab === `pots`}
		<div
			id="panel-pots"
			role="tabpanel"
			aria-labelledby="tab-pots"
			tabindex="0"
			class={styles.panel}
		>
			<div class={styles.toolbar}>
				<button
					type="button"
					onclick={() => openPot(null)}>Add a pot or bed</button
				>
				<button
					type="button"
					onclick={() => openGroup(null)}>Add a group</button
				>
				<button
					type="button"
					onclick={() => openLog(`moisture`)}
					disabled={!pots.length}>Log for several</button
				>
			</div>
			{#if pots.length || grouped}
				{#each sections as section (section.group?.id ?? `ungrouped`)}
					{#if section.group}
						{@const group = section.group}
						<section
							class={styles.group}
							aria-labelledby="group-{group.id}"
						>
							<header>
								<h3 id="group-{group.id}">{group.name}</h3>
								<button
									type="button"
									onclick={() => openGroup(group)}>Edit<span class="sr-only"> the {group.name} group</span></button
								>
							</header>
							{#if group.notes}<p class={styles.muted}>{group.notes}</p>{/if}
							{@render potGrid(section.pots, `No pots in this group yet. Pick it in a pot's form to add one.`)}
						</section>
					{:else}
						<section
							class={styles.group}
							aria-labelledby={grouped ? `group-other` : undefined}
						>
							{#if grouped}<h3 id="group-other">Other pots</h3>{/if}
							{@render potGrid(section.pots, ``)}
						</section>
					{/if}
				{/each}
			{:else}
				<EmptyState
					title="No pots yet"
					message="Add your plants first, then the pots and beds they're in."
				/>
			{/if}
		</div>
	{/if}

	{#if activeTab === `plants`}
		<div
			id="panel-plants"
			role="tabpanel"
			aria-labelledby="tab-plants"
			tabindex="0"
			class={styles.panel}
		>
			<div class={styles.toolbar}>
				<button
					type="button"
					onclick={() => openPlant(null)}>Add a plant</button
				>
			</div>
			{#if garden.plants.length}
				<div class={styles.grid}>
					{#each garden.plants as plant (plant.id)}
						<PlantCard
							{plant}
							onEdit={() => openPlant(plant)}
						/>
					{/each}
				</div>
			{:else}
				<EmptyState
					title="No plants yet"
					message="Add each kind of plant once, with what it needs."
				/>
			{/if}
		</div>
	{/if}

	{#if activeTab === `history`}
		<div
			id="panel-history"
			role="tabpanel"
			aria-labelledby="tab-history"
			tabindex="0"
			class={styles.panel}
		>
			{#if garden.log.length}
				<ul class={styles.log}>
					{#each garden.log as log (log.id)}
						<li>
							<span><strong>{log.name}</strong>: {describeLog(log)}{#if log.notes}. {log.notes}{/if}</span>
							<time datetime={log.at}>{describeWhen(log.at)}</time>
							{#if log.source === `manual`}
								<button
									type="button"
									onclick={() => deleteLog(log)}
									>Delete<span class="sr-only"> {describeLog(log)} for {log.name}, {describeWhen(log.at)}</span></button
								>
							{/if}
						</li>
					{/each}
				</ul>
			{:else}
				<EmptyState
					title="Nothing logged yet"
					message="Tap runs, readings and feeds show up here."
				/>
			{/if}
		</div>
	{/if}

	<PotModal
		bind:open={potOpen}
		pot={editingPot}
		plants={garden.plants}
		zones={garden.zones}
		groups={garden.groups}
		onSaved={afterSave}
	/>
	<GroupModal
		bind:open={groupOpen}
		group={editingGroup}
		onSaved={afterSave}
	/>
	<PlantModal
		bind:open={plantOpen}
		plant={editingPlant}
		onSaved={afterSave}
	/>
	<LogModal
		bind:open={logOpen}
		type={logType}
		potIds={logPotIds}
		pots={garden.pots}
		onSaved={afterSave}
	/>
{/if}

{#snippet potGrid(entries: GardenPot[], empty: string)}
	{#if entries.length}
		<div class={styles.grid}>
			{#each entries as pot (pot.id)}
				<PotCard
					{pot}
					headingLevel={grouped ? 4 : 3}
					onEdit={() => openPot(pot)}
					onLog={(type) => openLog(type, [pot.id])}
				/>
			{/each}
		</div>
	{:else if empty}
		<p class={styles.muted}>{empty}</p>
	{/if}
{/snippet}
