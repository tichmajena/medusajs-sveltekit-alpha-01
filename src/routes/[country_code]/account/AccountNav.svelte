<script lang="ts">
	// Svelte 5 runes API
	let { customer = null } = $props();

	import ChevronDown from '@modules/common/icons/chevron-down.svelte';
	import User from '@modules/common/icons/user.svelte';
	import MapPin from '@modules/common/icons/map-pin.svelte';
	import Package from '@modules/common/icons/package.svelte';
	import ArrowRightOnRectangle from '@medusa/icons/arrow-right-on-rectangle.svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import LocalizedClientLink from '@modules/common/components/LocalizedClientLink.svelte';

	// Helper for active route
	function isActive(href: string) {
		// Remove country code from path for comparison
		const countryCode = page.params.country_code;
		const current = page.url.pathname.replace(`/${countryCode}`, '');
		console.log({ current, href });

		return current === href;
	}

	async function handleLogout() {
		// Call your signout logic here
		// Example: await signout(page.params.country_code);
		// Then redirect to home or login
		await goto(`/${page.params.country_code}/login`);
	}
</script>

<div>
	<!-- Mobile nav -->
	<div class="small:hidden" data-testid="mobile-account-nav">
		{#if page.url.pathname !== `/${page.params.country_code}/account`}
			<LocalizedClientLink
				href="/account"
				class="text-small-regular flex items-center gap-x-2 py-2"
				data-testid="account-main-link"
			>
				<ChevronDown class="rotate-90 transform" />
				<span>Account</span>
			</LocalizedClientLink>
		{:else}
			<div class="text-xl-semi mb-4 px-8">
				Hello {customer?.first_name}
			</div>
			<div class="text-base-regular">
				<ul>
					<li>
						<LocalizedClientLink
							href="/account/profile"
							class="flex items-center justify-between border-b border-gray-200 px-8 py-4"
							data-testid="profile-link"
						>
							<div class="flex items-center gap-x-2">
								<User size={20} />
								<span>Profile</span>
							</div>
							<ChevronDown class="-rotate-90 transform" />
						</LocalizedClientLink>
					</li>
					<li>
						<LocalizedClientLink
							href="/account/addresses"
							class="flex items-center justify-between border-b border-gray-200 px-8 py-4"
							data-testid="addresses-link"
						>
							<div class="flex items-center gap-x-2">
								<MapPin size={20} />
								<span>Addresses</span>
							</div>
							<ChevronDown class="-rotate-90 transform" />
						</LocalizedClientLink>
					</li>
					<li>
						<LocalizedClientLink
							href="/account/orders"
							class="flex items-center justify-between border-b border-gray-200 px-8 py-4"
							data-testid="orders-link"
						>
							<div class="flex items-center gap-x-2">
								<Package size={20} />
								<span>Orders</span>
							</div>
							<ChevronDown class="-rotate-90 transform" />
						</LocalizedClientLink>
					</li>
					<li>
						<button
							type="button"
							class="flex w-full items-center justify-between border-b border-gray-200 px-8 py-4"
							onclick={handleLogout}
							data-testid="logout-button"
						>
							<div class="flex items-center gap-x-2">
								<ArrowRightOnRectangle />
								<span>Log out</span>
							</div>
							<ChevronDown class="-rotate-90 transform" />
						</button>
					</li>
				</ul>
			</div>
		{/if}
	</div>

	<!-- Desktop nav -->
	<div class="small:block hidden" data-testid="account-nav">
		<div>
			<div class="pb-4">
				<h3 class="text-base-semi">Account</h3>
			</div>
			<div class="text-base-regular">
				<ul class="mb-0 flex flex-col items-start justify-start gap-y-4">
					<li>
						{@render AccountNavLink({
							href: '/account',
							'data-testid': 'overview-link',
							children_: 'Overview'
						})}
					</li>
					<li>
						{@render AccountNavLink({
							href: '/account/profile',
							'data-testid': 'profile-link',
							children_: 'Profile'
						})}
					</li>
					<li>
						{@render AccountNavLink({
							href: '/account/addresses',
							'data-testid': 'addresses-link',
							children_: 'Addresses'
						})}
					</li>
					<li>
						{@render AccountNavLink({
							href: '/account/orders',
							'data-testid': 'orders-link',
							children_: 'Orders'
						})}
					</li>
					<li class="text-grey-700">
						<button type="button" onclick={handleLogout} data-testid="logout-button">
							Log out
						</button>
					</li>
				</ul>
			</div>
		</div>
	</div>
</div>

<!-- AccountNavLink component as a snippet -->
{#snippet AccountNavLink({ href, children_, 'data-testid': dataTestId })}
	<LocalizedClientLink
		{href}
		class={isActive(href)
			? 'text-ui-fg-base font-semibold'
			: 'text-ui-fg-subtle hover:text-ui-fg-base'}
		data-testid={dataTestId}
	>
		{children_}
	</LocalizedClientLink>
{/snippet}
