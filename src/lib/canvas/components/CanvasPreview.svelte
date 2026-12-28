<script lang="ts">
	import { videos } from '$lib/canvas/data/videos';
	import { canvas, toggleCanvasMute } from '$lib/canvas/state/canvas.svelte';
	import { tick } from 'svelte';

	let {
		onRegisterPlayback
	}: {
		onRegisterPlayback?: (callback: () => void) => void;
	} = $props();

	let videoElement = $state<HTMLVideoElement>();
	let audioElement = $state<HTMLAudioElement>();
	let volumeAnchor = $state<HTMLDivElement>();
	let volumeOpen = $state(false);
	let suppressNextSurfaceClick = false;
	let isScrubbing = false;
	let audioAutoplayBlocked = $state(false);

	$effect(() => {
		if (!volumeOpen) return;

		function handlePointerDown(event: PointerEvent) {
			if (volumeAnchor && !volumeAnchor.contains(event.target as Node)) {
				volumeOpen = false;
				suppressNextSurfaceClick = true;
				setTimeout(() => {
					suppressNextSurfaceClick = false;
				}, 0);
			}
		}

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === 'Escape') {
				volumeOpen = false;
			}
		}

		window.addEventListener('pointerdown', handlePointerDown);
		window.addEventListener('keydown', handleKeyDown);

		return () => {
			window.removeEventListener('pointerdown', handlePointerDown);
			window.removeEventListener('keydown', handleKeyDown);
		};
	});

	const selectedVideo = $derived(
		videos.find((video) => video.id === canvas.selectedVideo)
	);

	const activeAudioSrc = $derived(
		canvas.audioUrl || selectedVideo?.audio || null
	);

	const progressPercent = $derived.by(() => {
		if (!Number.isFinite(canvas.duration) || canvas.duration <= 0) return 0;
		const pct = (canvas.currentTime / canvas.duration) * 100;
		return Math.min(100, Math.max(0, pct));
	});

	function formatTime(seconds: number) {
		if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
		const whole = Math.floor(seconds);
		const mins = Math.floor(whole / 60);
		const secs = whole % 60;
		return `${mins}:${secs.toString().padStart(2, '0')}`;
	}

	function syncProgressFrom(element: HTMLMediaElement | undefined) {
		if (!element) return;
		if (Number.isFinite(element.duration) && element.duration > 0) {
			canvas.duration = element.duration;
		}
		if (!isScrubbing) {
			canvas.currentTime = element.currentTime;
		}
	}

	function handleSeek(event: Event) {
		const target = event.currentTarget as HTMLInputElement;
		const next = Number(target.value);
		if (!Number.isFinite(next) || canvas.duration <= 0) return;

		canvas.currentTime = next;

		if (audioElement && activeAudioSrc) {
			const maxAudio =
				Number.isFinite(audioElement.duration) && audioElement.duration > 0
					? audioElement.duration
					: next;
			audioElement.currentTime = Math.min(Math.max(0, next), maxAudio);
		}

		if (videoElement && Number.isFinite(videoElement.duration) && videoElement.duration > 0) {
			videoElement.currentTime =
				audioElement && activeAudioSrc
					? next % videoElement.duration
					: Math.min(Math.max(0, next), videoElement.duration);
		}
	}

	function togglePlayback() {
		if (!videoElement) return;

		// If video is silently looping because browser autoplay blocked unmuted audio,
		// treat the first tap on the surface as unmute + start audio rather than pausing.
		if (!videoElement.paused && audioElement && activeAudioSrc && audioAutoplayBlocked) {
			audioAutoplayBlocked = false;
			canvas.videoMuted = false;
			audioElement.muted = false;
			audioElement.currentTime = videoElement.currentTime;
			audioElement.play().catch(() => {
				// Ignore if still blocked.
			});
			return;
		}

		if (videoElement.paused) {
			if (audioElement && Number.isFinite(videoElement.duration) && videoElement.duration > 0) {
				videoElement.currentTime = audioElement.currentTime % videoElement.duration;
			}

			const videoPlay = videoElement.play();

			videoPlay.catch(() => {
				canvas.isPlaying = false;
			});

			if (audioElement) {
				audioAutoplayBlocked = false;
				audioElement.play().catch(() => {
					// Audio playback can fail independently.
				});
			}
		} else {
			videoElement.pause();
			audioElement?.pause();
		}
	}

	function handleSurfaceClick() {
		if (suppressNextSurfaceClick) {
			suppressNextSurfaceClick = false;
			return;
		}
		togglePlayback();
	}

	// videoElement가 만들어진 뒤 부모에게 제어 함수를 전달
	$effect(() => {
		if (videoElement) {
			onRegisterPlayback?.(togglePlayback);
		}
	});

	// 볼륨 및 음소거 해제 시 차단되었던 분리 오디오 재개
	$effect(() => {
		const vol = canvas.volume;
		const muted = canvas.videoMuted;
		if (videoElement) {
			videoElement.volume = vol;
		}
		if (audioElement) {
			audioElement.volume = vol;
			if (!muted && audioAutoplayBlocked && videoElement && !videoElement.paused) {
				audioAutoplayBlocked = false;
				audioElement.muted = false;
				audioElement.currentTime = videoElement.currentTime;
				audioElement.play().catch(() => {
					// Ignore if still blocked.
				});
			}
		}
	});

	// Source 변경 시 자동 재생 (분리 오디오 포함 동기화)
	$effect(() => {
		const videoId = canvas.selectedVideo;
		const audioSrc = activeAudioSrc;

		if (!videoId || !videoElement) return;

		canvas.currentTime = 0;
		canvas.duration = 0;
		audioAutoplayBlocked = false;

		tick().then(() => {
			if (!videoElement) return;

			videoElement.currentTime = 0;

			if (audioElement && audioSrc) {
				audioElement.currentTime = 0;
			}

			videoElement.play().catch(() => {
				canvas.isPlaying = false;
			});

			if (audioElement && audioSrc) {
				audioElement.play().catch(() => {
					// Browser autoplay policy blocked unmuted audio; reflect muted state accurately.
					audioAutoplayBlocked = true;
					canvas.videoMuted = true;
				});
			}
		});
	});
