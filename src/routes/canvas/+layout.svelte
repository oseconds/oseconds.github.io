<script lang="ts">
	import CanvasWorkspace from '$lib/canvas/components/CanvasWorkspace.svelte';
	import { page } from '$app/state';

	let { children } = $props();
</script>

{@render children()}

<CanvasWorkspace
	exactVideoId={page.data.exactVideoId}
	defaultVideoId={page.data.defaultVideoId}
	tabVideoIds={page.data.tabVideoIds}
/>
