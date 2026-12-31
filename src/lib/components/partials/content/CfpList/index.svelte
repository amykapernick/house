<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { format } from 'date-fns';
	import Card from '$parts/Card/index.svelte';
	import Pill from '$parts/Pill/index.svelte';
	import { DATE_FORMATS } from '$utils/dateFormats';
	import { addCfpToEvents, closingSoon, fetchCfps, formatRange } from '$utils/cfps';
	import type { Cfp } from '$types/generated';
	import styles from './index.module.css';

	// The calls for proposals in the latest speaking digest, above the digest itself. "Add to events"
	// puts one in the Notion events database. Nothing else is saved, so one that isn't added just
	// drops off once it closes or the digest stops listing it.

	let cfps = $state<Cfp[]>([]);
	let loaded = $state(false);
	let busy = $state<string | null>(null);
	let notice = $state(``);
	let noticeElement = $state<HTMLParagraphElement>();

	const today = format(new Date(), DATE_FORMATS.iso);

	onMount(() => {
		fetchCfps({ onStale: (fresh) => (cfps = fresh) }).then((fresh) => {
			cfps = fresh;
			loaded = true;
		});
	});

	async function add(cfp: Cfp) {
		busy = cfp.id;
		notice = ``;
		const { cfp: saved, message } = await addCfpToEvents(cfp.cfpUrl);
		busy = null;

		if (saved) {
			cfps = cfps.map((item) => (item.id === saved.id ? saved : item));
			notice = `Added ${cfp.name} to your events.`;
		}
		else {
			notice = message ?? `Couldn't save. Try again.`;
		}

		// The button that was pressed is gone once it's added, so focus moves to the message saying what happened.
		await tick();
		noticeElement?.focus();
	}
</script>

{#if loaded && cfps.length}
	<section
		class={styles.cfps}
		aria-labelledby="cfps-heading"
	>
		<h2 id="cfps-heading">Calls for proposals</h2>
		<p>From the latest digest. Add the ones you're interested in to your events, where they go in with the CfP status "Not Started".</p>
		<p
			role="status"
			tabindex="-1"
			bind:this={noticeElement}
			class={styles.notice}
		>{notice}</p>
		<ul class={styles.list}>
			{#each cfps as cfp, index (cfp.id)}
				{@const soon = closingSoon(cfp.cfpCloses, today)}
				{@const cfpDates = formatRange(cfp.cfpOpens, cfp.cfpCloses, `Closes`)}
				{@const eventDates = formatRange(cfp.eventStarts, cfp.eventEnds, `Ends`)}
				<li>
					<Card>
						<article
							class={styles.cfp}
							aria-labelledby="cfp-{index}"
						>
							<h3 id="cfp-{index}"><a
									href={cfp.cfpUrl}
									rel="external noopener">{cfp.name}<span class="sr-only"> (call for proposals)</span></a
								></h3>
							{#if soon || !cfp.confirmed || cfp.inEvents}
								<div class={styles.pills}>
									{#if soon}<Pill status="warning">{soon}</Pill>{/if}
									{#if !cfp.confirmed}<Pill status="info">Dates not confirmed</Pill>{/if}
									{#if cfp.inEvents}<Pill status="success">In your events</Pill>{/if}
								</div>
							{/if}
							<dl>
								{#if cfpDates}<dt>CfP</dt><dd>{cfpDates}</dd>{/if}
								{#if eventDates}<dt>Event</dt><dd>{eventDates}</dd>{/if}
								{#if cfp.location}<dt>Where</dt><dd>{cfp.location}</dd>{/if}
								{#if cfp.travel}<dt>Travel</dt><dd>{cfp.travel}</dd>{/if}
							</dl>
							{#if !cfp.inEvents}
								<button
									type="button"
									disabled={busy === cfp.id}
									onclick={() => add(cfp)}>Add to events<span class="sr-only"> ({cfp.name})</span></button
								>
							{/if}
						</article>
					</Card>
				</li>
			{/each}
		</ul>
	</section>
{/if}
