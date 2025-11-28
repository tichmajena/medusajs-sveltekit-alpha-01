interface VariantOptions {
	variant: string;
	size: string;
}

interface ComponentVariants {
	base: string[];
	variants: {
		variant: Record<string, string[]>;
		size: Record<string, string[]>;
	};
}

export function getVariantClasses(
	{ variant, size }: VariantOptions,
	componentVariants: ComponentVariants
): string {
	return [
		...componentVariants.base,
		...componentVariants.variants.variant[variant],
		...componentVariants.variants.size[size]
	].join(' ');
}
