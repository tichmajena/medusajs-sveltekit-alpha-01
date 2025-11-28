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
		const old_password = formData.get('old_password') as string;
		const new_password = formData.get('new_password') as string;
		const confirm_password = formData.get('confirm_password') as string;
		// TODO: Add support for password updates
		try {
			// await updatePassword({ old_password, new_password, confirm_password });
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
		label="Password"
		currentInfo={'<span>The password is not shown for security reasons</span>'}
		isSuccess={successState}
		isError={!!errorState}
		errorMessage={errorState ?? undefined}
		{clearState}
		data-testid="account-password-editor"
	>
		<div class="grid grid-cols-2 gap-4">
			<Input
				label="Old password"
				name="old_password"
				required
				type="password"
				data-testid="old-password-input"
			/>
			<Input
				label="New password"
				type="password"
				name="new_password"
				required
				data-testid="new-password-input"
			/>
			<Input
				label="Confirm password"
				type="password"
				name="confirm_password"
				required
				data-testid="confirm-password-input"
			/>
		</div>
	</AccountInfo>
</form>
