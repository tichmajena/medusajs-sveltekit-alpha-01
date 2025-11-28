<script lang="ts">
	let { size = '20', color = 'currentColor', ...attributes } = $props();
</script>

<svg
	{...attributes}
	xmlns="http://www.w3.org/2000/svg"
	width={15}
	height={15}
	fill="none"
	{ref}
	{...attributes}
>
	<path
		stroke={color}
		strokeLinecap="round"
		strokeLinejoin="round"
		strokeWidth={1.5}
		d="M13.056 5.278 7.5 10.833 1.944 5.278"
	/>
</svg>
