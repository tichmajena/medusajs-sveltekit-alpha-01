<script module lang="ts">
	// small class joiner used locally
	export function clx(...parts: Array<string | false | undefined | null>) {
		return parts
			.flatMap((p) => (Array.isArray(p) ? p : [p]))
			.filter(Boolean)
			.join(' ');
	}
</script>

<script lang="ts">
	import Label from '@medusa/ui/label.svelte';
	import Eye from '@modules/common/icons/eye.svelte';
	import EyeOff from '@modules/common/icons/eye-off.svelte';

	// Props + rest
	let {
		type = 'text',
		name,
		label,
		touched,
		required = false,
		topLabel,
		children,
		...rest
	} = $props();

	// refs & state
	let inputRef: HTMLInputElement | null = null;
	let showPassword = $state(false);

	// derive inputType when `type` or `showPassword` changes (runes-friendly)
	const inputType = $derived(() => {
		if (type === 'password') return showPassword ? 'text' : 'password';
		return type ?? 'text';
	});

	// API: allow parent to call focus() via component ref
	export function focus() {
		inputRef?.focus();
	}
</script>

<div class="flex w-full flex-col">
	{#if topLabel}
		<Label class="txt-compact-medium-plus mb-2">{topLabel}</Label>
	{/if}

	<div class="txt-compact-medium relative z-0 flex w-full">
		<input
			bind:this={inputRef}
			type={inputType}
			{name}
			placeholder=" "
			{required}
			class="bg-ui-bg-field focus:shadow-borders-interactive-with-active border-ui-border-base hover:bg-ui-bg-field-hover mt-0 block h-11 w-full appearance-none rounded-md border px-4 pt-4 pb-1 focus:ring-0 focus:outline-none"
			{...rest}
		/>

		<label
			for={name}
			onclick={() => inputRef?.focus()}
			class="origin-0 text-ui-fg-subtle absolute top-3 -z-1 mx-3 flex items-center justify-center px-1 transition-all duration-300"
		>
			{label}
			{#if required}
				<span class="text-rose-500">*</span>
			{/if}
		</label>

		{#if type === 'password'}
			<button
				type="button"
				onclick={() => (showPassword = !showPassword)}
				class="text-ui-fg-subtle focus:text-ui-fg-base absolute top-3 right-0 px-4 transition-all duration-150 outline-none focus:outline-none"
			>
				{#if showPassword}
					<Eye />
				{:else}
					<EyeOff />
				{/if}
			</button>
		{/if}
	</div>
</div>
