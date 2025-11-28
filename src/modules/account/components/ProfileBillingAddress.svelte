<script lang="ts">
	import Input from '@modules/common/components/Input.svelte';
	import NativeSelect from '@modules/common/components/NativeSelect.svelte';
	import AccountInfo from '@modules/account/components/AccountInfo.svelte';
	// import { updateCustomerAddress } from '@lib/data/customer';

	async function updateCustomerAddress(data: FormData) {
		// Placeholder for actual update logic
		return new Promise((resolve) => setTimeout(resolve, 500));
	}

	let { customer, regions } = $props();
	let successState = $state(false);
	let errorState = $state<string | null>(null);

	const regionOptions = $derived(
		regions
			?.map((region) =>
				region.countries?.map((country) => ({
					value: country.iso_2,
					label: country.display_name
				}))
			)
			.flat() || []
	);

	const billingAddress = $derived(customer.addresses?.find((addr) => addr.is_default_billing));

	const country = $derived(
		regionOptions.find((c) => c?.value === billingAddress?.country_code)?.label ||
			billingAddress?.country_code?.toUpperCase()
	);

	function currentInfo() {
		if (!billingAddress) return 'No billing address';
		return `<div class='flex flex-col font-semibold' data-testid='current-info'>
			<span>${billingAddress.first_name} ${billingAddress.last_name}</span>
			<span>${billingAddress.company ?? ''}</span>
			<span>${billingAddress.address_1}${billingAddress.address_2 ? `, ${billingAddress.address_2}` : ''}</span>
			<span>${billingAddress.postal_code}, ${billingAddress.city}</span>
			<span>${country}</span>
		</div>`;
	}

	async function handleSubmit(event: Event) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const formData = new FormData(form);
		try {
			await updateCustomerAddress(formData);
			successState = true;
			errorState = null;
		} catch (error) {
			successState = false;
			errorState = (error as Error).toString();
		}
	}

	function clearState() {
		successState = false;
		errorState = null;
	}
</script>

<form class="w-full" onsubmit={handleSubmit} onreset={clearState}>
	<AccountInfo
		label="Billing address"
		{currentInfo}
		isSuccess={successState}
		isError={!!errorState}
		errorMessage={errorState}
		{clearState}
		data-testid="account-billing-address-editor"
	>
		<div class="grid grid-cols-1 gap-y-2">
			<div class="grid grid-cols-2 gap-x-2">
				<Input
					label="First name"
					name="billing_address.first_name"
					defaultValue={billingAddress?.first_name || ''}
					required
					data-testid="billing-first-name-input"
				/>
				<Input
					label="Last name"
					name="billing_address.last_name"
					defaultValue={billingAddress?.last_name || ''}
					required
					data-testid="billing-last-name-input"
				/>
			</div>
			<Input
				label="Company"
				name="billing_address.company"
				defaultValue={billingAddress?.company || ''}
				data-testid="billing-company-input"
			/>
			<Input
				label="Address"
				name="billing_address.address_1"
				defaultValue={billingAddress?.address_1 || ''}
				required
				data-testid="billing-address-1-input"
			/>
			<Input
				label="Apartment, suite, etc."
				name="billing_address.address_2"
				defaultValue={billingAddress?.address_2 || ''}
				data-testid="billing-address-2-input"
			/>
			<div class="grid grid-cols-[144px_1fr] gap-x-2">
				<Input
					label="Postal code"
					name="billing_address.postal_code"
					defaultValue={billingAddress?.postal_code || ''}
					required
					data-testid="billing-postcal-code-input"
				/>
				<Input
					label="City"
					name="billing_address.city"
					defaultValue={billingAddress?.city || ''}
					required
					data-testid="billing-city-input"
				/>
			</div>
			<Input
				label="Province"
				name="billing_address.province"
				defaultValue={billingAddress?.province || ''}
				data-testid="billing-province-input"
			/>
			<NativeSelect
				name="billing_address.country_code"
				defaultValue={billingAddress?.country_code || ''}
				required
				data-testid="billing-country-code-select"
			>
				<option value="">-</option>
				{#each regionOptions as option, i}
					<option value={option?.value}>{option?.label}</option>
				{/each}
			</NativeSelect>
		</div>
	</AccountInfo>
</form>
