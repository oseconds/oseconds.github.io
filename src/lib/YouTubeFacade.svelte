<script lang="ts">
	let {
		id,
		title,
		aspectRatio = '16 / 9',
		eager = false,
		autoPlay = false
	}: {
		id: string;
		title: string;
		aspectRatio?: string;
		eager?: boolean;
		autoPlay?: boolean;
	} = $props();

	let started = $state(false);
	let fallbackToHq = $state(false);
	const playing = $derived(autoPlay || started);

	const thumbSrc = $derived.by(() => {
		if (fallbackToHq) return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
		const preferred = aspectRatio.replace(/\s+/g, '') === '4/3' ? 'sddefault.jpg' : 'maxresdefault.jpg';
		return `https://i.ytimg.com/vi/${id}/${preferred}`;
	});

	function handleThumbLoad(event: Event) {
		const img = event.currentTarget as HTMLImageElement;
		// YouTube returns a 120x90 grey placeholder with HTTP 200 when maxresdefault/sddefault is unavailable.
		if (!fallbackToHq && img.naturalWidth <= 120) {
			fallbackToHq = true;
		}
	}
</script>

<div class="facade" style="aspect-ratio: {aspectRatio}">
	{#if playing}
		<iframe
			src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&iv_load_policy=3`}
			{title}
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			referrerpolicy="strict-origin-when-cross-origin"
			allowfullscreen
		></iframe>
	{:else}
		<button type="button" onclick={() => (started = true)} aria-label={`Play ${title}`}>
			<img
				src={thumbSrc}
				alt=""
				loading={eager ? 'eager' : 'lazy'}
				fetchpriority={eager ? 'high' : undefined}
				onload={handleThumbLoad}
				onerror={() => (fallbackToHq = true)}
			/>
			<span class="play" aria-hidden="true"></span>
		</button>
	{/if}
</div>

<style>
	.facade {
		aspect-ratio: 16 / 9;
		background: #111;
	}

	.facade iframe {
		width: 100%;
		height: 100%;
		display: block;
		border: 0;
	}

	.facade button {
		position: relative;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		background: #111;
		cursor: pointer;
		display: block;
	}

	.facade button:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 4px;
	}

	.facade img {
		width: 100%;
		height: 100%;
		display: block;
		object-fit: cover;
	}

	.play {
		position: absolute;
		inset: 0;
		margin: auto;
		width: 64px;
		height: 64px;
		border-radius: 50%;
		background: rgba(0, 0, 0, 0.65);
		transition: background 120ms ease;
	}

	.facade button:hover .play {
		background: rgba(0, 0, 0, 0.85);
	}

	.play::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 54%;
		transform: translate(-50%, -50%);
		border-style: solid;
		border-width: 10px 0 10px 17px;
		border-color: transparent transparent transparent white;
	}
</style>
