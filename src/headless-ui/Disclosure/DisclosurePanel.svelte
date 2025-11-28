<script lang="ts">
	import { getContext, setContext } from 'svelte';
	import { onMount, onDestroy } from 'svelte';
	import { fade } from 'svelte/transition';

	const {
		id: _id,
		transition: _transition = false,
		as: _as = 'div',
		staticRender: _staticRender = false,
		children
	} = $props();
	const id: string = _id ?? `headlessui-disclosure-panel-${Math.random().toString(36).slice(2, 9)}`;
	let transition = _transition;
	let as: string = _as;
	let staticRender = _staticRender;

	const disclosure = getContext('disclosure');
	if (!disclosure) {
		throw new Error(`<Disclosure.Panel> is missing a parent <Disclosure>`);
	}

	const disclosureState = disclosure.state;

	// id is computed above (const) — no runtime reassignment required

	let el = $state<HTMLElement | null>(null);

	// Provide the panel id as a context so children inside the panel can discover that they are "within a panel".
	setContext('disclosure-panel', id);

	onMount(() => {
		disclosure.setPanelId(id);
		disclosure.setPanelElement(el);

		return () => {
			disclosure.setPanelId(null);
			disclosure.setPanelElement(null);
		};
	});

	const visible = $derived(disclosureState.open);
</script>

{#if visible || staticRender}
	<svelte:element
		this={as}
		{id}
		bind:this={el}
		aria-hidden={!visible}
		in:fade={transition ? {} : undefined}
		out:fade={transition ? {} : undefined}
	>
		{@render children?.({ open: visible, close: disclosure.close })}
	</svelte:element>
{/if}

<style>
	/* Consumers control the panel presentation; we set minimal defaults */
</style>
