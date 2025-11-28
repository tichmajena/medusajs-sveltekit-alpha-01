<script module lang="ts">
	// small runtime class-joiner exported for reuse
	export function clx(...parts: Array<string | false | undefined | null>) {
		return parts
			.flatMap((p) => (Array.isArray(p) ? p : [p]))
			.filter(Boolean)
			.join(' ');
	}

	export const labelVariants = {
		base: 'font-sans',
		size: {
			xsmall: 'txt-compact-xsmall',
			small: 'txt-compact-small',
			base: 'txt-compact-medium',
			large: 'txt-compact-large'
		},
		weight: {
			regular: 'font-normal',
			plus: 'font-medium'
		},
		defaultVariants: {
			size: 'base',
			weight: 'regular'
		}
	} as const;

	export function getLabelClasses({ size = 'base', weight = 'regular', className = '' } = {}) {
		const base = labelVariants.base;
		const sizeCls = labelVariants.size[size] ?? labelVariants.size.base;
		const weightCls = labelVariants.weight[weight] ?? labelVariants.weight.regular;
		return clx(base, sizeCls, weightCls, className);
	}
</script>

<script lang="ts" runes>
	// props
	let {
		size = 'base',
		weight = 'regular',
		class: className = '',
		as = 'label',
		children,
		...rest
	} = $props();
</script>

<svelte:element this={as} {...rest} class={getLabelClasses({ size, weight, className })}>
	{@render children?.()}
</svelte:element>
