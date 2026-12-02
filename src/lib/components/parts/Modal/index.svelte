<script
	module
	lang="ts"
>
	export type ModalAction = {
		label: string;
		onclick: () => void;
		variant?: 'success' | 'danger' | 'warning' | 'none';
		style?: 'primary' | 'secondary';
		disabled?: boolean;
		/** Closes without saving, so it asks first when there are unsaved changes. */
		cancel?: boolean;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import styles from './index.module.css';

	let {
		open = $bindable(false),
		title,
		children,
		actions = [],
		unsaved = false,
		class: className = '',
	}: {
		open?: boolean;
		title?: string;
		children?: Snippet;
		actions?: ModalAction[];
		/** Something's been changed and not saved: closing asks before throwing it away. */
		unsaved?: boolean;
		class?: string;
	} = $props();

	const okToClose = () => !unsaved || confirm(`Close without saving your changes?`);

	function requestClose() {
		if (okToClose()) open = false;
	}

	let dialogEl: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialogEl) return;
		if (open && !dialogEl.open) dialogEl.showModal();
		if (!open && dialogEl.open) dialogEl.close();
	});
</script>

<dialog
	class="{styles.root} {className}"
	bind:this={dialogEl}
	onclose={() => (open = false)}
	oncancel={(e) => {
		// Escape: stay open unless it's fine to lose the changes.
		if (!okToClose()) e.preventDefault();
	}}
	onclick={(e) => {
		if (e.target === dialogEl) requestClose();
	}}
>
	<button
		class={styles.close}
		onclick={requestClose}><span class="sr-only">Close</span><span aria-hidden="true">×</span></button
	>
	{#if title}<h2>{title}</h2>{/if}
	{#if children}
		<div class="content">{@render children()}</div>
	{/if}
	{#if actions.length}
		<div class={styles.actions}>
			{#each actions as action (action.label)}
				<button
					type="button"
					class={[action.style === 'secondary' && styles.secondary, action.variant && action.variant !== 'none' && styles[action.variant]].filter(Boolean).join(' ')}
					onclick={() => {
						if (action.cancel && !okToClose()) return;
						action.onclick();
					}}
					disabled={action.disabled}>{action.label}</button
				>
			{/each}
		</div>
	{/if}
</dialog>
