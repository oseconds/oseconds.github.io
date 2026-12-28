<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { page } from '$app/state';
	import CanvasPreview from '$lib/canvas/components/CanvasPreview.svelte';
	import SourcePicker from '$lib/canvas/components/controls/SourcePicker.svelte';
	import Controls from '$lib/canvas/components/controls/Controls.svelte';
	import { videos } from '$lib/canvas/data/videos';
	import { canvas, selectCanvasVideo } from '$lib/canvas/state/canvas.svelte';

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
	let mobilePanel = $state<'library' | 'controls'>('library');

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
		const targetExact = exactVideoId;
		const targetDefault = defaultVideoId;
		const allowedIds = tabVideoIds;
		const querySlug =
			!targetExact && page.url.pathname.replace(/\/$/, '') === '/canvas'
				? page.url.searchParams.get('v')
				: null;

		untrack(() => {
			if (targetExact) {
				if (canvas.selectedVideo !== targetExact) {
					const video = videos.find((item) => item.id === targetExact);
					if (video) selectCanvasVideo(video);
				}
				return;
			}

			if (querySlug) {
				const matched = videos.find((item) => item.slug === querySlug);
				if (matched) {
					if (canvas.selectedVideo !== matched.id) {
						selectCanvasVideo(matched);
					}
					return;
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

		<aside class="library-panel" class:mobile-hidden={mobilePanel !== 'library'}>
			<div class="panel-header">
				<h2>Video Library</h2>
			</div>

			<div class="library-content">
				<SourcePicker />
			</div>
		</aside>

		<section class="preview-panel">
            <CanvasPreview
                onRegisterPlayback={(callback) => {
                    togglePreviewPlayback = callback;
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

        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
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

    .mobile-panel-tabs {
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

        .mobile-panel-tabs {
            order: -1;
            position: sticky;
            top: 0;
            z-index: 10;
            display: grid;
            grid-template-columns: 1fr 1fr;
            background: #0d0d0d;
            border-bottom: 1px solid #222;
        }

        .mobile-panel-tabs button {
            height: 44px;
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