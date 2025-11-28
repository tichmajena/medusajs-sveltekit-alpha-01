<script lang="ts">
	import Input from '@modules/common/components/Input.svelte';
	import AccountInfo from '@modules/account/components/AccountInfo.svelte';
	//import { updateCustomer } from '$lib/data/customer';

	let { customer } = $props();
	let successState = $state(false);
	let errorState = $state<string | null>(null);

	async function updateCustomer(data: { first_name: string; last_name: string }) {
		// Placeholder for actual update logic
		return new Promise((resolve) => setTimeout(resolve, 500));
	}

	async function handleSubmit(event: Event) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const formData = new FormData(form);
		const first_name = formData.get('first_name') as string;
		const last_name = formData.get('last_name') as string;
		try {
			await updateCustomer({ first_name, last_name });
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

<form class="w-full overflow-visible" onsubmit={handleSubmit}>
	<AccountInfo
		label="Name"
		currentInfo={`${customer.first_name} ${customer.last_name}`}
		isSuccess={successState}
		isError={!!errorState}
		errorMessage={errorState}
		{clearState}
		data-testid="account-name-editor"
	>
		<div class="grid grid-cols-2 gap-x-4">
			<Input
				label="First name"
				name="first_name"
				required
				defaultValue={customer.first_name ?? ''}
				data-testid="first-name-input"
			/>
			<Input
				label="Last name"
				name="last_name"
				required
				defaultValue={customer.last_name ?? ''}
				data-testid="last-name-input"
			/>
		</div>
	</AccountInfo>
</form>
