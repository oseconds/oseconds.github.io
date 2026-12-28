<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import CanvasPreview from '$lib/canvas/components/CanvasPreview.svelte';
	import SourcePicker from '$lib/canvas/components/controls/SourcePicker.svelte';
	import Controls from '$lib/canvas/components/controls/Controls.svelte';
	import { demoVideos } from '$lib/canvas/data/demoVideos';
	import { videos } from '$lib/canvas/data/videos';
	import { canvas, selectCanvasVideo } from '$lib/canvas/state/canvas.svelte';

	const demoById = new Map(demoVideos.map((video) => [video.id, video]));

	let {
		exactVideoId,
		defaultVideoId,
		tabVideoIds
	}: {
		exactVideoId?: string;
		defaultVideoId?: string;
		tabVideoIds?: string[];
	} = $props();

	let togglePreviewPlayback = $state<() => void>(() => {});
	let enablePreviewAudio = $state<() => void>(() => {});
	let mobilePanel = $state<'library' | 'controls'>('library');
	let previewPanel = $state<HTMLElement>();
	let lastRouteKey = '';

	const activeVideo = $derived(
		videos.find((item) => item.id === canvas.selectedVideo) ?? null
	);

	const activeDemoBadge = $derived.by(() => {
		if (!activeVideo) return null;
		const demo = demoById.get(activeVideo.id);
		if (!demo) return null;
		const match = demo.slug.match(/(\d+)$/) ?? demo.id.match(/(\d+)$/);
		return match ? match[1].padStart(2, '0') : null;
	});

	function scrollToPreview() {
		if (!previewPanel) return;
		const reducedMotion =
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		previewPanel.scrollIntoView({
			behavior: reducedMotion ? 'auto' : 'smooth',
			block: 'start'
		});
	}

	onMount(() => {
		const prevHtmlBg = document.documentElement.style.backgroundColor;
		const prevBodyBg = document.body.style.backgroundColor;
		const prevColorScheme = document.documentElement.style.colorScheme;

		document.documentElement.style.backgroundColor = '#0a0a0a';
		document.body.style.backgroundColor = '#0a0a0a';
		document.documentElement.style.colorScheme = 'dark';

		return () => {
			document.documentElement.style.backgroundColor = prevHtmlBg;
			document.body.style.backgroundColor = prevBodyBg;
			document.documentElement.style.colorScheme = prevColorScheme;
		};
	});

	$effect(() => {
		if (!browser) return;

		const pathname = page.url.pathname.replace(/\/$/, '') || '/';
		const targetExact = exactVideoId;
		const targetDefault = defaultVideoId;
		const allowedIds = tabVideoIds;
		const routeKey = `${pathname}|${targetExact ?? ''}|${targetDefault ?? ''}`;

		if (routeKey === lastRouteKey) return;
		lastRouteKey = routeKey;

		// Read query params strictly client-side so static prerendering never accesses url.searchParams.
		const params = new URLSearchParams(window.location.search);

		untrack(() => {
			if (pathname.startsWith('/canvas/demo/')) {
				const trackSlug = pathname.slice('/canvas/demo/'.length);
				const trackCandidates = demoVideos.filter(
					(item) => item.demoTrackSlug === trackSlug
				);
				const candidateParam = params.get('candidate');
				const matchedCandidate = candidateParam
					? trackCandidates.find(
							(item) => item.id === candidateParam || item.slug === candidateParam
						)
					: undefined;
				const target =
					matchedCandidate ??
					trackCandidates.find((item) => item.id === targetExact) ??
					trackCandidates[0];
				if (target && canvas.selectedVideo !== target.id) {
					selectCanvasVideo(target);
				}
				return;
			}

			if (pathname === '/canvas/demo') {
				const candidateParam = params.get('candidate');
				const matchedCandidate = candidateParam
					? demoVideos.find(
							(item) => item.id === candidateParam || item.slug === candidateParam
						)
					: undefined;
				if (matchedCandidate) {
					if (canvas.selectedVideo !== matchedCandidate.id) {
						selectCanvasVideo(matchedCandidate);
					}
					return;
				}
			}

			if (targetExact) {
				if (canvas.selectedVideo !== targetExact) {
					const video = videos.find((item) => item.id === targetExact);
					if (video) selectCanvasVideo(video);
				}
				return;
			}

			if (pathname === '/canvas') {
				const querySlug = params.get('v');
				if (querySlug) {
					const matched = videos.find((item) => item.slug === querySlug);
					if (matched) {
						if (canvas.selectedVideo !== matched.id) {
							selectCanvasVideo(matched);
						}
						return;
					}
				}
			}

			if (targetDefault && allowedIds && (!canvas.selectedVideo || !allowedIds.includes(canvas.selectedVideo))) {
				const video = videos.find((item) => item.id === targetDefault);
				if (video) selectCanvasVideo(video);
			}
		});
	});
