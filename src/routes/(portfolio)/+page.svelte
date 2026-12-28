<script lang="ts">
    const EXCERPT_START = 3;
    const EXCERPT_END = 7;
    const DROP_START = 4;
    const DROP_END = 6;
    const DEFAULT_DURATION = 16;

    let videoEl = $state<HTMLVideoElement | null>(null);
    let duration = $state(DEFAULT_DURATION);
    let currentTime = $state(0);
    let isPlaying = $state(false);
    let playMode = $state<'idle' | 'excerpt' | 'full'>('idle');
    let hasCompletedExcerpt = $state(false);
    let playError = $state('');

    let rafId: number | null = null;

    const progressPercent = $derived(
        duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0
    );
    const cueStartPercent = $derived(duration > 0 ? (DROP_START / duration) * 100 : 25);
    const cueWidthPercent = $derived(
        duration > 0 ? ((DROP_END - DROP_START) / duration) * 100 : 12.5
    );
    const inDropWindow = $derived(currentTime >= DROP_START && currentTime <= DROP_END);
    const primaryButtonLabel = $derived(
        isPlaying && playMode === 'excerpt'
            ? 'Pause 00:03–00:07'
            : hasCompletedExcerpt
              ? 'Replay 00:03–00:07'
              : 'Listen 00:03–00:07'
    );
    const secondaryButtonLabel = $derived(
        isPlaying && playMode === 'full' ? 'Pause' : 'Play full 16s'
    );

    function formatTime(seconds: number): string {
        const safe = Number.isFinite(seconds) && seconds > 0 ? Math.min(seconds, duration) : 0;
        const whole = Math.floor(safe + 0.0001);
        const mins = Math.floor(whole / 60);
        const secs = whole % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function stopLoop() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    function syncFromVideo() {
        if (!videoEl) return;
        const t = videoEl.currentTime;

        if (playMode === 'excerpt' && !videoEl.paused && t >= EXCERPT_END) {
            videoEl.pause();
            videoEl.currentTime = EXCERPT_END;
            currentTime = EXCERPT_END;
            isPlaying = false;
            playMode = 'idle';
            hasCompletedExcerpt = true;
            stopLoop();
            return;
        }

        currentTime = t;
    }

    function startLoop() {
        stopLoop();
        const tick = () => {
            if (!videoEl || videoEl.paused || videoEl.ended) {
                rafId = null;
                return;
            }
            syncFromVideo();
            if (videoEl && !videoEl.paused && !videoEl.ended) {
                rafId = requestAnimationFrame(tick);
            }
        };
        rafId = requestAnimationFrame(tick);
    }

    async function handleListenExcerpt() {
        if (!videoEl) return;
        playError = '';

        if (isPlaying && playMode === 'excerpt') {
            videoEl.pause();
            isPlaying = false;
            stopLoop();
            return;
        }

        playMode = 'excerpt';
        videoEl.muted = false;

        if (videoEl.readyState >= 1) {
            videoEl.currentTime = EXCERPT_START;
            currentTime = EXCERPT_START;
        }

        try {
            await videoEl.play();
            if (videoEl.currentTime < EXCERPT_START - 0.15 || videoEl.currentTime >= EXCERPT_END) {
                videoEl.currentTime = EXCERPT_START;
                currentTime = EXCERPT_START;
            }
            isPlaying = true;
            startLoop();
        } catch {
            isPlaying = false;
            playMode = 'idle';
            stopLoop();
            playError = 'Playback could not start in this browser. Try clicking again.';
        }
    }

    async function handlePlayFull() {
        if (!videoEl) return;
        playError = '';

        if (isPlaying && playMode === 'full') {
            videoEl.pause();
            isPlaying = false;
            stopLoop();
            return;
        }

        const shouldRestart =
            playMode === 'excerpt' ||
            videoEl.ended ||
            videoEl.currentTime >= duration - 0.15 ||
            Math.abs(videoEl.currentTime - EXCERPT_END) < 0.15;

        playMode = 'full';
        videoEl.muted = false;

        if (shouldRestart && videoEl.readyState >= 1) {
            videoEl.currentTime = 0;
            currentTime = 0;
        }

        try {
            await videoEl.play();
            if (shouldRestart && videoEl.currentTime > 0.25) {
                videoEl.currentTime = 0;
                currentTime = 0;
            }
            isPlaying = true;
            startLoop();
        } catch {
            isPlaying = false;
            playMode = 'idle';
            stopLoop();
            playError = 'Playback could not start in this browser. Try clicking again.';
        }
    }

    function handleVideoToggle() {
        if (!videoEl) return;
        if (isPlaying) {
            videoEl.pause();
            isPlaying = false;
            stopLoop();
        } else {
            void handlePlayFull();
        }
    }

    function handleScrub(event: Event) {
        const input = event.currentTarget as HTMLInputElement;
        const nextTime = Number(input.value);
        if (!Number.isFinite(nextTime)) return;
        currentTime = nextTime;
        if (videoEl) {
            videoEl.currentTime = nextTime;
            if (playMode === 'excerpt' && (nextTime < EXCERPT_START || nextTime >= EXCERPT_END)) {
                playMode = 'full';
            }
        }
    }

    function handleLoadedMetadata() {
        if (videoEl && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
            duration = videoEl.duration;
        }
    }

    function handlePlay() {
        isPlaying = true;
        playError = '';
        startLoop();
    }

    function handlePause() {
        isPlaying = false;
        stopLoop();
    }

    function handleEnded() {
        isPlaying = false;
        playMode = 'idle';
        currentTime = duration;
        stopLoop();
    }

    $effect(() => {
        return () => {
            stopLoop();
            if (videoEl) {
                videoEl.pause();
            }
        };
    });
</script>

<svelte:head>
    <title>0seconds — New Media Artist</title>

    <meta
        name="description"
        content="0seconds — new media artist working across visuals, sound, AI, and interactive systems."
    />

    <link rel="canonical" href="https://oseconds.github.io/" />

    <meta property="og:site_name" content="0seconds" />
    <meta property="og:title" content="0seconds — New Media Artist" />

    <meta
        property="og:description"
        content="0seconds — new media artist working across visuals, sound, AI, and interactive systems."
    />

    <meta property="og:url" content="https://oseconds.github.io/" />
    <meta property="og:type" content="website" />
    <meta
        property="og:image"
        content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg"
    />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="0seconds — New Media Artist" />
    <meta
        name="twitter:description"
        content="0seconds — new media artist working across visuals, sound, AI, and interactive systems."
    />
    <meta
        name="twitter:image"
        content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg"
    />
    <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "Person",
                    "@id": "https://oseconds.github.io/#0seconds",
                    "name": "0seconds",
                    "url": "https://oseconds.github.io/",
                    "jobTitle": "New Media Artist / Creative Technologist",
                    "description": "Seoul-based new media artist working with realtime visuals, directional sound, and physical computing.",
                    "sameAs": [
                        "https://github.com/oseconds",
                        "https://www.instagram.com/secondary_production/",
                        "https://www.instagram.com/free0sfree0s/",
                        "https://soundcloud.com/0seconds",
                        "https://0seconds.bandcamp.com/"
                    ]
                },
                {
                    "@type": "WebSite",
                    "@id": "https://oseconds.github.io/#website",
                    "url": "https://oseconds.github.io/",
                    "name": "0seconds — New Media Artist",
                    "author": { "@id": "https://oseconds.github.io/#0seconds" }
                }
            ]
        }
    </script>
