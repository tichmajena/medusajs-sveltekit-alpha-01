<script module lang="ts">
	// exported helpers for library consumers
	export function clx(...parts: Array<string | false | undefined | null>) {
		return parts
			.flatMap((p) => (Array.isArray(p) ? p : [p]))
			.filter(Boolean)
			.join(' ');
	}

	export const buttonVariants = {
		base: clx(
			'transition-fg relative inline-flex w-fit items-center justify-center overflow-hidden rounded-md outline-none',
			'disabled:bg-ui-bg-disabled disabled:border-ui-border-base disabled:text-ui-fg-disabled disabled:shadow-buttons-neutral disabled:after:hidden',
			"after:transition-fg after:absolute after:inset-0 after:content-['']"
		),
		variants: {
			variant: {
				primary: clx(
					'shadow-buttons-inverted text-ui-contrast-fg-primary bg-ui-button-inverted after:button-inverted-gradient',
					'hover:bg-ui-button-inverted-hover hover:after:button-inverted-hover-gradient',
					'active:bg-ui-button-inverted-pressed active:after:button-inverted-pressed-gradient',
					'focus-visible:!shadow-buttons-inverted-focus'
				),
				secondary: clx(
					'shadow-buttons-neutral text-ui-fg-base bg-ui-button-neutral after:button-neutral-gradient',
					'hover:bg-ui-button-neutral-hover hover:after:button-neutral-hover-gradient',
					'active:bg-ui-button-neutral-pressed active:after:button-neutral-pressed-gradient',
					'focus-visible:shadow-buttons-neutral-focus'
				),
				transparent: clx(
					'after:hidden',
					'text-ui-fg-base bg-ui-button-transparent',
					'hover:bg-ui-button-transparent-hover',
					'active:bg-ui-button-transparent-pressed',
					'focus-visible:shadow-buttons-neutral-focus focus-visible:bg-ui-bg-base',
					'disabled:!bg-transparent disabled:!shadow-none'
				),
				danger: clx(
					'shadow-buttons-colored shadow-buttons-danger text-ui-fg-on-color bg-ui-button-danger after:button-danger-gradient',
					'hover:bg-ui-button-danger-hover hover:after:button-danger-hover-gradient',
					'active:bg-ui-button-danger-pressed active:after:button-danger-pressed-gradient',
					'focus-visible:shadow-buttons-danger-focus'
				)
			},
			size: {
				small: 'txt-compact-small-plus gap-x-1.5 px-2 py-1',
				base: 'txt-compact-small-plus gap-x-1.5 px-3 py-1.5',
				large: 'txt-compact-medium-plus gap-x-1.5 px-4 py-2.5',
				xlarge: 'txt-compact-large-plus gap-x-1.5 px-5 py-3.5'
			}
		},
		defaultVariants: {
			size: 'base',
			variant: 'primary'
		}
	} as const;

	export function getButtonClasses({ variant = 'primary', size = 'base' } = {}) {
		const base = buttonVariants.base;
		const variantCls = buttonVariants.variants.variant[variant];
		const sizeCls = buttonVariants.variants.size[size];
		return clx(base, variantCls, sizeCls);
	}
</script>

<script lang="ts">
	import Spinner from '@medusa/icons/spinner.svelte';

	function clxLocal(...parts: Array<string | false | undefined | null>) {
		return parts
			.flatMap((p) => (Array.isArray(p) ? p : [p]))
			.filter(Boolean)
			.join(' ');
	}

	const buttonVariantsLocal = buttonVariants;
	function getButtonClassesLocal({ variant = 'primary', size = 'base' } = {}) {
		const base = buttonVariantsLocal.base;
		const variantCls = buttonVariantsLocal.variants.variant[variant];
		const sizeCls = buttonVariantsLocal.variants.size[size];
		return clxLocal(base, variantCls, sizeCls);
	}

	// Props via runes-style $props()
	let {
		variant = 'primary',
		size = 'base',
		class: className = '',
		as = 'button',
		isLoading = false,
		disabled = false,
		onclick = undefined,
		onfocus = undefined,
		onblur = undefined,
		use = undefined,
		// keep compatibility with converted code
		children,
		...rest
	} = $props();
</script>

<svelte:element
	this={as}
	{...rest}
	class={[getButtonClassesLocal({ variant, size }), className]}
	aria-busy={isLoading ? 'true' : undefined}
	{onclick}
	{onfocus}
	{onblur}
	{use}
	disabled={as === 'button' ? disabled || isLoading : undefined}
	aria-disabled={as !== 'button' && (disabled || isLoading) ? 'true' : undefined}
	tabindex={as !== 'button' && (disabled || isLoading) ? -1 : undefined}
>
	{#if isLoading}
		<span class="pointer-events-none">
			<div
				class={clxLocal(
					'bg-ui-bg-disabled absolute inset-0 flex items-center justify-center rounded-md'
				)}
			>
				<Spinner class="animate-spin" />
			</div>
			{@render children?.()}
		</span>
	{:else}
		{@render children?.()}
	{/if}
</svelte:element>
