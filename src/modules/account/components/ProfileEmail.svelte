<script lang="ts">
	import Input from '@modules/common/components/Input.svelte';
	import AccountInfo from '@modules/account/components/AccountInfo.svelte';
	let { customer } = $props();
	let successState = $state(false);
	let errorState = $state<string | null>(null);

	async function handleSubmit(event: Event) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const formData = new FormData(form);
		const email = formData.get('email') as string;
		try {
			// await updateCustomer({ email }); // Uncomment if supported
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
		label="Email"
		currentInfo={customer.email}
		isSuccess={successState}
		isError={!!errorState}
		errorMessage={errorState}
		{clearState}
		data-testid="account-email-editor"
	>
		<div class="grid grid-cols-1 gap-y-2">
			<Input
				label="Email"
				name="email"
				type="email"
				autoComplete="email"
				required
				defaultValue={customer.email}
				data-testid="email-input"
			/>
		</div>
	</AccountInfo>
</form>
