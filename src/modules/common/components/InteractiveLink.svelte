<script lang="ts">
	import ArrowUpRightMini from '@medusa/icons/arrow-up-right-mini.svelte';
	import Text from '@medusa/ui/text.svelte';
	import LocalizedClientLink from './LocalizedClientLink.svelte';

	type InteractiveLinkProps = {
		href: string;
		children?: any;
		onClick?: () => void;
	};

	const { href, children, onClick, ...props }: InteractiveLinkProps = $props();
</script>

<LocalizedClientLink class="group flex items-center gap-x-1" {href} {onClick} {...props}>
	<Text as="span" class="text-ui-fg-interactive">{@render children()}</Text>
	<ArrowUpRightMini
		class="duration-150 ease-in-out group-hover:rotate-45"
		color="var(--fg-interactive)"
	/>
</LocalizedClientLink>
