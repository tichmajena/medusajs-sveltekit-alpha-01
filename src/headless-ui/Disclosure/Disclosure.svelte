<script lang="ts">
	import { setContext } from 'svelte';

	const { defaultOpen = false, as = 'div', id, children } = $props();

	type DisclosureState = {
		open: boolean;
		buttonElement: HTMLButtonElement | null;
		panelElement: HTMLElement | null;
		buttonId: string | null;
		panelId: string | null;
	};

	const state = $state<DisclosureState>({
		open: defaultOpen,
		buttonElement: null,
		panelElement: null,
		buttonId: null,
		panelId: null
	});

	function toggle() {
		state.open = !state.open;
	}

	function close(focusable?: HTMLElement | { current?: HTMLElement | null }) {
		state.open = false;
		const ownerDocument = document;
		if (!ownerDocument) return;
		if (!state.buttonId) return;

		let restoreElement: HTMLElement | null = null;
		if (!focusable)
			restoreElement = ownerDocument.getElementById(state.buttonId) as HTMLElement | null;
		else if ('current' in focusable && focusable.current instanceof HTMLElement)
			restoreElement = focusable.current;
		else if (focusable instanceof HTMLElement) restoreElement = focusable;
		else restoreElement = ownerDocument.getElementById(state.buttonId) as HTMLElement | null;

		restoreElement?.focus();
	}

	function setButtonId(buttonId: string | null) {
		state.buttonId = buttonId;
	}
	function setPanelId(panelId: string | null) {
		state.panelId = panelId;
	}
	function setButtonElement(el: HTMLButtonElement | null) {
		state.buttonElement = el;
	}
	function setPanelElement(el: HTMLElement | null) {
		state.panelElement = el;
	}

	// A place where Disclosure.Panel writes its panel id so Disclosure.Button can detect if
	// it's inside the panel; we expose it via context too.
	let panelContext: string | null = null;

	// Create and set a context for children to interact with the disclosure
	const disclosureApi = {
		state,
		toggle,
		close,
		setButtonId,
		setPanelId,
		setButtonElement,
		setPanelElement,
		panelContext
	} as const;

	setContext('disclosure', disclosureApi);

	const open = $derived(state.open);
</script>

<svelte:element this={as} {id}>
	{@render children?.({ open, close })}
</svelte:element>

<style>
	/* Minimal default styles */
</style>
