<script lang="ts">
    import { tick } from 'svelte';
    import { goto } from '$app/navigation';
    import { availableVideos } from '$lib/canvas/data/availableVideos';
    import { demoVideos } from '$lib/canvas/data/demoVideos';
    import { soldAlbums } from '$lib/canvas/data/soldAlbums';
    import { videos } from '$lib/canvas/data/videos';
    import { canvas, toggleCanvasMute } from '$lib/canvas/state/canvas.svelte';

    const SITE_ORIGIN = 'https://oseconds.github.io';
    const soldVideos = soldAlbums.flatMap((album) => album.tracks);
    const availableIdSet = new Set(availableVideos.map((video) => video.id));
    const soldIdSet = new Set(soldVideos.map((video) => video.id));
    const demoById = new Map(demoVideos.map((video) => [video.id, video]));

	let {
		onTogglePlayback,
		onEnableAudio,
		onBrowseAvailable
	}: {
		onTogglePlayback: () => void;
		onEnableAudio?: () => void;
		onBrowseAvailable?: () => void;
	} = $props();

    let audioFiles = $state<FileList | null>(null);
    let audioInput = $state<HTMLInputElement>();
    let fallbackInput = $state<HTMLInputElement>();
    let copied = $state(false);
    let copyFailed = $state(false);
    let copyResetTimer: ReturnType<typeof setTimeout> | null = null;

    const selectedVideo = $derived(
        videos.find((video) => video.id === canvas.selectedVideo) ?? null
    );

    const selectedStatus = $derived.by(() => {
        if (!selectedVideo) return null;
        if (availableIdSet.has(selectedVideo.id)) return 'Available';
        if (soldIdSet.has(selectedVideo.id)) return 'Sold';
        if (demoById.has(selectedVideo.id)) return 'Demo';
        return null;
    });

    const selectedMeta = $derived.by(() => {
        if (!selectedVideo) return '';
        const parts: string[] = [];
        if (selectedStatus) parts.push(selectedStatus);
        if (selectedVideo.bpm) parts.push(`${selectedVideo.bpm} BPM`);
        return parts.join(' · ');
    });

    const canonicalUrl = $derived.by(() => {
        if (!selectedVideo) return `${SITE_ORIGIN}/canvas`;
        if (availableIdSet.has(selectedVideo.id)) {
            return `${SITE_ORIGIN}/canvas/available/${selectedVideo.slug}`;
        }
        if (soldIdSet.has(selectedVideo.id)) {
            return `${SITE_ORIGIN}/canvas/sold/${selectedVideo.slug}`;
        }
        const demo = demoById.get(selectedVideo.id);
        if (demo) {
            return `${SITE_ORIGIN}/canvas/demo/${demo.demoTrackSlug}?candidate=${encodeURIComponent(demo.id)}`;
        }
        return `${SITE_ORIGIN}/canvas`;
    });

    $effect(() => {
        void canonicalUrl;
        copied = false;
        copyFailed = false;
        if (copyResetTimer) {
            clearTimeout(copyResetTimer);
            copyResetTimer = null;
        }
    });

    $effect(() => {
        return () => {
            if (copyResetTimer) {
                clearTimeout(copyResetTimer);
                copyResetTimer = null;
            }
        };
    });

    async function copyLink() {
        copyFailed = false;
        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error('Clipboard API unavailable');
            }
            await navigator.clipboard.writeText(canonicalUrl);
            copied = true;
            if (copyResetTimer) clearTimeout(copyResetTimer);
            copyResetTimer = setTimeout(() => {
                copied = false;
                copyResetTimer = null;
            }, 1800);
        } catch {
            copyFailed = true;
            tick().then(() => {
                fallbackInput?.focus();
                fallbackInput?.select();
            });
        }
    }

    function browseAvailableNearBpm() {
        if (!selectedVideo?.bpm) return;
        canvas.selectedMood = 'all';
        canvas.targetBpm = String(selectedVideo.bpm);
        onBrowseAvailable?.();
        goto('/canvas/available', {
            noScroll: true,
            keepFocus: true
        });
    }

	function handleAudioChange() {
		const file = audioFiles?.[0];

		if (!file) return;

		if (canvas.audioUrl) {
			URL.revokeObjectURL(canvas.audioUrl);
		}

		canvas.audio = file;
		canvas.audioUrl = URL.createObjectURL(file);
		canvas.audioName = file.name;
	}

    function clearUploadedAudio() {
        if (canvas.audioUrl) {
            URL.revokeObjectURL(canvas.audioUrl);
        }

        canvas.audio = null;
        canvas.audioUrl = null;
        canvas.audioName = '';
        audioFiles = null;

        if (audioInput) {
            audioInput.value = '';
        }
    }
