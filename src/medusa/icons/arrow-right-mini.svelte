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
		d="M13.056 7.5H1.944M9.278 3.722 13.056 7.5l-3.778 3.778"
	/>
</svg>
