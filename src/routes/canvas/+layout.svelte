<script lang="ts">
	import CanvasWorkspace from '$lib/canvas/components/CanvasWorkspace.svelte';
	import { page } from '$app/state';

	const SITE_ORIGIN = 'https://oseconds.github.io';
	const DEFAULT_META = {
		title: 'Canvas Preview — 0seconds',
		description: 'Spotify Canvas archive and available loops by 0seconds.',
		image: '/media/posters/shake-it-hot.jpg'
	};

	let { children } = $props();

	const meta = $derived({
		title: page.data.meta?.title ?? DEFAULT_META.title,
		description: page.data.meta?.description ?? DEFAULT_META.description,
		image: page.data.meta?.image ?? DEFAULT_META.image
	});

	const ogImage = $derived(
		meta.image.startsWith('http') ? meta.image : `${SITE_ORIGIN}${meta.image}`
	);
	const ogUrl = $derived(`${SITE_ORIGIN}${page.url.pathname}`);
	const isNoIndex = $derived(page.url.pathname.startsWith('/canvas/demo'));
</script>

<svelte:head>
	<title>{meta.title}</title>
	{#if isNoIndex}
		<meta name="robots" content="noindex, nofollow" />
	{/if}
	<meta name="theme-color" content="#0a0a0a" />
	<meta name="description" content={meta.description} />
	<link rel="canonical" href={ogUrl} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="0seconds" />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.description} />
	<meta property="og:url" content={ogUrl} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="360" />
	<meta property="og:image:height" content="640" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={meta.title} />
	<meta name="twitter:description" content={meta.description} />
	<meta name="twitter:image" content={ogImage} />
</svelte:head>

{@render children()}

<CanvasWorkspace
	exactVideoId={page.data.exactVideoId}
	defaultVideoId={page.data.defaultVideoId}
	tabVideoIds={page.data.tabVideoIds}
/>