</svelte:head>

<main class="home-page">
    <section class="opening-stage" aria-labelledby="home-title">
        <header class="stage-intro">
            <h1 id="home-title">0seconds</h1>
            <p class="artist-line">
                Seoul-based new media artist working across visuals, sound, realtime systems, and interactive media.
            </p>
            <div class="work-plaque">
                <p class="plaque-title">VOID-a · <time datetime="2023">2023</time></p>
                <p class="plaque-medium">Installation / Realtime Visuals / Directional Sound</p>
            </div>
        </header>

        <div class="stage-media">
            <div class="stage-player">
                <div class="video-frame">
                    <video
                        bind:this={videoEl}
                        src="/media/portfolio/void-a/void-a-primary-result.mp4"
                        poster="/media/portfolio/void-a/void-a-primary-poster.jpg"
                        width="720"
                        height="900"
                        aria-label="VOID-a installation and directional sound documentation"
                        playsinline
                        preload="metadata"
                        onloadedmetadata={handleLoadedMetadata}
                        ondurationchange={handleLoadedMetadata}
                        ontimeupdate={syncFromVideo}
                        onplay={handlePlay}
                        onpause={handlePause}
                        onended={handleEnded}
                    >
                        <track
                            kind="captions"
                            src="/media/portfolio/void-a/void-a-primary-captions.vtt"
                            srclang="en"
                            label="English"
                        />
                    </video>
                    <button
                        type="button"
                        class="video-surface-toggle"
                        onclick={handleVideoToggle}
                        aria-label={isPlaying ? 'Pause VOID-a documentation video' : 'Play VOID-a documentation video'}
                    ></button>
                </div>

                <div class="timeline">
                    <div class="timeline-track-wrap">
                        <div class="timeline-rail" aria-hidden="true">
                            <span
                                class="timeline-cue-window"
                                class:is-active={inDropWindow}
                                style={`left: ${cueStartPercent}%; width: ${cueWidthPercent}%;`}
                            ></span>
                            <span
                                class="timeline-progress"
                                style={`width: ${progressPercent}%;`}
                            ></span>
                        </div>
                        <input
                            type="range"
                            class="timeline-scrubber"
                            min="0"
                            max={duration}
                            step="0.05"
                            value={currentTime}
                            oninput={handleScrub}
                            aria-label="VOID-a documentation timeline"
                            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
                        />
                    </div>
                    <div class="timeline-meta">
                        <span class="timecode">{formatTime(currentTime)}</span>
                        <span class="timeline-note" class:is-active={inDropWindow}>
                            00:04–00:06 sight &amp; sound drop
                        </span>
                        <span class="timecode">{formatTime(duration)}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="stage-controls">
            <div class="moment-cue" class:is-active={inDropWindow}>
                <p class="moment-range">00:04–00:06</p>
                <p class="moment-description">
                    When someone crosses the work’s line of sight, both the on-screen form and directional sound briefly drop out.
                </p>
            </div>

            <div class="playback-actions">
                <button
                    type="button"
                    class="listen-button"
                    onclick={handleListenExcerpt}
                    aria-pressed={isPlaying && playMode === 'excerpt'}
                >
                    <svg class="button-icon" viewBox="0 0 12 12" aria-hidden="true">
                        {#if isPlaying && playMode === 'excerpt'}
                            <rect x="2" y="1.5" width="2.5" height="9" fill="currentColor" />
                            <rect x="7.5" y="1.5" width="2.5" height="9" fill="currentColor" />
                        {:else}
                            <polygon points="2.5,1.5 10.5,6 2.5,10.5" fill="currentColor" />
                        {/if}
                    </svg>
                    <span>{primaryButtonLabel}</span>
                </button>

                <button
                    type="button"
                    class="full-button"
                    onclick={handlePlayFull}
                    aria-pressed={isPlaying && playMode === 'full'}
                >
                    {secondaryButtonLabel}
                </button>
            </div>

            {#if playError}
                <p class="play-error" role="status" aria-live="polite">{playError}</p>
            {/if}

            <a class="stage-work-link" href="/work/void-a">
                Explore VOID-a <span aria-hidden="true">→</span>
            </a>
        </div>
    </section>

    <section class="selected-work" aria-labelledby="selected-work-title">
        <div class="section-heading">
            <h2 id="selected-work-title">Selected work</h2>
            <a href="/work">All work <span aria-hidden="true">→</span></a>
        </div>

        <div class="material-pair">
            <article class="contrast-entry contrast-entry--gaze">
                <a
                    class="contrast-media"
                    href="/work/if-you-gaze"
                    aria-label="Explore If you gaze"
                >
                    <img
                        src="/media/portfolio/if-you-gaze/496626927_3520912781377923_7866999277964543427_n.jpg"
                        alt="Horned bull-like form framing a raised arm in the If you gaze cover"
                        width="480"
                        height="384"
                        loading="lazy"
                    />
                </a>
                <div class="contrast-details">
                    <p class="contrast-meta">
                        <time datetime="2022">2022</time> · Video / Generative Imagery / Sound
                    </p>
                    <h3><a href="/work/if-you-gaze">If you gaze</a></h3>
                    <p class="contrast-summary">
                        Filmed movement and generated imagery are composited into a shifting audiovisual portrait.
                    </p>
                    <a class="project-link" href="/work/if-you-gaze">
                        Explore If you gaze <span aria-hidden="true">→</span>
                    </a>
                </div>
            </article>

            <article class="contrast-entry contrast-entry--robot">
                <a
                    class="contrast-media"
                    href="/work/robot-painting-system"
                    aria-label="Explore Robot Painting System"
                >
                    <img
                        src="/media/portfolio/robot-painting-system/image4.jpg"
                        alt="Resulting painting with a paint-covered ball and overlapping trails of red, blue, yellow, white, and dark paint"
                        width="1416"
                        height="1374"
                        loading="lazy"
                    />
                </a>
                <div class="contrast-details">
                    <p class="contrast-meta">
                        <time datetime="2022">2022</time> · Robotic Painting / Physical Computing
                    </p>
                    <h3><a href="/work/robot-painting-system">Robot Painting System</a></h3>
                    <p class="contrast-summary">
                        A robotic arm moves a paint-covered ball across a rotating canvas, turning mechanical motion into a physical painting.
                    </p>
                    <a class="project-link" href="/work/robot-painting-system">
                        Explore Robot Painting System <span aria-hidden="true">→</span>
                    </a>
                </div>
            </article>
        </div>
    </section>

    <section class="selected-index" aria-labelledby="selected-index-title">
        <div class="section-heading">
            <h2 id="selected-index-title">Selected Live &amp; Archive</h2>
            <div class="section-heading-links">
                <a href="/live">Live <span aria-hidden="true">→</span></a>
                <a href="/archive">Archive <span aria-hidden="true">→</span></a>
            </div>
        </div>

        <ul class="index-list">
            <li>
                <a class="index-row" href="/live#wyxx-0seconds">
                    <span class="index-section">Live</span>
                    <span class="index-title">adidas Originals EQUIPMENT — <span class="nowrap">WYXX × 0seconds</span></span>
                    <span class="index-summary">Realtime audiovisual performance · Layer 41, 2024</span>
                    <span class="index-arrow" aria-hidden="true">→</span>
                </a>
            </li>
            <li>
                <a class="index-row" href="/live#masio-vol-1">
                    <span class="index-section">Live</span>
                    <span class="index-title">Seoul Community Radio × MASIO Vol.1</span>
                    <span class="index-summary">Realtime audio-reactive visuals across five DJ sets</span>
                    <span class="index-arrow" aria-hidden="true">→</span>
                </a>
            </li>
            <li>
                <a class="index-row" href="/archive#oumtt-human-exhibition">
                    <span class="index-section">Archive</span>
                    <span class="index-title">OUMTT — Human Exhibition: 空</span>
                    <span class="index-summary">Projection video for an immersive dance performance exhibition</span>
                    <span class="index-arrow" aria-hidden="true">→</span>
                </a>
            </li>
            <li>
                <a class="index-row" href="/archive#yune-pinku-heartbeat">
                    <span class="index-section">Archive</span>
                    <span class="index-title">yunè pinku — Heartbeat</span>
                    <span class="index-summary">AI-generated music video</span>
                    <span class="index-arrow" aria-hidden="true">→</span>
                </a>
            </li>
        </ul>
    </section>
</main>

<style>
    .home-page {
        --page-ink: #171715;
        --page-muted: #686761;
        --page-rule: #d9d8d2;
        width: min(100% - 48px, 1440px);
        margin-inline: auto;
        padding: clamp(20px, 3vw, 44px) 0 120px;
        color: var(--page-ink);
    }

    /* Opening stage */
    .opening-stage {
        display: grid;
        grid-template-columns: minmax(300px, 460px) minmax(0, 1fr);
        grid-template-rows: auto auto;
        grid-template-areas:
            'intro media'
            'controls media';
        column-gap: clamp(36px, 6vw, 96px);
        row-gap: clamp(24px, 3vw, 36px);
        align-items: center;
        min-height: min(calc(100dvh - 110px), 780px);
    }

    .stage-intro {
        grid-area: intro;
        align-self: end;
        min-width: 0;
    }

    .stage-intro h1 {
        margin: 0;
        font-size: clamp(52px, 6.4vw, 92px);
        font-weight: 400;
        letter-spacing: -0.048em;
        line-height: 0.92;
    }

    .artist-line {
        max-width: 40ch;
        margin: 18px 0 0;
        color: #3f3f3b;
        font-size: clamp(14.5px, 1.25vw, 16px);
        line-height: 1.55;
        text-wrap: pretty;
    }

    .work-plaque {
        margin-top: clamp(28px, 3.6vw, 44px);
        padding-top: 18px;
        border-top: 1px solid var(--page-rule);
    }

    .plaque-title {
        margin: 0;
        font-size: clamp(19px, 1.8vw, 24px);
        font-weight: 400;
        letter-spacing: -0.025em;
        line-height: 1.2;
        font-variant-numeric: tabular-nums;
    }

    .plaque-medium {
        margin: 5px 0 0;
        color: var(--page-muted);
        font-size: 13.5px;
        line-height: 1.45;
    }

    .stage-media {
        grid-area: media;
        min-width: 0;
        display: flex;
        justify-content: flex-end;
    }

    .stage-player {
        width: min(100%, 560px, max(280px, calc(70vh * 0.8)));
        width: min(100%, 560px, max(280px, calc(70dvh * 0.8)));
    }

    .video-frame {
        position: relative;
        width: 100%;
        background: #111;
    }

    .video-frame video {
        display: block;
        width: 100%;
        height: auto;
        aspect-ratio: 4 / 5;
        background: #111;
    }

    .video-surface-toggle {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        cursor: pointer;
    }

    .video-surface-toggle:focus-visible {
        outline: 2px solid var(--page-ink);
        outline-offset: 4px;
    }

    /* Hairline timeline */
    .timeline {
        margin-top: 10px;
    }

    .timeline-track-wrap {
        --track-h: 28px;
        --thumb-h: 12px;
        position: relative;
        height: var(--track-h);
        display: flex;
        align-items: center;
    }

    .timeline-rail {
        position: relative;
        width: 100%;
        height: 1px;
        background: #d6d5ce;
        pointer-events: none;
    }

    .timeline-cue-window {
        position: absolute;
        top: -2px;
        height: 5px;
        background: #a5a49c;
        transition: background-color 140ms ease;
    }

    .timeline-cue-window.is-active {
        background: var(--page-ink);
    }

    .timeline-progress {
        position: absolute;
        top: -0.5px;
        left: 0;
        height: 2px;
        background: var(--page-ink);
    }

    .timeline-scrubber {
        position: absolute;
        inset: 0;
        width: 100%;
        height: var(--track-h);
        margin: 0;
        padding: 0;
        border: 0;
        background: transparent;
        appearance: none;
        cursor: pointer;
    }

    .timeline-scrubber::-webkit-slider-runnable-track {
        height: var(--track-h);
        background: transparent;
        border: 0;
    }

    .timeline-scrubber::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 6px;
        height: var(--thumb-h);
        margin-top: calc((var(--track-h) - var(--thumb-h)) / 2);
        border: 0;
        border-radius: 0;
        background: var(--page-ink);
    }

    .timeline-scrubber::-moz-range-track {
        height: var(--track-h);
        background: transparent;
        border: 0;
    }

    .timeline-scrubber::-moz-range-thumb {
        width: 6px;
        height: var(--thumb-h);
        border: 0;
        border-radius: 0;
        background: var(--page-ink);
    }

    @media (pointer: coarse) {
        .timeline-track-wrap {
            --track-h: 36px;
        }
    }

    .timeline-scrubber:focus-visible {
        outline: 2px solid var(--page-ink);
        outline-offset: 2px;
    }

    .timeline-meta {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 12px;
        margin-top: 2px;
        color: var(--page-muted);
        font-size: 12px;
        font-variant-numeric: tabular-nums;
        line-height: 1.3;
    }

    .timeline-note {
        font-size: 11.5px;
        letter-spacing: 0.01em;
        transition: color 140ms ease;
    }

    .timeline-note.is-active {
        color: var(--page-ink);
    }

    /* Controls & moment cue */
    .stage-controls {
        grid-area: controls;
        align-self: start;
        min-width: 0;
    }

    .moment-cue {
        padding-left: 14px;
        border-left: 2px solid var(--page-rule);
        transition: border-color 140ms ease;
    }

    .moment-cue.is-active {
        border-left-color: var(--page-ink);
    }

    .moment-range {
        margin: 0;
        font-size: 13px;
        font-weight: 500;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.03em;
        line-height: 1.3;
    }

    .moment-description {
        max-width: 38ch;
        margin: 6px 0 0;
        color: #464640;
        font-size: 14px;
        line-height: 1.55;
        text-wrap: pretty;
    }

    .playback-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px 18px;
        margin-top: 24px;
    }

    .listen-button {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        min-block-size: 40px;
        padding: 0 18px;
        border: 1px solid var(--page-ink);
        border-radius: 0;
        background: var(--page-ink);
        color: #fff;
        font: 400 13.5px/1 var(--font-sans);
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.01em;
        cursor: pointer;
        transition: background-color 140ms ease, color 140ms ease;
    }

    .listen-button:hover {
        background: #2e2e2a;
        border-color: #2e2e2a;
    }

    .listen-button[aria-pressed='true'] {
        background: #fff;
        color: var(--page-ink);
    }

    .listen-button:focus-visible,
    .full-button:focus-visible,
    .stage-work-link:focus-visible,
    .section-heading a:focus-visible,
    .project-link:focus-visible,
    .contrast-media:focus-visible,
    .contrast-details h3 a:focus-visible {
        outline: 2px solid var(--page-ink);
        outline-offset: 4px;
    }

    .button-icon {
        width: 11px;
        height: 11px;
        flex-shrink: 0;
    }

    .full-button {
        min-block-size: 40px;
        padding: 0 2px;
        border: 0;
        background: transparent;
        color: var(--page-ink);
        font: 400 13.5px/1 var(--font-sans);
        font-variant-numeric: tabular-nums;
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-decoration-color: rgb(23 23 21 / 28%);
        text-underline-offset: 4px;
        cursor: pointer;
        transition: text-decoration-color 140ms ease;
    }

    .full-button:hover {
        text-decoration-color: currentColor;
    }

    .play-error {
        margin: 12px 0 0;
        color: var(--page-muted);
        font-size: 13px;
        line-height: 1.45;
    }

    .stage-work-link {
        display: inline-block;
        margin-top: 22px;
        color: inherit;
        font-size: 14px;
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-decoration-color: rgb(23 23 21 / 28%);
        text-underline-offset: 4px;
        transition: text-decoration-color 140ms ease;
    }

    .stage-work-link:hover {
        text-decoration-color: currentColor;
    }

    /* Section 2: Material contrast pair */
    .selected-work {
        margin-top: clamp(96px, 12vw, 164px);
    }

    .section-heading {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 24px;
        margin-bottom: clamp(32px, 4.5vw, 56px);
    }

    .section-heading h2 {
        margin: 0;
        font-size: clamp(21px, 2.2vw, 30px);
        font-weight: 400;
        letter-spacing: -0.025em;
    }

    .section-heading a,
    .project-link {
        color: inherit;
        font-size: 14px;
        text-underline-offset: 4px;
    }

    .material-pair {
        display: grid;
        grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.9fr);
        gap: clamp(32px, 5vw, 76px);
        align-items: start;
    }

    .contrast-entry {
        min-width: 0;
    }

    .contrast-media {
        display: block;
        min-width: 0;
    }

    .contrast-media img {
        display: block;
        width: 100%;
        height: auto;
    }

    .contrast-details {
        margin-top: 20px;
    }

    .contrast-meta {
        margin: 0;
        color: var(--page-muted);
        font-size: 12.5px;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.02em;
        line-height: 1.45;
    }

    .contrast-details h3 {
        margin: 10px 0 0;
        font-size: clamp(26px, 2.8vw, 40px);
        font-weight: 400;
        letter-spacing: -0.03em;
        line-height: 1.08;
        text-wrap: balance;
    }

    .contrast-details h3 a {
        color: inherit;
        text-decoration: none;
    }

    .contrast-details h3 a:hover {
        text-decoration: underline;
        text-decoration-thickness: 1px;
        text-underline-offset: 6px;
    }

    .contrast-summary {
        max-width: 48ch;
        margin: 12px 0 0;
        color: #3f3f3b;
        font-size: 15.5px;
        line-height: 1.55;
        text-wrap: pretty;
    }

    .project-link {
        display: inline-block;
        margin-top: 18px;
    }

    /* Section 3: Selected Live & Archive index */
    .selected-index {
        margin-top: clamp(96px, 13vw, 172px);
    }

    .section-heading-links {
        display: flex;
        flex-wrap: wrap;
        gap: 12px 24px;
    }

    .index-list {
        list-style: none;
        margin: 0;
        padding: 0;
        border-top: 1px solid var(--page-rule);
    }

    .index-list li {
        border-bottom: 1px solid var(--page-rule);
    }

    .index-row {
        display: grid;
        grid-template-columns: 88px minmax(0, 1.15fr) minmax(0, 1fr) auto;
        align-items: baseline;
        gap: 10px clamp(16px, 3vw, 40px);
        padding-block: clamp(18px, 2.2vw, 24px);
        color: inherit;
        text-decoration: none;
    }

    .index-row:hover .index-title {
        text-decoration: underline;
        text-underline-offset: 4px;
        text-decoration-thickness: 1px;
    }

    .index-row:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 4px;
    }

    .index-section {
        color: var(--page-muted);
        font-size: 11.5px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
    }

    .index-title {
        min-width: 0;
        font-size: clamp(17px, 1.65vw, 22px);
        font-weight: 400;
        letter-spacing: -0.025em;
        line-height: 1.3;
        text-wrap: balance;
    }

    .nowrap {
        white-space: nowrap;
    }

    .index-summary {
        min-width: 0;
        color: var(--page-muted);
        font-size: 14px;
        line-height: 1.5;
        text-wrap: pretty;
    }

    .index-arrow {
        color: var(--page-muted);
        font-size: 14px;
    }

    .index-row:hover .index-arrow {
        color: inherit;
    }

    @media (max-width: 800px) {
        .home-page {
            width: min(100% - 32px, 1440px);
            padding-top: 28px;
        }

        .opening-stage {
            grid-template-columns: minmax(0, 1fr);
            grid-template-rows: auto auto auto;
            grid-template-areas:
                'intro'
                'media'
                'controls';
            row-gap: 24px;
            min-height: 0;
        }

        .stage-intro {
            align-self: start;
        }

        .stage-intro h1 {
            font-size: clamp(52px, 15vw, 84px);
        }

        .artist-line {
            margin-top: 14px;
        }

        .work-plaque {
            margin-top: 24px;
            padding-top: 14px;
        }

        .stage-media {
            justify-content: stretch;
        }

        .stage-player {
            width: 100%;
        }

        .playback-actions {
            margin-top: 20px;
        }

        .selected-work {
            margin-top: 88px;
        }

        .material-pair {
            grid-template-columns: minmax(0, 1fr);
            gap: 64px;
        }

        .selected-index {
            margin-top: 88px;
        }

        .index-row {
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 6px 16px;
        }

        .index-section {
            grid-column: 1;
        }

        .index-arrow {
            grid-column: 2;
            grid-row: 1 / span 2;
            align-self: center;
        }

        .index-title,
        .index-summary {
            grid-column: 1;
        }
    }

    @media (max-width: 480px) {
        .stage-intro h1 {
            font-size: clamp(48px, 15vw, 72px);
        }

        .timeline-note {
            display: none;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .timeline-cue-window,
        .timeline-note,
        .moment-cue,
        .listen-button,
        .full-button,
        .stage-work-link {
            transition: none;
        }
    }
</style>
