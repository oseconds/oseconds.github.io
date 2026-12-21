<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.video.title} — {data.video.artist ?? data.album.artist}</title>
</svelte:head>