</script>

<div class="page">
	<header class="header">
		<h1>Canvas Preview</h1>
	</header>

	<main class="workspace">
		<div class="mobile-sticky-bar">
			{#if activeVideo}
				<div class="mobile-active-strip">
					<span class="mobile-active-name">
						{#if activeDemoBadge}
							<span class="mobile-active-badge">{activeDemoBadge}</span>
						{/if}
						<span class="mobile-active-title">{activeVideo.title}</span>
					</span>
					<button
						type="button"
						class="mobile-preview-jump"
						onclick={scrollToPreview}
						aria-label="Jump back to preview"
					>
						Preview ↑
					</button>
				</div>
			{/if}

			<div class="mobile-panel-tabs" role="tablist" aria-label="Workspace panels">
				<button
					type="button"
					role="tab"
					aria-selected={mobilePanel === 'library'}
					class:active={mobilePanel === 'library'}
					onclick={() => (mobilePanel = 'library')}
				>
					Video Library
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={mobilePanel === 'controls'}
					class:active={mobilePanel === 'controls'}
					onclick={() => (mobilePanel = 'controls')}
				>
					Controls
				</button>
			</div>
		</div>

		<aside class="library-panel" class:mobile-hidden={mobilePanel !== 'library'}>
			<div class="panel-header">
				<h2>Video Library</h2>
			</div>

			<div class="library-content">
				<SourcePicker />
			</div>
		</aside>

		<section class="preview-panel" bind:this={previewPanel}>
            <CanvasPreview
                onRegisterPlayback={(actions) => {
                    togglePreviewPlayback = actions.togglePlayback;
                    enablePreviewAudio = actions.enableAudio;
                }}
            />
        </section>

		<aside class="controls-panel" class:mobile-hidden={mobilePanel !== 'controls'}>
            <div class="panel-header">
                <h2>Controls</h2>
            </div>

            <div class="controls-content">
                <Controls
                    onTogglePlayback={togglePreviewPlayback}
                    onEnableAudio={enablePreviewAudio}
                    onBrowseAvailable={() => (mobilePanel = 'library')}
                />
            </div>
        </aside>
	</main>
</div>

<style>
    .page,
    .page :global(*) {
        box-sizing: border-box;
    }

    .page :global(button),
    .page :global(input) {
        font-family: inherit;
    }

    .page {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100dvh;

        display: grid;
        grid-template-rows: 48px minmax(0, 1fr);

        font-family: var(--font-canvas);
        background: #0a0a0a;
        color: white;
        overflow: hidden;
    }

    .header {
        height: 48px;

        display: flex;
        align-items: center;

        padding: 0 16px;

        border-bottom: 1px solid #222;
    }

    .header h1 {
        margin: 0;
        font-size: 13px;
        font-weight: 600;
    }

    .workspace {
        min-width: 0;
        min-height: 0;

        display: grid;
        grid-template-columns:
            minmax(300px, 340px)
            minmax(0, 1fr)
            minmax(300px, 340px);

        overflow: hidden;
    }

    .library-panel,
    .controls-panel {
        min-width: 0;
        min-height: 0;

        display: flex;
        flex-direction: column;

        background: #0d0d0d;
        overflow: hidden;
    }

    .library-panel {
        border-right: 1px solid #222;
    }

    .controls-panel {
        border-left: 1px solid #222;
    }

    .preview-panel {
        min-width: 0;
        min-height: 0;

        display: grid;
        place-items: center;

        padding: 16px;

        overflow: hidden;
    }

    .preview-panel :global(.preview) {
        width: auto;
        max-width: 100%;
        max-height: calc(100dvh - 48px - 32px);
        height: min(100%, calc(100dvh - 48px - 32px));
        aspect-ratio: 9 / 16;
    }

    .panel-header {
        flex: 0 0 42px;

        display: flex;
        align-items: center;

        padding: 0 12px;

        border-bottom: 1px solid #222;
    }

    .panel-header h2 {
        margin: 0;

        font-size: 11px;
        font-weight: 600;
    }

    .library-content,
    .controls-content {
        min-height: 0;
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
    }

    .library-content {
        padding: 10px;
    }

    .controls-content {
        padding: 12px;
    }

    .mobile-sticky-bar {
        display: none;
    }

    @media (max-width: 800px) {
        .page {
            position: static;
            height: auto;
            min-height: 100dvh;
            overflow: visible;
        }

        .workspace {
            grid-template-columns: 1fr;
            overflow: visible;
        }

        .preview-panel {
            order: -2;
            padding: 12px 14px 16px;
            border-right: 0;
            border-bottom: 1px solid #222;
        }

        .preview-panel :global(.preview) {
            width: min(100%, 360px);
            height: auto;
            max-height: 68dvh;
        }

        .mobile-sticky-bar {
            order: -1;
            position: sticky;
            top: 0;
            z-index: 10;
            display: block;
            background: #0d0d0d;
            border-bottom: 1px solid #222;
        }

        .mobile-active-strip {
            height: 34px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 0 12px;
            border-bottom: 1px solid #1b1b1b;
        }

        .mobile-active-name {
            min-width: 0;
            display: inline-flex;
            align-items: center;
            gap: 7px;
            color: #d4d4d4;
            font-size: 11px;
            font-weight: 500;
        }

        .mobile-active-badge {
            flex: 0 0 auto;
            padding: 1px 5px;
            border: 1px solid rgba(255, 255, 255, 0.28);
            border-radius: 999px;
            background: white;
            color: black;
            font-family: var(--font-mono);
            font-size: 10px;
            font-weight: 600;
            font-variant-numeric: tabular-nums;
            line-height: 1.3;
        }

        .mobile-active-title {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .mobile-preview-jump {
            flex: 0 0 auto;
            padding: 3px 8px;
            border: 1px solid #2d2d2d;
            border-radius: 999px;
            background: #151515;
            color: #d4d4d4;
            font-family: var(--font-mono);
            font-size: 10px;
            cursor: pointer;
            white-space: nowrap;
        }

        .mobile-preview-jump:focus-visible {
            outline: 2px solid rgba(255, 255, 255, 0.75);
            outline-offset: 2px;
        }

        .mobile-panel-tabs {
            display: grid;
            grid-template-columns: 1fr 1fr;
        }

        .mobile-panel-tabs button {
            height: 40px;
            border: 0;
            border-bottom: 2px solid transparent;
            background: transparent;
            color: #888;
            font-size: 12px;
            font-weight: 600;
            cursor: pointer;
            transition:
                color 120ms ease,
                border-color 120ms ease;
        }

        .mobile-panel-tabs button.active {
            color: white;
            border-bottom-color: white;
        }

        .mobile-panel-tabs button:focus-visible {
            outline: 2px solid rgba(255, 255, 255, 0.75);
            outline-offset: -2px;
        }

        .panel-header {
            display: none;
        }

        .library-panel {
            min-height: 320px;
            border-right: 0;
            border-bottom: 0;
        }

        .controls-panel {
            min-height: 240px;
            border-left: 0;
        }

        .library-panel.mobile-hidden,
        .controls-panel.mobile-hidden {
            display: none;
        }
    }
</style>