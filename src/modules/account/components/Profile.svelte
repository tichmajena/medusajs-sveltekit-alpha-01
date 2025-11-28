<script lang="ts">
	import ProfilePhone from '@modules/account/components/ProfilePhone.svelte';
	import ProfileBillingAddress from '@modules/account/components/ProfileBillingAddress.svelte';
	import ProfileEmail from '@modules/account/components/ProfileEmail.svelte';
	import ProfileName from '@modules/account/components/ProfileName.svelte';
	import ProfilePassword from '@modules/account/components/ProfilePassword.svelte';

	let { customer, regions = [] } = $props();
</script>

<div class="w-full" data-testid="profile-page-wrapper">
	<div class="mb-8 flex flex-col gap-y-4">
		<h1 class="text-2xl-semi">Profile</h1>
		<p class="text-base-regular">
			View and update your profile information, including your name, email, and phone number. You
			can also update your billing address, or change your password.
		</p>
	</div>
	<div class="flex w-full flex-col gap-y-8">
		<ProfileName {customer} />
		<div class="h-px w-full bg-gray-200"></div>
		<ProfileEmail {customer} />
		<div class="h-px w-full bg-gray-200"></div>
		<ProfilePhone {customer} />
		<div class="h-px w-full bg-gray-200"></div>
		<ProfilePassword {customer} />
		<div class="h-px w-full bg-gray-200"></div>
		<ProfileBillingAddress {customer} {regions} />
	</div>
</div>
