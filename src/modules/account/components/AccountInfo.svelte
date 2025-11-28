<script lang="ts">
	import Disclosure from '@headless-ui/Disclosure';
	import Button from '@medusa/ui/button.svelte';
	import Badge from '@medusa/ui/badge.svelte';
	import { clx } from '@medusa/ui/button.svelte';

	// Local state_ for toggling edit mode
	let state_ = $state(false);
	let pending = false;

	// Props
	let {
		label,
		currentInfo,
		isSuccess = false,
		isError = false,
		errorMessage = 'An error occurred, please try again',
		clearstate,
		children,
		'data-testid': dataTestid
	} = $props();

	function handleToggle() {
		clearstate?.();
		setTimeout(() => {
			state_ = !state_;
		}, 100);
	}
</script>

<div class="text-small-regular" data-testid={dataTestid}>
	<div class="flex items-end justify-between">
		<div class="flex flex-col">
			<span class="text-ui-fg-base uppercase">{label}</span>
			<div class="flex flex-1 basis-0 items-center justify-end gap-x-4">
				{#if typeof currentInfo === 'string'}
					<span class="font-semibold" data-testid="current-info">{currentInfo}</span>
				{:else}
					{@render currentInfo?.()}
				{/if}
			</div>
		</div>
		<div>
			<Button
				variant="secondary"
				class="min-h-[25px] w-[100px] py-1"
				on:click={handleToggle}
				type={state_ ? 'reset' : 'button'}
				data-testid="edit-button"
				data-active={state_}
			>
				{state_ ? 'Cancel' : 'Edit'}
			</Button>
		</div>
	</div>

	<!-- Success state_ -->
	<Disclosure>
		<Disclosure.Panel
			static
			class={clx(
				'overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out',
				isSuccess ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
			)}
			data-testid="success-message"
		>
			<Badge class="my-4 p-2" color="green">
				<span>{label} updated successfully</span>
			</Badge>
		</Disclosure.Panel>
	</Disclosure>

	<!-- Error state_ -->
	<Disclosure>
		<Disclosure.Panel
			static
			class={clx(
				'overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out',
				isError ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
			)}
			data-testid="error-message"
		>
			<Badge class="my-4 p-2" color="red">
				<span>{errorMessage}</span>
			</Badge>
		</Disclosure.Panel>
	</Disclosure>

	<Disclosure>
		<Disclosure.Panel
			static
			class={clx(
				'overflow-visible transition-[max-height,opacity] duration-300 ease-in-out',
				state_ ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
			)}
		>
			<div class="flex flex-col gap-y-2 py-4">
				<div>{@render children?.()}</div>
				<div class="mt-2 flex items-center justify-end">
					<Button
						isLoading={pending}
						class="small:max-w-[140px] w-full"
						type="submit"
						data-testid="save-button"
					>
						Save changes
					</Button>
				</div>
			</div>
		</Disclosure.Panel>
	</Disclosure>
</div>
