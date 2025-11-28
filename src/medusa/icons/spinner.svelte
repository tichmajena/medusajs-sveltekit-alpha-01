<script lang="ts">
	export let color: string = 'currentColor';
	export let width: number | string = 15;
	export let height: number | string = 15;

	// allow arbitrary svg attributes to be forwarded
	declare const $$restProps: Record<string, any>;
</script>

<svg xmlns="http://www.w3.org/2000/svg" {width} {height} fill="none" {...$$restProps}>
	<g
		stroke={color}
		stroke-linecap="round"
		stroke-linejoin="round"
		stroke-width="1.5"
		clip-path="url(#a)"
	>
		<path d="M3.11 2.943 4.68 4.514" />
		<path d="M1.222 7.5h2.222" opacity="0.88" />
		<path d="m3.11 12.057 1.571-1.571" opacity="0.75" />
		<path d="M7.667 13.945v-2.222" opacity="0.63" />
		<path d="m12.224 12.057-1.572-1.571" opacity="0.5" />
		<path d="M14.112 7.5h-2.223" opacity="0.38" />
		<path d="m12.224 2.943-1.572 1.571" opacity="0.25" />
		<path d="M7.667 1.055v2.223" opacity="0.13" />
	</g>

	<defs>
		<clipPath id="a">
			<path fill="#fff" d="M0 0h15v15H0z" />
		</clipPath>
	</defs>
</svg>
