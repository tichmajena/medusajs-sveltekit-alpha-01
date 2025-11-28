<script lang="ts">
	import type { PageData } from './$types';

	let { data, params }: { data: PageData } = $props();

	// import { Metadata } from 'next';
	// import { notFound } from 'next/navigation';

	import AddressBook from '@modules/account/components/AddressBook.svelte';

	//import { headers } from 'next/headers';
	//import { getRegion } from '@lib/data/regions';
	//import { getCustomer } from '@lib/data/customer';

	export const metadata = {
		title: 'Addresses',
		description: 'View your addresses'
	};

	const { country_code: countryCode } = params;

	// const customer = await getCustomer();
	// const region = await getRegion(countryCode);

	// if (!customer || !region) {
	// 	notFound();
	// }
</script>

<div class="w-full" data-testid="addresses-page-wrapper">
	<div class="mb-8 flex flex-col gap-y-4">
		<h1 class="text-2xl-semi">Shipping Addresses</h1>
		<p class="text-base-regular">
			View and update your shipping addresses, you can add as many as you like. Saving your
			addresses will make them available during checkout.
		</p>
	</div>
	<AddressBook {customer} {region} />
</div>
