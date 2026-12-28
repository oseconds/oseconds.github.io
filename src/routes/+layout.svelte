<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
</svelte:head>

{@render children()}

<style>
	:global(:root) {
		--font-sans: 'Switzer', 'Noto Sans KR', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		--font-ko-serif: 'Noto Serif KR', serif;
		--font-canvas: 'Geist', 'Noto Sans KR', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		--font-mono: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
	}

	:global(body) {
		margin: 0;
	}
</style>

