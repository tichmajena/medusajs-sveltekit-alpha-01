<script module lang="ts">
	// Local clx utility
	export function clx(...parts: Array<string | false | undefined | null>) {
		return parts
			.flatMap((p) => (Array.isArray(p) ? p : [p]))
			.filter(Boolean)
			.join(' ');
	}

	// Color variants
	export const badgeColorVariants = {
		green:
			'bg-ui-tag-green-bg text-ui-tag-green-text [&_svg]:text-ui-tag-green-icon border-ui-tag-green-border',
		red: 'bg-ui-tag-red-bg text-ui-tag-red-text [&_svg]:text-ui-tag-red-icon border-ui-tag-red-border',
		blue: 'bg-ui-tag-blue-bg text-ui-tag-blue-text [&_svg]:text-ui-tag-blue-icon border-ui-tag-blue-border',
		orange:
			'bg-ui-tag-orange-bg text-ui-tag-orange-text [&_svg]:text-ui-tag-orange-icon border-ui-tag-orange-border',
		grey: 'bg-ui-tag-neutral-bg text-ui-tag-neutral-text [&_svg]:text-ui-tag-neutral-icon border-ui-tag-neutral-border',
		purple:
			'bg-ui-tag-purple-bg text-ui-tag-purple-text [&_svg]:text-ui-tag-purple-icon border-ui-tag-purple-border'
	};

	// Size/rounded variants
	export const badgeSizeVariants = {
		base: 'inline-flex items-center gap-x-0.5 border box-border',
		size: {
			'2xsmall': 'txt-compact-xsmall-plus h-5',
			xsmall: 'txt-compact-xsmall-plus py-px h-6',
			small: 'txt-compact-xsmall-plus py-[3px] h-7',
			base: 'txt-compact-small-plus py-[5px] h-8',
			large: 'txt-compact-medium-plus py-[7px] h-10'
		},
		rounded: {
			base: 'rounded-md',
			full: 'rounded-full'
		},
		compound: {
			'2xsmall_full': 'px-1.5',
			'2xsmall_base': 'px-1',
			xsmall_full: 'px-2',
			xsmall_base: 'px-1.5',
			small_full: 'px-2.5',
			small_base: 'px-2',
			base_full: 'px-3',
			base_base: 'px-2.5',
			large_full: 'px-3.5',
			large_base: 'px-3'
		}
	};

	// Helper to compute classes
	export function getBadgeClasses({
		color = 'grey',
		size = 'base',
		rounded = 'base',
		className = ''
	} = {}) {
		const base = badgeSizeVariants.base;
		const colorCls = badgeColorVariants[color] ?? badgeColorVariants.grey;
		const sizeCls = badgeSizeVariants.size[size] ?? badgeSizeVariants.size.base;
		const roundedCls = badgeSizeVariants.rounded[rounded] ?? badgeSizeVariants.rounded.base;
		const compoundKey = `${size}_${rounded}`;
		const compoundCls = badgeSizeVariants.compound[compoundKey] ?? '';
		return clx(base, colorCls, sizeCls, roundedCls, compoundCls, className);
	}
</script>

<script lang="ts" runes>
	// Props via runes $props
	let {
		color = 'grey',
		size = 'base',
		rounded = 'base',
		class: className = '',
		as = 'span',
		children,
		...rest
	} = $props();
</script>

<svelte:element this={as} {...rest} class={getBadgeClasses({ color, size, rounded, className })}>
	{@render children?.()}
</svelte:element>
