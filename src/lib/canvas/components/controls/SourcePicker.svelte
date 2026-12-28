<script lang="ts">
	import type { VideoSource } from '$lib/canvas/data/types';
	import { canvas, selectCanvasVideo } from '$lib/canvas/state/canvas.svelte';
	import { videos } from '$lib/canvas/data/videos';
	import { availableVideos } from '$lib/canvas/data/availableVideos';
	import { soldAlbums } from '$lib/canvas/data/soldAlbums';
	import { demoVideos } from '$lib/canvas/data/demoVideos';

	import { page } from '$app/state';
	import { goto } from '$app/navigation';

	type LibraryTab = 'all' | 'available' | 'demo' | 'sold';

	const soldVideos = soldAlbums.flatMap((album) => album.tracks);
	const soldIdSet = new Set(soldVideos.map((video) => video.id));
	const availableIdSet = new Set(availableVideos.map((video) => video.id));

	let sortByBpm = $state(false);

	const activeTab = $derived.by<LibraryTab>(() => {
		const pathname = page.url.pathname;

		if (pathname.startsWith('/canvas/demo')) return 'demo';
		if (pathname.startsWith('/canvas/available')) return 'available';
		if (pathname.startsWith('/canvas/sold')) return 'sold';
		return 'all';
	});

	const visibleVideos = $derived.by(() => {
		const base =
			activeTab === 'available'
				? availableVideos
				: activeTab === 'demo'
					? (page.data.videos ?? demoVideos)
					: activeTab === 'sold'
						? soldVideos
						: [...soldVideos, ...availableVideos];

		if (activeTab === 'available' && sortByBpm) {
			return [...base].sort((a, b) => (a.bpm ?? Infinity) - (b.bpm ?? Infinity));
		}

		return base;
	});

	function selectTab(tab: LibraryTab) {
		const target =
			tab === 'available'
				? '/canvas/available'
				: tab === 'sold'
					? '/canvas/sold'
					: tab === 'demo'
						? '/canvas/demo'
						: '/canvas';

		if (page.url.pathname !== target) {
			goto(target, {
				noScroll: true,
				keepFocus: true
			});
		}
	}

	function selectVideo(id: string) {
		const video = videos.find((item) => item.id === id);

		if (!video) return;

		selectCanvasVideo(video);

		if (activeTab === 'all') {
			const target = `/canvas?v=${video.slug}`;
			if (page.url.pathname !== '/canvas' || page.url.searchParams.get('v') !== video.slug) {
				goto(target, { noScroll: true, keepFocus: true, replaceState: true });
			}
		} else if (activeTab === 'available' && availableIdSet.has(video.id)) {
			const target = `/canvas/available/${video.slug}`;
			if (page.url.pathname !== target) {
				goto(target, { noScroll: true, keepFocus: true, replaceState: true });
			}
		} else if (activeTab === 'sold' && soldIdSet.has(video.id)) {
			const target = `/canvas/sold/${video.slug}`;
			if (page.url.pathname !== target) {
				goto(target, { noScroll: true, keepFocus: true, replaceState: true });
			}
		}
	}
</script>

