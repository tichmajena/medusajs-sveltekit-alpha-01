<script lang="ts">
	type TextSize = 'xsmall' | 'small' | 'base' | 'large' | 'xlarge';
	type TextWeight = 'regular' | 'plus';
	type TextFamily = 'sans' | 'mono';
	type TextLeading = 'normal' | 'compact';
	type TextAs = 'p' | 'span' | 'div';

	let {
		children,
		onclick = () => {},
		onfocus = () => {},
		onblur = () => {},
		as = 'p' as TextAs,
		size = 'base' as TextSize,
		weight = 'regular' as TextWeight,
		family = 'sans' as TextFamily,
		leading = 'normal' as TextLeading,
		class: className = '',
		use = [],
		...rest
	} = $props();

	const textVariants = {
		variants: {
			size: {
				xsmall: '',
				small: '',
				base: '',
				large: '',
				xlarge: ''
			},
			weight: {
				regular: 'font-normal',
				plus: 'font-medium'
			},
			family: {
				sans: 'font-sans',
				mono: 'font-mono'
			},
			leading: {
				normal: '',
				compact: ''
			}
		},
		defaultVariants: {
			family: 'sans',
			size: 'base',
			weight: 'regular',
			leading: 'normal'
		},
		compoundVariants: [
			{ size: 'xsmall', leading: 'normal', className: 'txt-xsmall' },
			{ size: 'xsmall', leading: 'compact', className: 'txt-compact-xsmall' },
			{ size: 'small', leading: 'normal', className: 'txt-small' },
			{ size: 'small', leading: 'compact', className: 'txt-compact-small' },
			{ size: 'base', leading: 'normal', className: 'txt-medium' },
			{ size: 'base', leading: 'compact', className: 'txt-compact-medium' },
			{ size: 'large', leading: 'normal', className: 'txt-large' },
			{ size: 'large', leading: 'compact', className: 'txt-compact-large' },
			{ size: 'xlarge', leading: 'normal', className: 'txt-xlarge' },
			{ size: 'xlarge', leading: 'compact', className: 'txt-compact-xlarge' }
		]
	};

	const getTextVariants = (props) => {
		const { size, weight, family, leading } = props;
		const variant = textVariants.variants;
		const defaultVariant = textVariants.defaultVariants;
		const compoundVariants = textVariants.compoundVariants;
		let className = `${variant.family[family]} ${variant.weight[weight]}`;
		className += ` ${variant.size[size] || variant.size[defaultVariant.size]}`;
		className += ` ${variant.leading[leading] || variant.leading[defaultVariant.leading]}`;
		const compoundVariant = compoundVariants.find((v) => v.size === size && v.leading === leading);
		if (compoundVariant) {
			className += ` ${compoundVariant.className}`;
		}
		return className;
	};
</script>

<svelte:element
	this={as}
	class="{getTextVariants({ size, weight, family, leading })} {className}"
	{...rest}
	{use}
	{onclick}
	{onfocus}
	{onblur}
	{...rest}
>
	{@render children()}
</svelte:element>