</script>

<div class="controls">
	<section class="section">
        <div class="section-header">
            <div class="section-title">Playback</div>
            {#if selectedMeta}
                <span class="video-meta">{selectedMeta}</span>
            {/if}
        </div>

        <div class="button-row">
            <button
                type="button"
                class="primary-button"
                onclick={onTogglePlayback}
            >
                {canvas.isPlaying ? '❚❚ Pause' : '▶ Play'}
            </button>

            <button
                type="button"
                class="secondary-button"
                onclick={copyLink}
            >
                {copied ? 'Copied ✓' : 'Copy link'}
            </button>
        </div>

        {#if copyFailed}
            <div class="copy-fallback">
                <input
                    bind:this={fallbackInput}
                    type="text"
                    readonly
                    value={canonicalUrl}
                    aria-label="Shareable link"
                    onfocus={(event) => event.currentTarget.select()}
                    onclick={(event) => event.currentTarget.select()}
                />
            </div>
        {/if}

        <p class="share-note">Local audio and text edits stay on this device.</p>

        {#if canvas.audioBlocked && canvas.isPlaying}
            <button
                type="button"
                class="enable-audio-button"
                onclick={() => onEnableAudio?.()}
            >
                Autoplay muted — Enable sound
            </button>
        {/if}

        <div class="volume-control">
            <div class="volume-header">
                <span>Volume</span>
                <span class="volume-value">{canvas.videoMuted ? '0%' : `${Math.round(canvas.volume * 100)}%`}</span>
            </div>
            <div class="volume-slider-row">
                <button
                    type="button"
                    class="volume-icon-button"
                    onclick={() => {
                        if (canvas.videoMuted && canvas.audioBlocked && canvas.isPlaying) {
                            onEnableAudio?.();
                        } else {
                            toggleCanvasMute();
                        }
                    }}
                    aria-label={canvas.videoMuted ? 'Unmute audio' : 'Mute audio'}
                    aria-pressed={canvas.videoMuted}
                >
                    {#if canvas.videoMuted || canvas.volume === 0}
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                            <path d="m17 9 4 4" />
                            <path d="m21 9-4 4" />
                        </svg>
                    {:else}
                        <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                            <path d="M18 6a9 9 0 0 1 0 12" />
                        </svg>
                    {/if}
                </button>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={canvas.videoMuted ? 0 : canvas.volume}
                    oninput={(event) => {
                        const next = Number(event.currentTarget.value);
                        canvas.volume = next;
                        if (next === 0) {
                            canvas.videoMuted = true;
                            canvas.audioBlocked = false;
                        } else if (canvas.audioBlocked && canvas.isPlaying) {
                            onEnableAudio?.();
                        } else {
                            canvas.videoMuted = false;
                        }
                    }}
                    aria-label="Volume"
                />
            </div>
        </div>

        <!-- {#if canvas.spotifyUrl}
            <a
                class="spotify-link"
                href={canvas.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
            >
                View on Spotify ↗
            </a>
        {/if} -->
    </section>

	<section class="section">
        <div class="section-title">Track</div>

        <label>
            <span>Title</span>
            <input
                type="text"
                bind:value={canvas.title}
                oninput={() => {
                    canvas.titleCustomized = canvas.title.trim().length > 0;
                }}
                placeholder="Track title"
            />
        </label>

        <label>
            <span>Artist</span>
            <input
                type="text"
                bind:value={canvas.artist}
                oninput={() => {
                    canvas.artistCustomized = canvas.artist.trim().length > 0;
                }}
                placeholder="Artist name"
            />
        </label>

    </section>

	<section class="section">
        <div class="section-title">Audio</div>

        {#if canvas.spotifyUrl}
            <a
                class="spotify-link"
                href={canvas.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
            >
                Open on Spotify ↗
            </a>
        {/if}

        {#if selectedStatus === 'Sold' && selectedVideo?.bpm}
            <button
                type="button"
                class="available-near-button"
                onclick={browseAvailableNearBpm}
            >
                Browse Available near {selectedVideo.bpm} BPM →
            </button>
        {/if}

        <div class="upload-row">
            <label class="upload">
                <input
                    bind:this={audioInput}
                    type="file"
                    accept="audio/*"
                    bind:files={audioFiles}
                    onchange={handleAudioChange}
                />

                <span class="upload-button">
                    <span class="upload-label">{canvas.audioName || 'Upload audio'}</span>
                </span>
            </label>

            {#if canvas.audioUrl}
                <button
                    type="button"
                    class="clear-audio-button"
                    onclick={clearUploadedAudio}
                    aria-label="Remove uploaded audio"
                    title="Remove uploaded audio"
                >
                    ×
                </button>
            {/if}
        </div>
    </section>

	<section class="section">
		<div class="section-title">Preview</div>

		<div class="mode-row">
			<button
				type="button"
				class:active={canvas.previewMode === 'compact'}
				onclick={() => (canvas.previewMode = 'compact')}
			>
				Compact
			</button>

			<button
				type="button"
				class:active={canvas.previewMode === 'expanded'}
				onclick={() => (canvas.previewMode = 'expanded')}
			>
				Expanded
			</button>

			<button
				type="button"
				class:active={canvas.previewMode === 'hidden'}
				onclick={() => (canvas.previewMode = 'hidden')}
			>
				Hidden
			</button>
		</div>
	</section>
</div>

<style>
	.controls {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}

	.section {
		display: flex;
		flex-direction: column;
		gap: 9px;
	}

	.section-header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 8px;
	}

	.section-title {
		color: #9a9a9a;
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.video-meta {
		color: #9a9a9a;
		font-size: 11px;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.button-row,
	.mode-row {
		display: flex;
		gap: 6px;
	}

	button {
		border: 1px solid #2a2a2a;
		border-radius: 7px;
		background: #151515;
		color: #d4d4d4;
		cursor: pointer;
		font-size: 12px;
		transition:
			border-color 120ms ease,
			color 120ms ease,
			background 120ms ease;
	}

    button:hover {
        border-color: #444;
        color: white;
    }

    button:focus-visible,
    input:focus-visible,
    .spotify-link:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.75);
        outline-offset: 2px;
    }

	.primary-button {
        flex: 1;
        min-width: 0;
        height: 34px;

        display: inline-flex;
        align-items: center;
        justify-content: center;

        padding: 0 12px;
        border: 1px solid white;
        border-radius: 7px;

        background: white;
        color: black;

        font-size: 12px;
        font-weight: 600;
    }

    .primary-button:hover {
        border-color: #e5e5e5;
        background: #f0f0f0;
        color: black;
    }

	.secondary-button {
        flex: 1;
        min-width: 0;
        height: 34px;

        display: inline-flex;
        align-items: center;
        justify-content: center;

        padding: 0 12px;
        font-size: 12px;
    }

	label {
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	label:not(.upload) > span {
		color: #9a9a9a;
		font-size: 11px;
	}

	input[type='text'] {
		width: 100%;
		height: 34px;
		padding: 0 10px;

		border: 1px solid #282828;
		border-radius: 6px;

		outline: none;
		background: #151515;
		color: white;

		font: inherit;
		font-size: 13px;
	}

	input[type='text']:focus {
		border-color: #555;
	}

	.upload-row {
		display: flex;
		align-items: center;
		gap: 6px;
	}

	.upload {
		position: relative;
		flex: 1;
		min-width: 0;
	}

	input[type='file'] {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		padding: 0;
		border: 0;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.upload:has(input[type='file']:focus-visible) .upload-button {
		outline: 2px solid rgba(255, 255, 255, 0.75);
		outline-offset: 2px;
	}

	.upload-button {
		display: flex;
		align-items: center;
		justify-content: center;

		width: 100%;
		height: 34px;
		padding: 0 10px;

		border: 1px solid #282828;
		border-radius: 6px;

		background: #151515;
		color: #d4d4d4;

		font-size: 12px;
		cursor: pointer;
		transition:
			border-color 120ms ease,
			color 120ms ease;
	}

	.upload-label {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.upload-button:hover {
		border-color: #444;
		color: white;
	}

	.clear-audio-button {
		flex: 0 0 34px;
		width: 34px;
		height: 34px;
		display: grid;
		place-items: center;
		padding: 0;
		border-radius: 6px;
		font-size: 16px;
		line-height: 1;
	}

	.mode-row button {
		flex: 1;
		height: 34px;
		font-size: 12px;
	}

	.mode-row button.active {
		border-color: white;
		background: white;
		color: black;
	}

    .spotify-link {
        display: flex;
        align-items: center;
        justify-content: center;

        width: 100%;
        height: 34px;
        padding: 0 10px;

        border: 1px solid #282828;
        border-radius: 6px;

        background: #151515;
        color: #d4d4d4;

        font-size: 12px;
        text-decoration: none;

        transition:
            border-color 120ms ease,
            background 120ms ease,
            color 120ms ease;
    }

    .spotify-link:hover {
        border-color: #444;
        background: #191919;
        color: white;
    }

    .available-near-button {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 32px;
        padding: 0 10px;
        border: 1px solid #242424;
        border-radius: 6px;
        background: transparent;
        color: #9a9a9a;
        font-size: 11px;
    }

    .available-near-button:hover {
        border-color: #3a3a3a;
        color: #e5e5e5;
    }

    .copy-fallback input[type='text'] {
        font-family: var(--font-mono);
        font-size: 11px;
        color: #d4d4d4;
    }

    .share-note {
        margin: -2px 0 0;
        color: #777;
        font-size: 10.5px;
        line-height: 1.35;
    }

    .enable-audio-button {
        width: 100%;
        height: 30px;
        padding: 0 10px;
        border: 1px solid rgba(255, 255, 255, 0.28);
        border-radius: 6px;
        background: #1a1a1a;
        color: #f0f0f0;
        font-size: 11px;
        font-weight: 500;
    }

    .enable-audio-button:hover {
        border-color: rgba(255, 255, 255, 0.55);
        background: #222;
    }

    .volume-control {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 2px;
    }

    .volume-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #9a9a9a;
        font-size: 11px;
    }

    .volume-value {
        color: #b5b5b5;
        font-family: var(--font-mono);
        font-variant-numeric: tabular-nums;
    }

    .volume-slider-row {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .volume-icon-button {
        flex: 0 0 auto;
        width: 28px;
        height: 28px;
        display: grid;
        place-items: center;
        padding: 0;
        border: 1px solid #282828;
        border-radius: 6px;
        background: #151515;
        color: #d4d4d4;
    }

    .volume-icon-button:hover {
        border-color: #444;
        color: white;
    }

    .volume-icon-button svg {
        display: block;
    }

    input[type='range'] {
        flex: 1;
        min-width: 0;
        height: 18px;
        margin: 0;
        accent-color: white;
        cursor: pointer;
    }

    @media (max-width: 800px) {
        input[type='text'],
        .copy-fallback input[type='text'] {
            font-size: 16px;
        }
    }

</style>