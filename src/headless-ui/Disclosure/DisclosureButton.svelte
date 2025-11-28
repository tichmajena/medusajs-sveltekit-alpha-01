<script lang="ts">
	import { getContext } from 'svelte';
	import { onMount } from 'svelte';

	/** Props */
	const {
		id: _id,
		disabled: _disabled = false,
		autoFocus: _autoFocus = false,
		as: _as = 'button',
		children
	} = $props();
	const id: string =
		_id ?? `headlessui-disclosure-button-${Math.random().toString(36).slice(2, 9)}`;
	let disabled = _disabled;
	let autoFocus = _autoFocus;
	let as: string = _as;

	// The disclosure context is set by `Disclosure.svelte`.
	const disclosure = getContext('disclosure');
	if (!disclosure) {
		throw new Error(`<Disclosure.Button> is missing a parent <Disclosure>`);
	}

	const disclosureState = disclosure.state;
	const panelContext = getContext('disclosure-panel') as string | null;

	// Track focused/active/hover states (simple replacements for aria/focus hooks)
	let focus = $state(false);
	let hover = $state(false);
	let active = $state(false);

	let el = $state<HTMLElement | null>(null);

	const isOpen = $derived(disclosureState.open);

	// When the component mounts, register its ID and element on the disclosure context
	onMount(() => {
		// register id unless we're inside a panel
		const isWithinPanel = panelContext !== null && panelContext === disclosureState.panelId;

		if (!isWithinPanel) disclosure.setButtonId(id);
		disclosure.setButtonElement(el as HTMLButtonElement | null);

		if (autoFocus && el) el.focus();

		return () => {
			if (!isWithinPanel) disclosure.setButtonId(null);
			disclosure.setButtonElement(null);
		};
	});

	// no extra cleanup required

	function handleKeydown(event: KeyboardEvent) {
		if (disabled) return;
		if (disclosureState.panelId && panelContext === disclosureState.panelId) {
			if (!disclosureState.open) return;
			if (event.key === ' ' || event.key === 'Enter') {
				event.preventDefault();
				event.stopPropagation();
				disclosure.toggle();
				disclosureState.buttonElement?.focus();
			}
		} else {
			if (event.key === ' ' || event.key === 'Enter') {
				event.preventDefault();
				event.stopPropagation();
				disclosure.toggle();
			}
		}
	}

	function handleKeyup(event: KeyboardEvent) {
		if (event.key === ' ') event.preventDefault(); // prevent firefox click on keyup
	}

	function handleClick(event: MouseEvent) {
		if (disabled) return;
		const isWithinPanel = panelContext !== null && panelContext === disclosureState.panelId;
		if (isWithinPanel) {
			disclosure.toggle();
			disclosureState.buttonElement?.focus();
		} else {
			disclosure.toggle();
		}
	}
</script>

<svelte:element
	this={as}
	{id}
	bind:this={el}
	aria-expanded={isOpen}
	aria-controls={disclosureState.panelElement ? disclosureState.panelId : undefined}
	role={as === 'button' ? undefined : 'button'}
	disabled={disabled || undefined}
	onkeydown={handleKeydown}
	onkeyup={handleKeyup}
	onclick={handleClick}
	onfocus={() => (focus = true)}
	onblur={() => (focus = false)}
	onpointerenter={() => (hover = true)}
	onpointerleave={() => (hover = false)}
	onpointerdown={() => (active = true)}
	onpointerup={() => (active = false)}
>
	{@render children?.({
		open: isOpen,
		close: disclosure.close,
		hover,
		active,
		disabled,
		focus,
		autofocus: autoFocus
	})}
</svelte:element>

<style>
	/* Minimal default styles; let consumers control visuals */
</style>
