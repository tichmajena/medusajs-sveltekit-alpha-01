<script lang="ts">
	import { createEventDispatcher, onMount } from 'svelte';
	import { Plus } from '@medusajs/icons';
	import { Button, Heading } from '@medusajs/ui';
	import CountrySelect from '@modules/checkout/components/country-select.svelte';
	import Input from '@modules/common/components/input.svelte';
	import Modal from '@modules/common/components/modal.svelte';
	import { SubmitButton } from '@modules/checkout/components/submit-button.svelte';
	import { addCustomerAddress } from '@lib/data/customer';

	export let region: any;

	const dispatch = createEventDispatcher();

	let showModal = false;
	let successState = false;
	let formState = { success: false, error: null };

	let form: HTMLFormElement;

	function open() {
		showModal = true;
	}

	function close() {
		successState = false;
		showModal = false;
		formState = { success: false, error: null };
	}

	async function handleSubmit(event: Event) {
		event.preventDefault();
		const formData = new FormData(form);
		const result = await addCustomerAddress(formData, region);
		formState = result;
		if (formState.success) {
			successState = true;
			close();
			dispatch('added');
		}
	}
</script>

<button
	class="border-ui-border-base rounded-rounded flex h-full min-h-[220px] w-full flex-col justify-between border p-5"
	on:click={open}
	data-testid="add-address-button"
>
	<span class="text-base-semi">New address</span>
	<Plus />
</button>

<Modal isOpen={showModal} on:close={close} data-testid="add-address-modal">
	<Modal.Title>
		<Heading class="mb-2">Add address</Heading>
	</Modal.Title>
	<form bind:this={form} on:submit={handleSubmit}>
		<Modal.Body>
			<div class="flex flex-col gap-y-2">
				<div class="grid grid-cols-2 gap-x-2">
					<Input
						label="First name"
						name="first_name"
						required
						autoComplete="given-name"
						data-testid="first-name-input"
					/>
					<Input
						label="Last name"
						name="last_name"
						required
						autoComplete="family-name"
						data-testid="last-name-input"
					/>
				</div>
				<Input
					label="Company"
					name="company"
					autoComplete="organization"
					data-testid="company-input"
				/>
				<Input
					label="Address"
					name="address_1"
					required
					autoComplete="address-line1"
					data-testid="address-1-input"
				/>
				<Input
					label="Apartment, suite, etc."
					name="address_2"
					autoComplete="address-line2"
					data-testid="address-2-input"
				/>
				<div class="grid grid-cols-[144px_1fr] gap-x-2">
					<Input
						label="Postal code"
						name="postal_code"
						required
						autoComplete="postal-code"
						data-testid="postal-code-input"
					/>
					<Input
						label="City"
						name="city"
						required
						autoComplete="locality"
						data-testid="city-input"
					/>
				</div>
				<Input
					label="Province / State"
					name="province"
					autoComplete="address-level1"
					data-testid="state-input"
				/>
				<CountrySelect
					{region}
					name="country_code"
					required
					autoComplete="country"
					data-testid="country-select"
				/>
				<Input label="Phone" name="phone" autoComplete="phone" data-testid="phone-input" />
			</div>
			{#if formState.error}
				<div class="text-small-regular py-2 text-rose-500" data-testid="address-error">
					{formState.error}
				</div>
			{/if}
		</Modal.Body>
		<Modal.Footer>
			<div class="mt-6 flex gap-3">
				<Button
					type="reset"
					variant="secondary"
					on:click={close}
					class="h-10"
					data-testid="cancel-button"
				>
					Cancel
				</Button>
				<SubmitButton data-testid="save-button" type="submit">Save</SubmitButton>
			</div>
		</Modal.Footer>
	</form>
</Modal>
