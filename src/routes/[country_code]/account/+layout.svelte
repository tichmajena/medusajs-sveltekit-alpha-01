<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { LayoutData } from './$types';
	import AccountNav from './AccountNav.svelte';
	import InteractiveLink from '../../../modules/common/components/InteractiveLink.svelte';

	let { data, children }: { data: LayoutData; children: Snippet } = $props();
</script>

{#if data.customer}
	<div class="small:py-12 flex-1" data-testid="account-page">
		<div class="content-container mx-auto flex h-full max-w-5xl flex-1 flex-col bg-white">
			<div class="small:grid-cols-[240px_1fr] grid grid-cols-1 py-12">
				<div>
					{#if data.customer}
						<!-- Replace with your AccountNav Svelte component if available -->
						<AccountNav customer={data.customer} />
					{/if}
				</div>
				<div class="flex-1">
					{@render children()}
				</div>
			</div>
			<div
				class="small:flex-row small:border-t flex flex-col items-end justify-between gap-8 border-gray-200 py-12"
			>
				<div>
					<h3 class="text-xl-semi mb-4">Got questions?</h3>
					<span class="txt-medium">
						You can find frequently asked questions and answers on our customer service page.
					</span>
				</div>
				<div>
					<InteractiveLink href="/customer-service">Customer Service</InteractiveLink>
				</div>
			</div>
		</div>
	</div>
{:else}
	<div class="flex h-[90vh] w-full items-center justify-center">
		<form class="flex flex-col space-y-2" action="?/login" method="POST">
			<input class="input input-primary" type="text" name="email" placeholder="Email" required />
			<input
				class="input input-primary"
				type="password"
				name="password"
				placeholder="Password"
				required
			/>
			<button class="btn btn-primary" type="submit">Login</button>
			<p>Don't have an account? <a href="/account/register">Register</a></p>
		</form>
	</div>
{/if}
