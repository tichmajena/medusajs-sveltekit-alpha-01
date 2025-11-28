<script lang="ts">
	const { children, class: className = '', ...rest } = $props();
</script>

<div
	class="shadow-elevation-card-rest bg-ui-bg-base w-full rounded-lg px-6 py-4 {className}"
	{...rest}
>
	{@render children()}
</div>