<div class="library">
	<div class="tabs">
		<button
            type="button"
            class:active={activeTab === 'all'}
            onclick={() => selectTab('all')}
        >
            All
        </button>

        <button
            type="button"
            class:active={activeTab === 'available'}
            onclick={() => selectTab('available')}
        >
            Available
        </button>

        <button
            type="button"
            class:active={activeTab === 'sold'}
            onclick={() => selectTab('sold')}
        >
            Sold
        </button>

        <button
            type="button"
            class:active={activeTab === 'demo'}
            onclick={() => selectTab('demo')}
        >
            Demo
        </button>

        {#if activeTab === 'available'}
            <button
                type="button"
                class="sort-toggle"
                class:active={sortByBpm}
                aria-pressed={sortByBpm}
                title={sortByBpm ? 'Switch to curated visual order' : 'Sort by BPM ascending'}
                onclick={() => (sortByBpm = !sortByBpm)}
            >
                BPM ↑
            </button>
        {/if}
	</div>

	{#snippet videoCard(video: VideoSource)}
		<div
			class:selected={canvas.selectedVideo === video.id}
			class="card"
		>
			<button
				type="button"
				class="card-main"
				onclick={() => selectVideo(video.id)}
				aria-label={`Select ${video.title}`}
			>
				<div class="thumbnail">
					{#if video.poster}
						<img
							src={video.poster}
							alt=""
							loading="lazy"
							decoding="async"
						/>
					{:else}
						<video
							src={video.video}
							muted
							playsinline
							preload="metadata"
						></video>
					{/if}

					{#if activeTab === 'all' && soldIdSet.has(video.id)}
						<span class="sold-badge">SOLD</span>
					{/if}

					<div class="overlay">
						<div class="title">{video.title}</div>

						<div class="meta">
							<span>{video.bpm ?? '—'} BPM</span>

							{#if soldIdSet.has(video.id) && video.artist}
								<span>·</span>
								<span class="meta-label">{video.artist}</span>
							{:else if video.tags[0]}
								<span>·</span>
								<span class="meta-label">{video.tags[0]}</span>
							{/if}
						</div>
					</div>
				</div>
			</button>

			{#if activeTab === 'sold' && video.spotifyUrl}
				<a
					class="spotify"
					href={video.spotifyUrl}
					target="_blank"
					rel="noreferrer"
				>
					View on Spotify ↗
				</a>
			{/if}
		</div>
	{/snippet}

	<div class="grid">
		{#if activeTab === 'all'}
			{#each soldVideos as video (video.id)}
				{@render videoCard(video)}
			{/each}

			<div class="section-divider" aria-hidden="true"></div>

			{#each availableVideos as video (video.id)}
				{@render videoCard(video)}
			{/each}
		{:else}
			{#each visibleVideos as video (video.id)}
				{@render videoCard(video)}
			{/each}
		{/if}
	</div>
</div>

<style>
    .library {
        width: 100%;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }

    .section-divider {
        grid-column: 1 / -1;
        height: 1px;
        margin: 4px 0;
        background: #222;
    }

    .card {
        position: relative;
        overflow: hidden;
        border: 1px solid #242424;
        border-radius: 10px;
        background: #141414;
        transition:
            border-color 120ms ease,
            transform 120ms ease;
    }

    .card:hover {
        border-color: #444;
        transform: translateY(-1px);
    }

    .card.selected {
        border-color: white;
    }

    .card-main {
        display: block;
        width: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        color: white;
        text-align: left;
        cursor: pointer;
    }

    .card-main:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.85);
        outline-offset: -2px;
        border-radius: 9px;
    }

    .spotify {
        display: block;
        padding: 8px 10px;
        background: #141414;
        color: rgba(255, 255, 255, 0.75);
        font-size: 10px;
        text-decoration: none;
    }

    .spotify:hover {
        color: white;
        text-decoration: underline;
    }

    .spotify:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.75);
        outline-offset: -2px;
        border-radius: 0 0 9px 9px;
    }

    .thumbnail {
        position: relative;
        width: 100%;
        aspect-ratio: 9 / 16;
        overflow: hidden;
        background: #222;
    }

    .thumbnail img,
    .thumbnail video {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
    }

    .sold-badge {
        position: absolute;
        top: 8px;
        right: 8px;
        padding: 2px 6px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 999px;
        background: rgba(10, 10, 10, 0.72);
        color: rgba(255, 255, 255, 0.85);
        font-family: var(--font-mono);
        font-size: 9px;
        font-weight: 500;
        letter-spacing: 0.06em;
        backdrop-filter: blur(4px);
    }

    .overlay {
        position: absolute;
        inset: auto 0 0;
        padding: 28px 10px 10px;
        background: linear-gradient(
            transparent,
            rgba(0, 0, 0, 0.75)
        );
        color: white;
    }

    .title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        font-weight: 600;
    }

    .meta {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-top: 4px;
        color: rgba(255, 255, 255, 0.7);
        font-family: var(--font-mono);
        font-size: 10px;
        white-space: nowrap;
    }

    .meta-label {
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .tabs {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-bottom: 14px;
    }

    .tabs .sort-toggle {
        margin-left: auto;
    }

    .tabs button {
        padding: 6px 10px;
        border: 1px solid #2a2a2a;
        border-radius: 999px;
        background: transparent;
        color: #777;
        font-size: 11px;
        cursor: pointer;
    }

    .tabs button:hover {
        color: white;
        border-color: #444;
    }

    .tabs button:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.75);
        outline-offset: 2px;
    }

    .tabs button.active {
        background: white;
        border-color: white;
        color: black;
    }
</style>