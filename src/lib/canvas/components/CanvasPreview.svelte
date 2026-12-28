<script lang="ts">
	import { videos } from '$lib/canvas/data/videos';
	import { canvas, toggleCanvasMute } from '$lib/canvas/state/canvas.svelte';
	import { tick } from 'svelte';

	let {
		onRegisterPlayback
	}: {
		onRegisterPlayback?: (actions: {
			togglePlayback: () => void;
			enableAudio: () => void;
		}) => void;
	} = $props();

	let videoElement = $state<HTMLVideoElement>();
	let audioElement = $state<HTMLAudioElement>();
	let volumeAnchor = $state<HTMLDivElement>();
	let volumeOpen = $state(false);
	let suppressNextSurfaceClick = false;
	let isScrubbing = false;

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

	function syncAudioToVideoTime() {
		if (!videoElement || !audioElement) return;
		const maxAudio =
			Number.isFinite(audioElement.duration) && audioElement.duration > 0
				? audioElement.duration
				: videoElement.currentTime;
		audioElement.currentTime = Math.min(Math.max(0, videoElement.currentTime), maxAudio);
	}

	function enableBlockedAudio() {
		if (canvas.volume === 0) {
			canvas.volume = 0.8;
		}
		canvas.videoMuted = false;
		canvas.audioBlocked = false;

		if (!audioElement || !activeAudioSrc || !videoElement) return;

		audioElement.muted = false;
		audioElement.volume = canvas.volume;

		if (!videoElement.paused) {
			syncAudioToVideoTime();
			audioElement.play().catch((err: unknown) => {
				if (err instanceof DOMException && err.name === 'AbortError') return;
				canvas.audioBlocked = true;
				canvas.videoMuted = true;
			});
		}
	}

	function pausePlayback() {
		videoElement?.pause();
		audioElement?.pause();
		canvas.isPlaying = false;
	}

	function playPlayback() {
		if (!videoElement) return;

		if (
			audioElement &&
			activeAudioSrc &&
			Number.isFinite(videoElement.duration) &&
			videoElement.duration > 0
		) {
			videoElement.currentTime = audioElement.currentTime % videoElement.duration;
		}

		videoElement.play().catch(() => {
			canvas.isPlaying = false;
		});

		if (audioElement && activeAudioSrc) {
			// If autoplay previously blocked audio (rather than manual user mute),
			// an explicit Play action retries audio unmuted.
			const retryUnmuted = canvas.audioBlocked;
			if (retryUnmuted) {
				if (canvas.volume === 0) canvas.volume = 0.8;
				canvas.videoMuted = false;
				canvas.audioBlocked = false;
				audioElement.volume = canvas.volume;
				audioElement.muted = false;
				syncAudioToVideoTime();
			} else {
				audioElement.muted = canvas.videoMuted;
			}

			audioElement.play().catch((err: unknown) => {
				if (err instanceof DOMException && err.name === 'AbortError') return;
				if (!audioElement?.muted) {
					canvas.audioBlocked = true;
					canvas.videoMuted = true;
				}
			});
		}
	}

	function togglePlayback() {
		if (!videoElement) return;

		if (videoElement.paused) {
			playPlayback();
		} else {
			pausePlayback();
		}
	}

	function handleSurfaceClick() {
		if (suppressNextSurfaceClick) {
			suppressNextSurfaceClick = false;
			return;
		}

		// When video is silently looping because browser autoplay blocked audio,
		// tapping the preview surface enables audio instead of pausing.
		if (
			videoElement &&
			!videoElement.paused &&
			audioElement &&
			activeAudioSrc &&
			canvas.audioBlocked
		) {
			enableBlockedAudio();
			return;
		}

		togglePlayback();
	}

	// videoElement가 만들어진 뒤 부모에게 제어 함수를 전달
	$effect(() => {
		if (videoElement) {
			onRegisterPlayback?.({
				togglePlayback,
				enableAudio: enableBlockedAudio
			});
		}
	});

	// 볼륨 및 음소거 상태 DOM 동기화
	$effect(() => {
		const vol = canvas.volume;
		const muted = canvas.videoMuted;
		if (videoElement) {
			videoElement.volume = vol;
		}
		if (audioElement) {
			audioElement.volume = vol;
			audioElement.muted = muted;
		}
	});

	// Source 변경 시 자동 재생 (분리 오디오 포함 동기화)
	$effect(() => {
		const videoId = canvas.selectedVideo;
		const audioSrc = activeAudioSrc;

		if (!videoId || !videoElement) return;

		let cancelled = false;
		canvas.currentTime = 0;
		canvas.duration = 0;
		canvas.audioBlocked = false;

		tick().then(() => {
			if (cancelled || !videoElement) return;

			videoElement.currentTime = 0;

			if (audioElement && audioSrc) {
				audioElement.currentTime = 0;
			}

			videoElement.play().catch(() => {
				if (cancelled) return;
				canvas.isPlaying = false;
			});

			if (audioElement && audioSrc) {
				const wasMuted = canvas.videoMuted;
				audioElement.muted = wasMuted;
				audioElement.play().catch((err: unknown) => {
					if (cancelled) return;
					if (err instanceof DOMException && err.name === 'AbortError') return;
					if (!wasMuted) {
						canvas.audioBlocked = true;
						canvas.videoMuted = true;
					}
				});
			}
		});

		return () => {
			cancelled = true;
		};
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
					if (!activeAudioSrc || canvas.audioBlocked || audioElement?.paused) {
						syncProgressFrom(videoElement);
					}
				}}
				onloadedmetadata={() => {
					if (!activeAudioSrc || canvas.audioBlocked || audioElement?.paused) {
						syncProgressFrom(videoElement);
					}
				}}
				ondurationchange={() => {
					if (!activeAudioSrc || canvas.audioBlocked || audioElement?.paused) {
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
				aria-label={canvas.audioBlocked && canvas.isPlaying && activeAudioSrc ? 'Tap to enable sound' : canvas.isPlaying ? 'Pause canvas preview' : 'Play canvas preview'}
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
		class:expanded={canvas.previewMode === 'expanded'}
		class:hidden-mode={canvas.previewMode === 'hidden'}
	>
		{#if canvas.previewMode !== 'hidden'}
			<div class="spotify-top" aria-hidden="true">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="m6 9 6 6 6-6" />
				</svg>

				<span class="spotify-context">{canvas.artist.trim() || '0seconds'}</span>

				<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
					<circle cx="12" cy="5" r="1.7" />
					<circle cx="12" cy="12" r="1.7" />
					<circle cx="12" cy="19" r="1.7" />
				</svg>
			</div>
		{/if}

		{#if canvas.selectedVideo && !canvas.isPlaying && canvas.previewMode !== 'expanded'}
			<div class="pause-indicator" aria-hidden="true">
				<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<polygon points="8,5 20,12 8,19" />
				</svg>
			</div>
		{:else if canvas.selectedVideo && canvas.isPlaying && canvas.audioBlocked && activeAudioSrc}
			<div
				class="audio-blocked-pill"
				class:expanded-pill={canvas.previewMode === 'expanded'}
				aria-hidden="true"
			>
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
					<path d="M11 5 6 9H3v6h3l5 4V5Z" />
					<path d="m17 9 4 4" />
					<path d="m21 9-4 4" />
				</svg>
				<span>Tap for sound</span>
			</div>
		{/if}

		<div class="bottom" class:expanded-bottom={canvas.previewMode === 'expanded'}>
			<div
				class="track"
				class:minimal={canvas.previewMode === 'hidden'}
			>
				{#if canvas.previewMode !== 'hidden'}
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
										if (next === 0) {
											canvas.videoMuted = true;
											canvas.audioBlocked = false;
										} else if (canvas.audioBlocked && canvas.isPlaying) {
											enableBlockedAudio();
										} else {
											canvas.videoMuted = false;
										}
									}}
									aria-label="Volume"
								/>

								<button
									class="popover-mute"
									type="button"
									onclick={() => {
										if (canvas.videoMuted && canvas.audioBlocked && canvas.isPlaying) {
											enableBlockedAudio();
										} else {
											toggleCanvasMute();
										}
									}}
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

			{#if canvas.previewMode !== 'hidden'}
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

			{#if canvas.previewMode === 'expanded'}
				<div class="spotify-timestamps" aria-hidden="true">
					<span>{formatTime(canvas.currentTime)}</span>
					<span>-{formatTime(Math.max(0, (canvas.duration || 0) - canvas.currentTime))}</span>
				</div>

				<div class="spotify-transport">
					<span class="transport-icon active-dot" aria-hidden="true">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
							<path d="M16 3h5v5" />
							<path d="M4 20 21 3" />
							<path d="M21 16v5h-5" />
							<path d="m15 15 6 6" />
							<path d="m4 4 5 5" />
						</svg>
					</span>

					<span class="transport-icon" aria-hidden="true">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
							<rect x="4" y="5" width="2.4" height="14" rx="1" />
							<polygon points="19,5 8.5,12 19,19" />
						</svg>
					</span>

					<button
						type="button"
						class="spotify-play-btn"
						onclick={(event) => {
							event.stopPropagation();
							togglePlayback();
						}}
						aria-label={canvas.isPlaying ? 'Pause' : 'Play'}
					>
						{#if canvas.isPlaying}
							<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<rect x="6" y="4" width="4" height="16" rx="1" />
								<rect x="14" y="4" width="4" height="16" rx="1" />
							</svg>
						{:else}
							<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<polygon points="7,4 20,12 7,20" />
							</svg>
						{/if}
					</button>

					<span class="transport-icon" aria-hidden="true">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
							<polygon points="5,5 15.5,12 5,19" />
							<rect x="17.6" y="5" width="2.4" height="14" rx="1" />
						</svg>
					</span>

					<span class="transport-icon" aria-hidden="true">
						<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
							<path d="m17 2 4 4-4 4" />
							<path d="M3 11v-1a4 4 0 0 1 4-4h14" />
							<path d="m7 22-4-4 4-4" />
							<path d="M21 13v1a4 4 0 0 1-4 4H3" />
						</svg>
					</span>
				</div>

				<div class="spotify-utility" aria-hidden="true">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
						<rect x="2" y="4" width="12" height="16" rx="2" />
						<circle cx="8" cy="14" r="2.2" />
						<path d="M18 8h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" />
					</svg>

					<div class="spotify-utility-right">
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
							<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
							<polyline points="16 6 12 2 8 6" />
							<line x1="12" y1="2" x2="12" y2="15" />
						</svg>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
							<line x1="3" y1="6" x2="21" y2="6" />
							<line x1="3" y1="12" x2="21" y2="12" />
							<line x1="3" y1="18" x2="15" y2="18" />
						</svg>
					</div>
				</div>

				<div class="spotify-card-peek" aria-hidden="true">
					<span>About the artist</span>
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
		padding: 14px 16px 16px;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		pointer-events: none;
	}

	.overlay.expanded {
		padding-bottom: 0;
	}

	/* 상단 스포티파이 미니멀 헤더 그라데이션 */
	.overlay::before {
		content: '';
		position: absolute;
		inset: 0 0 auto;
		height: 14%;
		z-index: 0;
		pointer-events: none;
		background: linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0.5) 0%,
			rgba(0, 0, 0, 0) 100%
		);
	}

	.overlay.hidden-mode::before {
		display: none;
	}

	/* Compact 하단 그라데이션 (실제 스포티파이 축소 상태) */
	.overlay::after {
		content: '';
		position: absolute;
		inset: 68% 0 0;
		z-index: 0;
		pointer-events: none;
		background: linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0),
			rgba(0, 0, 0, 0.35) 38%,
			rgba(0, 0, 0, 0.82) 100%
		);
	}

	/* Expanded 하단 그라데이션 (실제 스포티파이 전체 플레이어 UI 올라온 상태) */
	.overlay.expanded::after {
		inset: 44% 0 0;
		background: linear-gradient(
			to bottom,
			rgba(0, 0, 0, 0),
			rgba(0, 0, 0, 0.28) 22%,
			rgba(0, 0, 0, 0.72) 56%,
			rgba(0, 0, 0, 0.94) 100%
		);
	}

	.overlay.hidden-mode::after {
		display: none;
	}

	.spotify-top {
		position: relative;
		z-index: 2;
		margin-bottom: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		color: rgba(255, 255, 255, 0.92);
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
	}

	.spotify-context {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 11px;
		font-weight: 600;
		letter-spacing: 0.01em;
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

	.audio-blocked-pill {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 1;
		display: inline-flex;
		align-items: center;
		gap: 7px;
		padding: 8px 13px;
		border: 1px solid rgba(255, 255, 255, 0.24);
		border-radius: 999px;
		background: rgba(10, 10, 10, 0.68);
		backdrop-filter: blur(8px);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
		color: white;
		font-size: 12px;
		font-weight: 500;
		white-space: nowrap;
		pointer-events: none;
	}

	.audio-blocked-pill.expanded-pill {
		top: 34%;
	}

	.audio-blocked-pill svg {
		display: block;
		flex: 0 0 auto;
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
		margin-bottom: 10px;
		padding: 0 2px;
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

	.spotify-timestamps {
		display: flex;
		justify-content: space-between;
		margin-top: -2px;
		padding: 0 2px;
		color: rgba(255, 255, 255, 0.68);
		font-family: var(--font-mono);
		font-size: 10px;
		font-variant-numeric: tabular-nums;
	}

	.spotify-transport {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 8px 2px 10px;
		color: rgba(255, 255, 255, 0.9);
	}

	.transport-icon {
		display: grid;
		place-items: center;
		width: 28px;
		height: 28px;
		color: rgba(255, 255, 255, 0.78);
	}

	.transport-icon.active-dot {
		position: relative;
		color: #1ed760;
	}

	.transport-icon.active-dot::after {
		content: '';
		position: absolute;
		bottom: -1px;
		width: 3px;
		height: 3px;
		border-radius: 50%;
		background: #1ed760;
	}

	.spotify-play-btn {
		width: 48px;
		height: 48px;
		display: grid;
		place-items: center;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: white;
		color: black;
		cursor: pointer;
		pointer-events: auto;
		transition: transform 100ms ease;
	}

	.spotify-play-btn:hover {
		transform: scale(1.04);
	}

	.spotify-play-btn:focus-visible {
		outline: 2px solid white;
		outline-offset: 3px;
	}

	.spotify-utility {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 0 2px 10px;
		color: rgba(255, 255, 255, 0.78);
	}

	.spotify-utility-right {
		display: flex;
		align-items: center;
		gap: 16px;
	}

	.spotify-card-peek {
		padding: 9px 12px 10px;
		border-radius: 10px 10px 0 0;
		background: rgba(34, 34, 38, 0.88);
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		color: rgba(255, 255, 255, 0.88);
		font-size: 11px;
		font-weight: 600;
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
		font-family: var(--font-mono);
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