<script lang="ts">
	import { page } from '$app/state';

	/**
	 * Use this component to create a Next.js `<Link />` that persists the current country code in the url,
	 * without having to explicitly pass it as a prop.
	 */
	const {
		children,
		href,
		...props
	}: {
		children?: React.ReactNode;
		href: string;
		className?: string;
		onClick?: () => void;
		passHref?: true;
		[x: string]: any;
	} = $props();
	const { country_code } = page.params;
</script>

<a href={`/${country_code}${href}`} {...props}>
	{@render children()}
</a>
