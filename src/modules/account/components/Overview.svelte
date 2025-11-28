<script lang="ts">
	import Container from '@medusa/ui/container.svelte';
	import ChevronDown from '@modules/common/icons/chevron-down.svelte';
	import LocalizedClientLink from '@modules/common/components/LocalizedClientLink.svelte';
	import { convertToLocale } from '$lib/js/util/money';
	import { HttpTypes } from '@medusajs/types';

	const {
		customer,
		orders
	}: {
		customer: HttpTypes.StoreCustomer | null;
		orders: HttpTypes.StoreOrder[] | null;
	} = $props();

	function getProfileCompletion(customer: HttpTypes.StoreCustomer | null) {
		let count = 0;
		if (!customer) return 0;
		if (customer.email) count++;
		if (customer.first_name && customer.last_name) count++;
		if (customer.phone) count++;
		const billingAddress = customer.addresses?.find((addr) => addr.is_default_billing);
		if (billingAddress) count++;
		return (count / 4) * 100;
	}
</script>

<div data-testid="overview-page-wrapper">
	<div class="small:block hidden">
		<div class="text-xl-semi mb-4 flex items-center justify-between">
			<span data-testid="welcome-message" data-value={customer?.first_name}>
				Hello {customer?.first_name}
			</span>
			<span class="text-small-regular text-ui-fg-base">
				Signed in as:{' '}
				<span class="font-semibold" data-testid="customer-email" data-value={customer?.email}>
					{customer?.email}
				</span>
			</span>
		</div>
		<div class="flex flex-col border-t border-gray-200 py-8">
			<div class="col-span-1 row-span-2 flex h-full flex-1 flex-col gap-y-4">
				<div class="mb-6 flex items-start gap-x-16">
					<div class="flex flex-col gap-y-4">
						<h3 class="text-large-semi">Profile</h3>
						<div class="flex items-end gap-x-2">
							<span
								class="text-3xl-semi leading-none"
								data-testid="customer-profile-completion"
								data-value={getProfileCompletion(customer)}
							>
								{getProfileCompletion(customer)}%
							</span>
							<span class="text-base-regular text-ui-fg-subtle uppercase">Completed</span>
						</div>
					</div>
					<div class="flex flex-col gap-y-4">
						<h3 class="text-large-semi">Addresses</h3>
						<div class="flex items-end gap-x-2">
							<span
								class="text-3xl-semi leading-none"
								data-testid="addresses-count"
								data-value={customer?.addresses?.length || 0}
							>
								{customer?.addresses?.length || 0}
							</span>
							<span class="text-base-regular text-ui-fg-subtle uppercase">Saved</span>
						</div>
					</div>
				</div>
				<div class="flex flex-col gap-y-4">
					<div class="flex items-center gap-x-2">
						<h3 class="text-large-semi">Recent orders</h3>
					</div>
					<ul class="flex flex-col gap-y-4" data-testid="orders-wrapper">
						{#if orders && orders.length > 0}
							{#each orders.slice(0, 5) as order (order.id)}
								<li data-testid="order-wrapper" data-value={order.id}>
									<LocalizedClientLink href={`/account/orders/details/${order.id}`}>
										<Container class="flex items-center justify-between bg-gray-50 p-4">
											<div class="text-small-regular grid flex-1 grid-cols-3 grid-rows-2 gap-x-4">
												<span class="font-semibold">Date placed</span>
												<span class="font-semibold">Order number</span>
												<span class="font-semibold">Total amount</span>
												<span data-testid="order-created-date">
													{new Date(order.created_at).toDateString()}
												</span>
												<span data-testid="order-id" data-value={order.display_id}>
													#{order.display_id}
												</span>
												<span data-testid="order-amount">
													{convertToLocale({
														amount: order.total,
														currency_code: order.currency_code
													})}
												</span>
											</div>
											<button
												class="flex items-center justify-between"
												data-testid="open-order-button"
											>
												<span class="sr-only">Go to order #{order.display_id}</span>
												<ChevronDown class="-rotate-90" />
											</button>
										</Container>
									</LocalizedClientLink>
								</li>
							{/each}
						{:else}
							<span data-testid="no-orders-message">No recent orders</span>
						{/if}
					</ul>
				</div>
			</div>
		</div>
	</div>
</div>
