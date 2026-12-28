<script lang="ts">
	import type { VideoSource } from '$lib/canvas/data/types';
	import { canvas, selectCanvasVideo } from '$lib/canvas/state/canvas.svelte';
	import { videos } from '$lib/canvas/data/videos';
	import { availableVideos } from '$lib/canvas/data/availableVideos';
	import { soldAlbums } from '$lib/canvas/data/soldAlbums';
	import { demoVideos } from '$lib/canvas/data/demoVideos';

	import { page } from '$app/state';
	import { goto, replaceState } from '$app/navigation';

	type LibraryTab = 'all' | 'available' | 'demo' | 'sold';

	const MOOD_TAG_ORDER = ['dark', 'space', 'deep', 'energetic', 'film', 'summer', 'relaxing'];

	const soldVideos = soldAlbums.flatMap((album) => album.tracks);
	const soldIdSet = new Set(soldVideos.map((video) => video.id));
	const availableIdSet = new Set(availableVideos.map((video) => video.id));
	const demoById = new Map(demoVideos.map((video) => [video.id, video]));
	const availableMoodTags = MOOD_TAG_ORDER.filter((tag) =>
		availableVideos.some((video) => video.tags.includes(tag))
	);

	let sortByBpm = $state(false);

	const activeTab = $derived.by<LibraryTab>(() => {
		const pathname = page.url.pathname;

		if (pathname.startsWith('/canvas/demo')) return 'demo';
		if (pathname.startsWith('/canvas/available')) return 'available';
		if (pathname.startsWith('/canvas/sold')) return 'sold';
		return 'all';
	});

	const parsedTargetBpm = $derived.by<number | null>(() => {
		const raw = String(canvas.targetBpm ?? '').trim();
		if (!raw) return null;
		const parsed = Number(raw);
		return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
	});

	const visibleVideos = $derived.by<VideoSource[]>(() => {
		let base: VideoSource[] =
			activeTab === 'available'
				? availableVideos
				: activeTab === 'demo'
					? (page.data.videos ?? demoVideos)
					: activeTab === 'sold'
						? soldVideos
						: [...soldVideos, ...availableVideos];

		if (activeTab === 'available') {
			if (canvas.selectedMood !== 'all') {
				base = base.filter((video) => video.tags.includes(canvas.selectedMood));
			}

			if (parsedTargetBpm !== null) {
				return [...base].sort((a, b) => {
					const diffA = Math.abs((a.bpm ?? Infinity) - parsedTargetBpm);
					const diffB = Math.abs((b.bpm ?? Infinity) - parsedTargetBpm);
					if (diffA !== diffB) return diffA - diffB;
					return (a.bpm ?? Infinity) - (b.bpm ?? Infinity);
				});
			}

			if (sortByBpm) {
				return [...base].sort((a, b) => (a.bpm ?? Infinity) - (b.bpm ?? Infinity));
			}
		}

		return base;
	});

	function getDemoCandidateBadge(video: VideoSource, index: number) {
		const match = video.slug.match(/(\d+)$/) ?? video.id.match(/(\d+)$/);
		return match ? match[1].padStart(2, '0') : String(index + 1).padStart(2, '0');
	}

	function formatBpmDelta(bpm: number | undefined, target: number) {
		if (bpm == null || !Number.isFinite(bpm)) return null;
		const diff = bpm - target;
		if (diff === 0) return 'exact';
		return diff > 0 ? `+${diff}` : `${diff}`;
	}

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
			const currentV =
				typeof window !== 'undefined'
					? new URLSearchParams(window.location.search).get('v')
					: null;
			const target = `/canvas?v=${video.slug}`;
			if (page.url.pathname !== '/canvas' || currentV !== video.slug) {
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
		} else if (activeTab === 'demo' && demoById.has(video.id)) {
			const url = `${page.url.pathname}?candidate=${encodeURIComponent(video.id)}`;
			replaceState(url, page.state);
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
            Catalog
        </button>

        <button
            type="button"
            class:active={activeTab === 'available'}
            onclick={() => selectTab('available')}
        >
            Available <span class="tab-count">{availableVideos.length}</span>
        </button>

        <button
            type="button"
            class:active={activeTab === 'sold'}
            onclick={() => selectTab('sold')}
        >
            Sold <span class="tab-count">{soldVideos.length}</span>
        </button>

        <button
            type="button"
            class:active={activeTab === 'demo'}
            onclick={() => selectTab('demo')}
        >
            Demo
        </button>
	</div>

	{#if activeTab === 'available'}
		<div class="available-filters">
			<div class="mood-pills" role="group" aria-label="Filter available loops by mood">
				<button
					type="button"
					class="mood-pill"
					class:active={canvas.selectedMood === 'all'}
					aria-pressed={canvas.selectedMood === 'all'}
					onclick={() => (canvas.selectedMood = 'all')}
				>
					All
				</button>

				{#each availableMoodTags as tag (tag)}
					<button
						type="button"
						class="mood-pill"
						class:active={canvas.selectedMood === tag}
						aria-pressed={canvas.selectedMood === tag}
						onclick={() => (canvas.selectedMood = tag)}
					>
						{tag}
					</button>
				{/each}
			</div>

			<div class="bpm-controls">
				<div class="bpm-target">
					<span class="bpm-prefix">BPM</span>
					<input
						type="number"
						inputmode="numeric"
						min="40"
						max="240"
						step="1"
						placeholder="Target"
						aria-label="Target BPM for proximity sort"
						bind:value={canvas.targetBpm}
					/>
					{#if String(canvas.targetBpm ?? '').trim().length > 0}
						<button
							type="button"
							class="bpm-clear"
							onclick={() => (canvas.targetBpm = '')}
							aria-label="Clear target BPM"
							title="Clear target BPM"
						>
							×
						</button>
					{/if}
				</div>

				<button
					type="button"
					class="sort-toggle"
					class:active={sortByBpm && parsedTargetBpm === null}
					aria-pressed={sortByBpm && parsedTargetBpm === null}
					title={sortByBpm && parsedTargetBpm === null ? 'Switch to curated visual order' : 'Sort by BPM ascending'}
					onclick={() => {
						if (parsedTargetBpm !== null) {
							canvas.targetBpm = '';
							sortByBpm = true;
						} else {
							sortByBpm = !sortByBpm;
						}
					}}
				>
					BPM ↑
				</button>
			</div>
		</div>
	{/if}

	{#snippet videoCard(video: VideoSource, demoBadge?: string)}
		<div
			class:selected={canvas.selectedVideo === video.id}
			class="card"
		>
			<button
				type="button"
				class="card-main"
				onclick={() => selectVideo(video.id)}
				aria-label={demoBadge ? `Select ${video.title} candidate ${demoBadge}` : `Select ${video.title}`}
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

					{#if demoBadge}
						<span class="demo-badge" class:active={canvas.selectedVideo === video.id}>{demoBadge}</span>
					{:else if activeTab === 'all' && soldIdSet.has(video.id)}
						<span class="sold-badge">SOLD</span>
					{/if}

					<div class="overlay">
						<div class="title">
							{#if demoBadge}
								<span class="title-candidate">{demoBadge}</span>
								<span>·</span>
							{/if}
							<span>{video.title}</span>
						</div>

						<div class="meta">
							<span>{video.bpm ?? '—'} BPM</span>

							{#if activeTab === 'available' && parsedTargetBpm !== null}
								{@const delta = formatBpmDelta(video.bpm, parsedTargetBpm)}
								{#if delta}
									<span>·</span>
									<span class="meta-label delta">{delta}</span>
								{/if}
							{:else if soldIdSet.has(video.id) && video.artist}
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
			<div class="catalog-section-header">
				<span class="catalog-section-title">Sold · {soldVideos.length}</span>
				<button
					type="button"
					class="catalog-section-link"
					onclick={() => selectTab('available')}
				>
					Available ({availableVideos.length}) →
				</button>
			</div>

			{#each soldVideos as video (video.id)}
				{@render videoCard(video)}
			{/each}

			<div class="catalog-section-header with-divider">
				<span class="catalog-section-title">Available · {availableVideos.length}</span>
				<button
					type="button"
					class="catalog-section-link"
					onclick={() => selectTab('available')}
				>
					Filter →
				</button>
			</div>

			{#each availableVideos as video (video.id)}
				{@render videoCard(video)}
			{/each}
		{:else if activeTab === 'demo'}
			{#each visibleVideos as video, index (video.id)}
				{@render videoCard(video, getDemoCandidateBadge(video, index))}
			{/each}
		{:else if visibleVideos.length === 0}
			<div class="empty-state">
				<p>No loops match this filter.</p>
				<button
					type="button"
					class="empty-reset"
					onclick={() => {
						canvas.selectedMood = 'all';
						canvas.targetBpm = '';
					}}
				>
					Clear filter
				</button>
			</div>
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

    .catalog-section-header {
        grid-column: 1 / -1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: -2px;
    }

    .catalog-section-header.with-divider {
        margin-top: 4px;
        padding-top: 12px;
        border-top: 1px solid #222;
    }

    .catalog-section-title {
        color: #888;
        font-family: var(--font-mono);
        font-size: 10px;
        font-weight: 500;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        font-variant-numeric: tabular-nums;
    }

    .catalog-section-link {
        padding: 2px 0;
        border: 0;
        background: transparent;
        color: #b5b5b5;
        font-size: 11px;
        cursor: pointer;
        white-space: nowrap;
    }

    .catalog-section-link:hover {
        color: white;
        text-decoration: underline;
    }

    .catalog-section-link:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.75);
        outline-offset: 2px;
        border-radius: 3px;
    }

    .empty-state {
        grid-column: 1 / -1;
        padding: 24px 12px;
        text-align: center;
        color: #777;
        font-size: 12px;
    }

    .empty-state p {
        margin: 0 0 10px;
    }

    .empty-reset {
        padding: 5px 10px;
        border: 1px solid #2a2a2a;
        border-radius: 999px;
        background: #151515;
        color: #d4d4d4;
        font-size: 11px;
        cursor: pointer;
    }

    .empty-reset:hover {
        border-color: #444;
        color: white;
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

    .demo-badge {
        position: absolute;
        top: 8px;
        left: 8px;
        padding: 2px 7px;
        border: 1px solid rgba(255, 255, 255, 0.28);
        border-radius: 999px;
        background: rgba(10, 10, 10, 0.78);
        color: white;
        font-family: var(--font-mono);
        font-size: 11px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.04em;
        backdrop-filter: blur(4px);
    }

    .demo-badge.active {
        border-color: white;
        background: white;
        color: black;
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
        display: flex;
        align-items: center;
        gap: 4px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        font-weight: 600;
    }

    .title > span:last-child {
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .title-candidate {
        flex: 0 0 auto;
        font-family: var(--font-mono);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        color: rgba(255, 255, 255, 0.85);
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

    .meta-label.delta {
        color: rgba(255, 255, 255, 0.88);
    }

    .tabs {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px;
        margin-bottom: 12px;
    }

    .tabs button {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 8px;
        border: 1px solid #2a2a2a;
        border-radius: 999px;
        background: transparent;
        color: #777;
        font-size: 11px;
        cursor: pointer;
        white-space: nowrap;
    }

    .tab-count {
        font-family: var(--font-mono);
        font-size: 10px;
        font-variant-numeric: tabular-nums;
        opacity: 0.72;
    }

    .tabs button:hover {
        color: white;
        border-color: #444;
    }

    .tabs button:focus-visible,
    .mood-pill:focus-visible,
    .sort-toggle:focus-visible,
    .bpm-clear:focus-visible,
    .bpm-target input:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.75);
        outline-offset: 2px;
    }

    .tabs button.active {
        background: white;
        border-color: white;
        color: black;
    }

    .available-filters {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-bottom: 12px;
        padding-bottom: 12px;
        border-bottom: 1px solid #1e1e1e;
    }

    .mood-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
    }

    .mood-pill {
        padding: 4px 8px;
        border: 1px solid #262626;
        border-radius: 999px;
        background: #121212;
        color: #888;
        font-size: 10.5px;
        text-transform: capitalize;
        cursor: pointer;
        white-space: nowrap;
    }

    .mood-pill:hover {
        border-color: #3d3d3d;
        color: #e5e5e5;
    }

    .mood-pill.active {
        border-color: rgba(255, 255, 255, 0.65);
        background: #242424;
        color: white;
    }

    .bpm-controls {
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .bpm-target {
        position: relative;
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        height: 30px;
        padding: 0 6px 0 8px;
        border: 1px solid #282828;
        border-radius: 7px;
        background: #121212;
    }

    .bpm-target:focus-within {
        border-color: #4f4f4f;
    }

    .bpm-prefix {
        flex: 0 0 auto;
        margin-right: 6px;
        color: #666;
        font-family: var(--font-mono);
        font-size: 10px;
        letter-spacing: 0.04em;
    }

    .bpm-target input {
        flex: 1;
        min-width: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        border: 0;
        outline: none;
        background: transparent;
        color: white;
        font-family: var(--font-mono);
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        appearance: textfield;
        -moz-appearance: textfield;
    }

    .bpm-target input::-webkit-outer-spin-button,
    .bpm-target input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    .bpm-target input::placeholder {
        color: #5a5a5a;
        font-family: inherit;
    }

    .bpm-clear {
        flex: 0 0 auto;
        width: 20px;
        height: 20px;
        display: grid;
        place-items: center;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: #888;
        font-size: 14px;
        line-height: 1;
        cursor: pointer;
    }

    .bpm-clear:hover {
        background: #242424;
        color: white;
    }

    .sort-toggle {
        flex: 0 0 auto;
        height: 30px;
        padding: 0 9px;
        border: 1px solid #2a2a2a;
        border-radius: 7px;
        background: #121212;
        color: #888;
        font-family: var(--font-mono);
        font-size: 10.5px;
        cursor: pointer;
        white-space: nowrap;
    }

    .sort-toggle:hover {
        border-color: #444;
        color: white;
    }

    .sort-toggle.active {
        border-color: white;
        background: white;
        color: black;
    }

    @media (max-width: 800px) {
        .bpm-target {
            height: 36px;
        }

        .bpm-target input {
            font-size: 16px;
        }

        .sort-toggle {
            height: 36px;
        }
    }
</style>