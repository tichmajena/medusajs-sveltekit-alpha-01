<script lang="ts">
	import AddAddress from './AddAddress.svelte';
	import EditAddress from './EditAddress.svelte';
	import type { HttpTypes } from '@medusajs/types';

	const { customer, region }: { customer: HttpTypes.StoreCustomer; region: HttpTypes.StoreRegion } =
		$props();
</script>

<div class="w-full">
	<div class="mt-4 grid flex-1 grid-cols-1 gap-4 lg:grid-cols-2">
		<AddAddress {region} />
		{#each customer.addresses as address (address.id)}
			<EditAddress {region} {address} />
		{/each}
	</div>
</div>
