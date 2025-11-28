<script lang="ts">
	import Profile from '@modules/account/components/Profile.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Profile customer={data.customer} />
