<script lang="ts">
	import Input from '@modules/common/components/Input.svelte';
	import AccountInfo from '@modules/account/components/AccountInfo.svelte';

	async function updateCustomer(data: { phone: string }) {
		// Placeholder for actual update logic
		return new Promise((resolve) => setTimeout(resolve, 500));
	}
	// Svelte 5 runes: get props
	let { customer } = $props();

	// Svelte 5 state
	let successState = $state(false);
	let errorState = $state<string | null>(null);

	async function handleSubmit(event: Event) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const formData = new FormData(form);
		const phone = formData.get('phone') as string;

		try {
			await updateCustomer({ phone });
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

<form class="w-full" onsubmit={handleSubmit}>
	<AccountInfo
		label="Phone"
		currentInfo={customer.phone}
		isSuccess={successState}
		isError={!!errorState}
		errorMessage={errorState}
		{clearState}
		data-testid="account-phone-editor"
	>
		<div class="grid grid-cols-1 gap-y-2">
			<Input
				label="Phone"
				name="phone"
				type="phone"
				autoComplete="phone"
				required
				defaultValue={customer.phone ?? ''}
				data-testid="phone-input"
			/>
		</div>
	</AccountInfo>
</form>
