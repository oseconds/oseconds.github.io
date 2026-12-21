<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import CanvasWorkspace from '$lib/canvas/components/CanvasWorkspace.svelte';

	onMount(() => {
		const tab = page.url.searchParams.get('tab');
		const target =
			tab === 'available'
				? '/canvas/available'
				: tab === 'sold'
					? '/canvas/sold'
					: tab === 'demo'
						? '/canvas/demo/crumble'
						: '/canvas';

		goto(target, { replaceState: true, noScroll: true });
	});
</script>

<svelte:head>
	<title>Canvas Preview — 0seconds</title>
</svelte:head>

<CanvasWorkspace />
