<script module lang="ts">
	// local helper
	export function clx(...parts: Array<string | false | undefined | null>) {
		return parts
			.flatMap((p) => (Array.isArray(p) ? p : [p]))
			.filter(Boolean)
			.join(' ');
	}
</script>

<script lang="ts">
	import ChevronUpDown from '@medusa/icons/chevron-down.svelte';

	let {
		placeholder = 'Select...',
		defaultValue = undefined,
		class: className = '',
		children,
		...rest
	} = $props();

	let selectRef: HTMLSelectElement | null = null;

	// value state; initialize from defaultValue or empty string
	let value = $state(defaultValue ?? '');

	const isPlaceholder = $derived(() => value === '' || value == null);

	export function focus() {
		selectRef?.focus();
	}
</script>

<div>
	<div
		tabindex="-1"
		onfocus={() => selectRef?.focus()}
		onblur={() => selectRef?.blur()}
		class={clx(
			'text-base-regular border-ui-border-base bg-ui-bg-subtle hover:bg-ui-bg-field-hover relative flex items-center rounded-md border',
			className,
			isPlaceholder ? 'text-ui-fg-muted' : ''
		)}
	>
		<select
			bind:this={selectRef}
			bind:value
			class="flex-1 appearance-none border-none bg-transparent px-4 py-2.5 transition-colors duration-150 outline-none"
			{...rest}
		>
			<option disabled value="">{placeholder}</option>
			{@render children?.()}
		</select>

		<span class="pointer-events-none absolute inset-y-0 right-4 flex items-center">
			<ChevronUpDown />
		</span>
	</div>
</div>
