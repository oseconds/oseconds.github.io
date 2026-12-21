<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.videos[0]?.demoTrackTitle ?? 'Demo'} — Canvas Preview</title>
</svelte:head>
