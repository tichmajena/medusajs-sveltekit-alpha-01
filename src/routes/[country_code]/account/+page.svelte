<script lang="ts">
	import Overview from '@modules/account/components/Overview.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Overview customer={data.customer} orders={data.orders}></Overview>