</script>



<div class="preview">
	<div class="video">
		{#if canvas.selectedVideo}
			<video
				bind:this={videoElement}
				src={selectedVideo?.video}
				poster={selectedVideo?.poster}
				loop
				playsinline
				muted={canvas.videoMuted || Boolean(activeAudioSrc)}
				onplay={() => (canvas.isPlaying = true)}
				onpause={() => (canvas.isPlaying = false)}
				ontimeupdate={() => {
					if (!activeAudioSrc || audioAutoplayBlocked || audioElement?.paused) {
						syncProgressFrom(videoElement);
					}
				}}
				onloadedmetadata={() => {
					if (!activeAudioSrc || audioAutoplayBlocked || audioElement?.paused) {
						syncProgressFrom(videoElement);
					}
				}}
				ondurationchange={() => {
					if (!activeAudioSrc || audioAutoplayBlocked || audioElement?.paused) {
						syncProgressFrom(videoElement);
					}
				}}
			>
				<track kind="captions" />
			</video>

			<button
				type="button"
				class="playback-surface"
				onclick={handleSurfaceClick}
				aria-label={audioAutoplayBlocked ? 'Unmute and play audio' : canvas.isPlaying ? 'Pause canvas preview' : 'Play canvas preview'}
			></button>
		{:else}
			<div class="placeholder">
				No video selected
			</div>
		{/if}
		{#if activeAudioSrc}
			<audio
				bind:this={audioElement}
				src={activeAudioSrc}
				loop
				muted={canvas.videoMuted}
				ontimeupdate={() => syncProgressFrom(audioElement)}
				onloadedmetadata={() => syncProgressFrom(audioElement)}
				ondurationchange={() => syncProgressFrom(audioElement)}
			></audio>
		{/if}
	</div>

	<div
		class="overlay"
		class:compact={canvas.previewMode === 'compact'}
		class:hidden-mode={canvas.previewMode === 'hidden'}
	>
		{#if canvas.selectedVideo && !canvas.isPlaying}
			<div class="pause-indicator" aria-hidden="true">
				<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<polygon points="8,5 20,12 8,19" />
				</svg>
			</div>
		{/if}

		<div class="bottom">
			<div
				class="track"
				class:compact={canvas.previewMode === 'compact'}
				class:minimal={canvas.previewMode === 'hidden'}
			>
				{#if canvas.previewMode === 'expanded'}
					{#if selectedVideo?.artwork}
						<img
							class="artwork"
							src={selectedVideo.artwork}
							alt=""
						/>
					{:else}
						<div class="artwork placeholder-artwork"></div>
					{/if}

					<div class="track-info">
						<div class="title">{canvas.title || 'Track title'}</div>
						<div class="artist">
							{canvas.artist || 'Artist name'}
						</div>
					</div>
				{:else if canvas.previewMode === 'compact'}
					<div class="track-info compact-line">
						<span class="compact-title">{canvas.title || 'Track title'}</span>{#if canvas.artist.trim()}<span class="compact-artist"> · {canvas.artist.trim()}</span>{/if}
					</div>
				{/if}

				<div class="track-actions">
					<div class="volume-anchor" bind:this={volumeAnchor}>
						{#if volumeOpen}
							<div class="volume-popover" role="group" aria-label="Volume control">
								<span class="volume-pct">{canvas.videoMuted ? '0' : Math.round(canvas.volume * 100)}</span>

								<input
									class="volume-range"
									type="range"
									min="0"
									max="1"
									step="0.01"
									value={canvas.videoMuted ? 0 : canvas.volume}
									oninput={(event) => {
										const next = Number(event.currentTarget.value);
										canvas.volume = next;
										canvas.videoMuted = next === 0;
									}}
									aria-label="Volume"
								/>

								<button
									class="popover-mute"
									type="button"
									onclick={toggleCanvasMute}
									aria-label={canvas.videoMuted ? 'Unmute audio' : 'Mute audio'}
									aria-pressed={canvas.videoMuted}
								>
									{#if canvas.videoMuted || canvas.volume === 0}
										<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
											<path d="M11 5 6 9H3v6h3l5 4V5Z" />
											<path d="m17 9 4 4" />
											<path d="m21 9-4 4" />
										</svg>
									{:else}
										<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
											<path d="M11 5 6 9H3v6h3l5 4V5Z" />
											<path d="M15.5 8.5a5 5 0 0 1 0 7" />
											<path d="M18 6a9 9 0 0 1 0 12" />
										</svg>
									{/if}
								</button>
							</div>
						{/if}

						<button
							class="mute-button"
							class:open={volumeOpen}
							type="button"
							onclick={() => (volumeOpen = !volumeOpen)}
							aria-label="Toggle volume slider"
							aria-expanded={volumeOpen}
						>
							{#if canvas.videoMuted || canvas.volume === 0}
								<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
									<path d="M11 5 6 9H3v6h3l5 4V5Z" />
									<path d="m17 9 4 4" />
									<path d="m21 9-4 4" />
								</svg>
							{:else}
								<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
									<path d="M11 5 6 9H3v6h3l5 4V5Z" />
									<path d="M15.5 8.5a5 5 0 0 1 0 7" />
									<path d="M18 6a9 9 0 0 1 0 12" />
								</svg>
							{/if}
						</button>
					</div>
				</div>
			</div>

			{#if canvas.previewMode === 'expanded'}
				<div class="progress">
					<div class="progress-track" aria-hidden="true">
						<div class="progress-bar" style:width={`${progressPercent}%`}></div>
					</div>
					<input
						type="range"
						class="progress-scrubber"
						min="0"
						max={canvas.duration || 0}
						step="0.01"
						value={canvas.currentTime}
						aria-label="Seek playback position"
						aria-valuetext={`${formatTime(canvas.currentTime)} of ${formatTime(canvas.duration)}`}
						onclick={(event) => event.stopPropagation()}
						onpointerdown={() => (isScrubbing = true)}
						onpointerup={() => (isScrubbing = false)}
						onpointercancel={() => (isScrubbing = false)}
						onchange={() => (isScrubbing = false)}
						onblur={() => (isScrubbing = false)}
						oninput={handleSeek}
					/>
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.preview {
		position: relative;
		width: min(100%, 420px);
		aspect-ratio: 9 / 16;
		margin: 0 auto;
		overflow: hidden;
		background: #111;
		border-radius: 12px;
	}

	.video {
		position: absolute;
		inset: 0;
	}

	video {
		width: 100%;
		height: 100%;
		display: block;
		object-fit: cover;
	}

	.playback-surface {
		position: absolute;
		inset: 0;
		z-index: 1;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		background: transparent;
		cursor: pointer;
	}

	.playback-surface:focus-visible {
		outline: 2px solid rgba(255, 255, 255, 0.85);
		outline-offset: -3px;
		border-radius: 12px;
	}

	.placeholder {
		width: 100%;
		height: 100%;
		display: grid;
		place-items: center;
		color: #777;
		font-size: 14px;
	}

	.overlay {
		position: absolute;
		inset: 0;
		z-index: 2;
		padding: 16px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		pointer-events: none;
	}

	/* 하단 전체를 덮는 부드러운 검정 그라데이션 */
	.overlay::after {
		content: '';
		position: absolute;
		inset: 42% -16px -16px;
		z-index: 0;
		pointer-events: none;
		background: linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0),
			rgba(0, 0, 0, 0.18) 18%,
			rgba(0, 0, 0, 0.55) 58%,
			rgba(0, 0, 0, 0.88) 100%
		);
	}

	.overlay.compact::after {
		inset: 74% -16px -16px;
		background: linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0),
			rgba(0, 0, 0, 0.28) 45%,
			rgba(0, 0, 0, 0.62) 100%
		);
	}

	.overlay.hidden-mode::after {
		display: none;
	}

	.pause-indicator {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 1;
		width: 56px;
		height: 56px;
		display: grid;
		place-items: center;
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 50%;
		background: rgba(10, 10, 10, 0.56);
		backdrop-filter: blur(8px);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
		color: white;
		pointer-events: none;
	}

	.pause-indicator svg {
		display: block;
	}

	.bottom {
		position: relative;
		z-index: 2;
		width: 100%;
		pointer-events: none;
	}

	.track {
		position: relative;
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 14px;
		padding: 0 2px;
	}

	.track.compact {
		margin-bottom: 0;
	}

	.track.minimal {
		justify-content: flex-end;
		margin-bottom: 0;
		padding: 0;
	}

	.track-info {
		min-width: 0;
		flex: 1;
	}

	.compact-line {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 13px;
		line-height: 1.25;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
	}

	.compact-title {
		color: white;
		font-weight: 600;
	}

	.compact-artist {
		color: rgba(255, 255, 255, 0.68);
		font-weight: 400;
	}

	.artwork {
		flex: 0 0 auto;
		width: 42px;
		height: 42px;

		object-fit: cover;
		border-radius: 4px;

		background: rgba(255, 255, 255, 0.12);
	}

	.placeholder-artwork {
		background: linear-gradient(
			135deg,
			rgba(255, 255, 255, 0.16),
			rgba(255, 255, 255, 0.04)
		);
	}


	.title {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

		color: white;
		font-size: 14px;
		font-weight: 600;
		line-height: 1.2;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
	}

	.artist {
		margin-top: 3px;

		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;

		color: rgba(255, 255, 255, 0.72);
		font-size: 12px;
		line-height: 1.2;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
	}

	.progress {
		position: relative;
		height: 24px;
		margin: -11px 0;
		display: flex;
		align-items: center;
		pointer-events: auto;
	}

	.progress-track {
		position: relative;
		width: 100%;
		height: 2px;
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.3);
		overflow: hidden;
		transition: height 120ms ease;
	}

	.progress:hover .progress-track,
	.progress:focus-within .progress-track {
		height: 4px;
	}

	.progress-bar {
		width: 0%;
		height: 100%;
		background: white;
	}

	.progress-scrubber {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		padding: 0;
		border: 0;
		appearance: none;
		-webkit-appearance: none;
		background: transparent;
		cursor: pointer;
	}

	.progress-scrubber:focus-visible {
		outline: 2px solid rgba(255, 255, 255, 0.85);
		outline-offset: 2px;
		border-radius: 4px;
	}

	.progress-scrubber::-webkit-slider-runnable-track {
		height: 4px;
		border: 0;
		background: transparent;
	}

	.progress-scrubber::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		width: 10px;
		height: 10px;
		margin-top: -3px;
		border: 0;
		border-radius: 50%;
		background: white;
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
		opacity: 0;
		transform: scale(0.75);
		transition:
			opacity 120ms ease,
			transform 120ms ease;
	}

	.progress:hover .progress-scrubber::-webkit-slider-thumb,
	.progress:focus-within .progress-scrubber::-webkit-slider-thumb,
	.progress-scrubber:active::-webkit-slider-thumb {
		opacity: 1;
		transform: scale(1);
	}

	.progress-scrubber::-moz-range-track {
		height: 4px;
		border: 0;
		background: transparent;
	}

	.progress-scrubber::-moz-range-thumb {
		width: 10px;
		height: 10px;
		border: 0;
		border-radius: 50%;
		background: white;
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
		opacity: 0;
		transform: scale(0.75);
		transition:
			opacity 120ms ease,
			transform 120ms ease;
	}

	.progress:hover .progress-scrubber::-moz-range-thumb,
	.progress:focus-within .progress-scrubber::-moz-range-thumb,
	.progress-scrubber:active::-moz-range-thumb {
		opacity: 1;
		transform: scale(1);
	}

	.track-actions {
		flex: 0 0 auto;
		display: flex;
		align-items: center;
		gap: 8px;
		pointer-events: auto;
	}

	.volume-anchor {
		position: relative;
		display: flex;
		align-items: center;
	}

	.volume-popover {
		position: absolute;
		left: 50%;
		bottom: calc(100% + 10px);
		transform: translateX(-50%);
		z-index: 4;

		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;

		width: 34px;
		padding: 9px 0 6px;

		border: 1px solid rgba(255, 255, 255, 0.16);
		border-radius: 999px;
		background: rgba(12, 12, 12, 0.82);
		backdrop-filter: blur(10px);
		box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
	}

	.popover-mute {
		flex: 0 0 auto;
		width: 22px;
		height: 22px;
		display: grid;
		place-items: center;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: rgba(255, 255, 255, 0.82);
		cursor: pointer;
	}

	.popover-mute:hover {
		color: white;
		background: rgba(255, 255, 255, 0.1);
	}

	.popover-mute:focus-visible,
	.mute-button:focus-visible {
		outline: 2px solid white;
		outline-offset: 2px;
	}

	.volume-range {
		width: 14px;
		height: 80px;
		margin: 0;
		writing-mode: vertical-lr;
		direction: rtl;
		accent-color: white;
		cursor: pointer;
	}

	.volume-pct {
		color: rgba(255, 255, 255, 0.72);
		font-size: 9px;
		line-height: 1;
		font-variant-numeric: tabular-nums;
	}

	.mute-button {
		position: relative;
		z-index: 2;

		width: 34px;
		height: 34px;

		display: grid;
		place-items: center;

		padding: 0;
		border: 1px solid rgba(255, 255, 255, 0.14);
		border-radius: 50%;

		background: rgba(10, 10, 10, 0.45);
		backdrop-filter: blur(6px);
		color: white;

		cursor: pointer;
		pointer-events: auto;
		opacity: 0.85;
		transition:
			opacity 120ms ease,
			background 120ms ease,
			border-color 120ms ease;
	}

	.mute-button:hover,
	.mute-button.open {
		opacity: 1;
		background: rgba(10, 10, 10, 0.72);
		border-color: rgba(255, 255, 255, 0.32);
	}

	.mute-button svg,
	.popover-mute svg {
		display: block;
	}

</style>