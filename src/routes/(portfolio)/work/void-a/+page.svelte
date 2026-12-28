<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';

	let position = $state(-100);
	const offset = $derived(prefersReducedMotion.current ? Math.round(position / 100) * 100 : position);
	// Plan coordinates relative to the projecting corner, before SVG translation.
	// The two panels run to (±72, 72) in x/depth. The viewer is 136 units in front.
	const eyeX = $derived(offset * 0.68);
	const viewerX = $derived(180 + eyeX);
	const midpoint = $derived((180 + viewerX) / 2);
	const blocked = $derived(Math.abs(midpoint - 180) <= 10);
	const pathLabel = $derived(
		blocked
			? 'Line of sight interrupted: both the on-screen visual and directional sound drop out.'
			: 'In line of sight: the work tracks the viewer in perspective and directional sound.'
	);

	// Project through both screens from a single eye onto the plane of the outer edges.
	const L = 72;
	function project(x: number, y: number, depth: number) {
		const scale = 1.75 * (136 + L) / (136 + depth);
		return { x: 180 + 1.75 * eyeX + (x - eyeX) * scale, y: 90 + y * scale };
	}

	// u and v follow the two perpendicular panel edges. The screens are u=0 and
	// v=0, the rear walls u=1 and v=1. Their shared back corner lies at depth 2L.
	function point(u: number, v: number, y: number) {
		const p = project(L * (v - u), y, L * (u + v));
		return `${p.x},${p.y}`;
	}

	const divisions = Array.from({ length: 7 }, (_, i) => (i + 1) / 8);
	const top = $derived(point(0, 0, -25));
	const bottom = $derived(point(0, 0, 25));
	const outline = $derived([
		point(1, 0, -25), top, point(0, 1, -25),
		point(0, 1, 25), bottom, point(1, 0, 25)
	].join(' '));
	const iris = $derived(project(0, 0, L));

	const copy = {
		about: [
			'VOID-a explores a reversal between seeing and being seen.',
			'The viewer looks at the work, while the work appears to return that gaze. An eye-like form gives the screen object a minimal sense of presence.',
			'This relation unfolds through perspective and sound.'
		],
		visual: [
			'Anamorphosis usually depends on a fixed viewing position.',
			'VOID-a instead explores a moving virtual viewpoint, using two displays to construct a shared virtual space whose perspective can shift rather than remain fixed.'
		],
		auditory: [
			'The same relation extends into sound.',
			'A custom parametric speaker concentrates sound into a narrow direction rather than dispersing it broadly through the room.',
			'Kinect tracks the viewer’s position, TouchDesigner calculates the target direction, and a servo physically aims the speaker toward the viewer.'
		],
		audioSystem: 'Modulation circuit and installed directional speaker assembly.',
		development:
			'Realtime image generation was explored as part of the visual system, applying generated textures directly to moving 3D geometry in TouchDesigner.',
		installation: [
			'Perspective and sound converge on the viewer.',
			'Real-time visuals, tracking, and directional audio create an encounter in which the work appears to look — and listen — back.'
		]
	};

	onMount(() => {
		const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('[data-ambient-video]'));
		const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
		const visibleVideos = new Set<HTMLVideoElement>();

		const syncPlayback = (video: HTMLVideoElement) => {
			if (!motionPreference.matches && visibleVideos.has(video)) {
				void video.play().catch(() => undefined);
			} else {
				video.pause();
			}
		};

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					const video = entry.target as HTMLVideoElement;
					if (entry.isIntersecting) {
						visibleVideos.add(video);
					} else {
						visibleVideos.delete(video);
					}
					syncPlayback(video);
				}
			},
			{ rootMargin: '200px 0px', threshold: 0.05 }
		);

		for (const video of videos) {
			observer.observe(video);
		}

		const handleMotionChange = () => {
			for (const video of videos) {
				syncPlayback(video);
			}
		};

		motionPreference.addEventListener('change', handleMotionChange);

		return () => {
			observer.disconnect();
			motionPreference.removeEventListener('change', handleMotionChange);
			for (const video of videos) {
				video.pause();
			}
		};
	});
</script>

<svelte:head>
	<title>VOID-a — 0seconds</title>
	<meta name="description" content="VOID-a (보이다), an interactive audiovisual installation from 2023." />
	<link rel="canonical" href="https://oseconds.github.io/work/void-a" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="0seconds" />
	<meta property="og:title" content="VOID-a — 0seconds" />
	<meta property="og:description" content="VOID-a (보이다), an interactive audiovisual installation from 2023." />
	<meta property="og:url" content="https://oseconds.github.io/work/void-a" />
	<meta property="og:image" content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<script type="application/ld+json">
		{
			"@context": "https://schema.org",
			"@type": "VisualArtwork",
			"name": "VOID-a",
			"url": "https://oseconds.github.io/work/void-a",
			"dateCreated": "2023",
			"artform": "Interactive audiovisual installation",
			"description": "Interactive audiovisual installation with dual-display realtime visuals, viewer tracking, and a custom parametric directional speaker.",
			"creator": { "@id": "https://oseconds.github.io/#0seconds" }
		}
	</script>
</svelte:head>

<main class="project-page" lang="en">
	<article>
		<header class="opening">
			<div class="opening-copy">
				<h1>VOID-a</h1>
				<p class="subtitle" lang="ko">보이다</p>
				<p class="format">Interactive audiovisual installation</p>
				<p class="opening-details">Dual-display real-time visuals · Viewer tracking<br />{' '}Custom parametric directional speaker · 2023</p>
				<p class="play-note">Play with sound.<br />Around 4–6 seconds, a passerby crosses the work’s line of sight—both the on-screen visual and directional sound briefly disappear.</p>
				<div class="listening">
					<details>
						<summary>Operating principle</summary>
						<figure class="schematic">
							<figcaption>Schematic diagram · Not to scale<br />Move the viewer to shift perspective and sound; blocking the line of sight hides both.</figcaption>
							<div class="plan">
								<svg viewBox="0 0 360 480" role="img" aria-labelledby="diagram-title diagram-desc">
									<title id="diagram-title">Two displays meeting at a projecting 90° corner</title>
									<desc id="diagram-desc">A single virtual room spans both 90-degree screens while the viewer is in sight. When the line of sight is blocked, both the on-screen visual and directional sound drop out. {pathLabel}</desc>
									<text x="180" y="14" text-anchor="middle">Display view</text>
									<defs>
										<clipPath id="screen-outline"><polygon points={outline} /></clipPath>
									</defs>
									<g clip-path="url(#screen-outline)">
										<polygon points={outline} fill={blocked ? '#171715' : '#f5f5f2'} />
										{#if !blocked}
											<g stroke="currentColor" fill="none" stroke-width="0.8" opacity=".55">
												<!-- Each grid line runs across the ceiling, down a rear wall and back along the floor. -->
												{#each divisions as t}
													<polyline points="{point(t, 0, -25)} {point(t, 1, -25)} {point(t, 1, 25)} {point(t, 0, 25)}" />
													<polyline points="{point(0, t, -25)} {point(1, t, -25)} {point(1, t, 25)} {point(0, t, 25)}" />
												{/each}
												{#each [-25, -12.5, 0, 12.5, 25] as y}
													<polyline points="{point(1, 0, y)} {point(1, 1, y)} {point(0, 1, y)}" />
												{/each}
											</g>
											<polyline points="{point(1, 1, -25)} {point(1, 1, 25)}" stroke="currentColor" />
											<g transform="translate({iris.x} {iris.y})">
												<circle r="19" fill="white" stroke="currentColor" stroke-width="1.5" />
												<circle r="13" fill="none" stroke="currentColor" />
												<circle r="7" />
											</g>
										{:else}
											<text x="180" y="94" text-anchor="middle" fill="#a8a7a0" font-size="11" letter-spacing="0.08em">NOT SEEN</text>
										{/if}
									</g>
									<g stroke={blocked ? '#4a4a45' : 'currentColor'} fill="none" stroke-width="1.8">
										<polygon points={outline} />
										<polyline points="{top} {bottom}" />
									</g>

									<g transform="translate(0 80)">
										<text x="10" y="182">Plan view</text>
										<path d="M108 170 L180 98 L252 170" fill="none" stroke="currentColor" stroke-dasharray="4 4" />
										<text x="180" y="174" text-anchor="middle">Virtual cube</text>
										<path d="M108 170 L180 242 L252 170" fill="none" stroke="currentColor" stroke-width="4" />
										<path d="M170 232 l10 -10 10 10" fill="none" stroke="currentColor" />
										<text x="180" y="212" text-anchor="middle">90°</text>
										<text x="159" y="258" text-anchor="end">Speaker</text>
										<path d="M174 250 H186 L190 259 H170 Z" transform="rotate({-Math.atan2(viewerX - 180, 124) * 180 / Math.PI} 180 254)" />
										<g stroke="currentColor" fill="none">
											<path d="M180 254 L{midpoint} 316" stroke-width="2" />
											<path d="M{midpoint} 316 L{viewerX} 378" stroke-width="2" stroke-dasharray={blocked ? '3 5' : undefined} opacity={blocked ? 0.45 : 1} />
											<path d="M70 316 H290 M283 312 L290 316 L283 320" stroke-dasharray="4 3" opacity=".6" />
											<circle cx="180" cy="316" r="10" fill={blocked ? 'currentColor' : 'white'} />
											<path d="M112 378 H248" opacity=".35" />
											<circle cx={viewerX} cy="378" r="10" fill="white" stroke-width="2" />
											<circle cx={viewerX} cy="378" r="4" fill="currentColor" />
										</g>
										<text x="351" y="307" text-anchor="end">Passerby</text>
										<text x={viewerX + (offset < 0 ? -18 : 18)} y="369" text-anchor={offset < 0 ? 'end' : 'start'}>Viewer</text>
									</g>
								</svg>
								<input
									type="range" min="-100" max="100" step={prefersReducedMotion.current ? 100 : 2}
									aria-label="Viewer position" aria-valuetext={offset === 0 ? 'Centre' : Math.abs(offset) + '% ' + (offset < 0 ? 'left' : 'right')}
									aria-describedby="sound-path" value={offset}
									oninput={(event) => (position = event.currentTarget.valueAsNumber)}
								/>
							</div>
							<div class="positions" role="group" aria-label="Move the viewer">
								{#each ['Left', 'Centre', 'Right'] as label, index}
									{@const value = (index - 1) * 100}
									<button type="button" aria-pressed={offset === value} onclick={() => (position = value)}>{label}</button>
								{/each}
							</div>
							<p id="sound-path" aria-live="polite">{pathLabel}</p>
						</figure>
					</details>
				</div>
			</div>
			<figure class="primary-media">
				<video
					src="/media/portfolio/void-a/void-a-primary-result.mp4"
					poster="/media/portfolio/void-a/void-a-primary-poster.jpg"
					aria-label="VOID-a installation and directional sound documentation"
					controls
					playsinline
					preload="metadata"
				>
					<track
						kind="captions"
						src="/media/portfolio/void-a/void-a-primary-captions.vtt"
						srclang="en"
						label="English"
					/>
				</video>
			</figure>
		</header>

		<section class="text-section about" aria-labelledby="about-title">
			<h2 id="about-title">ABOUT</h2>
			<div class="copy-rail">
				{#each copy.about as paragraph}
					<p>{paragraph}</p>
				{/each}
			</div>
		</section>

		<section class="content-section visual-gaze" aria-labelledby="visual-title">
			<div class="section-heading">
				<h2 id="visual-title">VISUAL GAZE</h2>
				<p>Moving viewpoint</p>
			</div>
			<div class="section-body">
				{#each copy.visual as paragraph}
					<p class="copy-rail">{paragraph}</p>
				{/each}
				<figure class="body-media split-view">
					<img
						src="/media/portfolio/void-a/void-a-anamorphic-viewpoint-td.webp"
						alt="TouchDesigner split view with the resolved anamorphic form beside its external 3D scene and virtual viewpoint"
						width="1600"
						height="900"
						loading="lazy"
					/>
				</figure>
			</div>
		</section>

		<section class="content-section auditory-gaze" aria-labelledby="auditory-title">
			<div class="auditory-bridge">
				<div class="auditory-copy">
					<div class="section-heading">
						<h2 id="auditory-title">AUDITORY GAZE</h2>
						<p>Directional sound</p>
					</div>
					{#each copy.auditory as paragraph}
						<p>{paragraph}</p>
					{/each}
				</div>
				<figure class="servo-media">
					<video
						src="/media/portfolio/void-a/void-a-servo-aiming.mp4"
						aria-label="TouchDesigner viewpoint changes and physical servo aiming movement"
						muted
						loop
						playsinline
						controls
						preload="metadata"
						data-ambient-video
					></video>
				</figure>
				<figure class="auditory-media body-media">
					<div class="media-pair auditory-media-parts">
						<img src="/media/portfolio/void-a/void-a-directional-audio-circuit.png" alt="Circuit schematic study for the directional-audio system" width="1770" height="1310" loading="lazy" />
						<img src="/media/portfolio/void-a/void-a-speaker-mounted.jpg" alt="Directional speaker assembly installed on its mount" width="1600" height="1200" loading="lazy" />
					</div>
					<figcaption>{copy.audioSystem}</figcaption>
				</figure>
			</div>
		</section>

		<section class="content-section development" aria-labelledby="development-title">
			<div class="section-heading">
				<h2 id="development-title">VISUAL DEVELOPMENT</h2>
			</div>
			<div class="section-body">
				<p class="copy-rail">{copy.development}</p>
				<figure class="body-media development-media">
					<video
						src="/media/portfolio/void-a/void-a-realtime-texture.mp4"
						aria-label="Real-time texture applied to moving 3D geometry inside TouchDesigner"
						muted
						loop
						playsinline
						controls
						preload="metadata"
						data-ambient-video
					></video>
				</figure>
			</div>
		</section>

		<section class="content-section installation" aria-labelledby="installation-title">
			<div class="section-body">
				<div class="installation-feature">
					<figure class="body-media installation-video">
						<video
							src="/media/portfolio/void-a/void-a-viewer-experience.mp4"
							aria-label="Third-person view of a viewer entering and moving through the VOID-a installation"
							muted
							loop
							playsinline
							controls
							preload="metadata"
							data-ambient-video
						></video>
					</figure>
					<div class="installation-copy">
						<h2 id="installation-title">INSTALLATION</h2>
						{#each copy.installation as paragraph}
							<p class="copy-rail">{paragraph}</p>
						{/each}
					</div>
				</div>
			</div>
		</section>

		<section class="project-information" aria-labelledby="information-title">
			<div class="section-heading">
				<h2 id="information-title">Project information</h2>
			</div>
			<div class="project-facts">
				<p>2023<br />Interactive audiovisual installation</p>
				<p class="project-systems">TouchDesigner · Kinect / viewer tracking<br />Dual-display real-time visual system<br />Custom parametric ultrasonic speaker<br />Servo directional control · Ableton Live</p>
			</div>
		</section>

		<nav class="project-nav" aria-label="Project navigation">
			<a href="/work"><span aria-hidden="true">←</span> All work</a>
			<a href="/work/if-you-gaze">Next: If you gaze <span aria-hidden="true">→</span></a>
		</nav>
	</article>
</main>

<style>
	.project-page {
		--page-ink: #171715;
		--page-muted: #686761;
		--page-rule: #c9c8c2;
		width: min(100% - 48px, 1440px);
		margin: 0 auto;
		padding: clamp(24px, 4vw, 60px) 0 112px;
		color: var(--page-ink);
	}
	.project-page article {
		width: min(100%, 1040px);
		margin-inline: auto;
	}

	figure,
	h1,
	h2,
	p {
		margin-top: 0;
	}

	figure { margin: 0; }

	img,
	video {
		display: block;
		width: 100%;
		height: auto;
	}

	video { background: #e5e4e0; }

	.opening {
		width: min(100%, 1020px);
		max-width: none;
		margin-inline: auto;
		display: grid;
		grid-template-columns: minmax(300px, 340px) minmax(0, 1fr);
		gap: 64px;
		align-items: center;
	}
	.opening-copy { min-width: 0; }
	.opening h1 { margin-bottom: 4px; font-size: clamp(40px, 5.5vw, 72px); font-weight: 400; letter-spacing: -.035em; line-height: 1; }
	.subtitle { margin: 0 0 22px; font-family: var(--font-ko-serif); font-size: clamp(20px, 2.2vw, 28px); font-weight: 400; letter-spacing: -.015em; line-height: 1.25; }
	.format { margin-bottom: 4px; font-size: clamp(16px, 1.5vw, 20px); }
	.opening-details { margin-bottom: 0; color: var(--page-muted); font-size: 16px; line-height: 1.55; }
	.play-note { margin: 18px 0 0; color: var(--page-muted); font-size: 13px; line-height: 1.55; }
	.listening { margin-top: 8px; font-size: 14px; }
	.listening button, summary { cursor: pointer; color: inherit; font: inherit; }
	.listening button { padding: 0; border: 0; background: none; min-height: 44px; }
	details { border-top: 1px solid var(--page-rule); }
	summary { line-height: 44px; }
	.listening button:focus-visible, summary:focus-visible { outline: 2px solid; outline-offset: 3px; }
	.schematic figcaption { margin: 0 0 14px; }
	.plan { position: relative; }
	.plan svg { width: 100%; display: block; fill: currentColor; font-size: 13px; }
	/* Overlay the native range on the drawn rail, including the thumb's half-width at each end. */
	.plan input {
		position: absolute;
		width: calc(37.778% + 20px);
		left: calc(31.111% - 10px);
		top: calc(95.4167% - 22px);
		height: 44px;
		margin: 0;
		cursor: ew-resize;
		opacity: 0;
	}
	.plan:has(input:focus-visible) { outline: 2px solid; outline-offset: 2px; }
	.positions { display: grid; grid-template-columns: repeat(3, 1fr); }
	.positions button { border-bottom: 1px solid var(--page-rule); color: var(--page-muted); }
	.positions button[aria-pressed="true"], .positions button:hover { border-color: currentColor; color: var(--page-ink); font-weight: 500; }
	#sound-path { margin: 10px 0 0; font-size: 13px; }
	.primary-media { width: 100%; justify-self: end; }
	.primary-media video { background: #111; }
	.primary-media video { width: auto; max-width: 100%; max-height: 74vh; margin-left: auto; }
	@media (min-width: 1120px) {
		.opening {
			width: min(calc(100% + 50px), 1090px);
			margin-inline: -25px;
			grid-template-columns: 400px minmax(0, 1fr);
		}
	}
	figcaption { margin-top: 10px; color: var(--page-muted); font-size: 13px; line-height: 1.55; }

	.text-section,
	.content-section,
	.project-information {
		width: 100%;
		max-width: none;
		margin-left: 0;
		margin-right: 0;
	}

	.about { margin-top: clamp(82px, 10vw, 132px); }
	.content-section { margin-top: clamp(74px, 8.5vw, 116px); }
	.visual-gaze { margin-top: clamp(72px, 8vw, 108px); }
	.auditory-gaze { margin-top: clamp(38px, 4vw, 56px); }
	.section-heading h2,
	.about h2,
	.project-information h2 { margin: 0; font-size: clamp(22px, 2.3vw, 32px); font-weight: 400; letter-spacing: -.035em; line-height: 1.12; }
	.section-heading { margin-bottom: 22px; }
	.about h2 { margin-bottom: 22px; }
	.section-heading > p { margin: 9px 0 0; color: var(--page-muted); font-size: 15px; }
	.section-body { min-width: 0; }
	.copy-rail { max-width: 650px; }
	.copy-rail p,
	.section-body > p { margin-bottom: 18px; font-size: clamp(15px, 1.3vw, 17px); line-height: 1.72; }
	.body-media { width: 100%; max-width: 1040px; margin: 34px 0 0; }
	.split-view { width: 100%; }
	.split-view img { width: 100%; max-width: none; max-height: none; margin: 0; }
	.media-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(14px, 2vw, 26px); align-items: center; }
	.media-pair img { width: auto; max-width: 100%; max-height: 43vh; margin: 0 auto; }
	.auditory-bridge {
		width: 100%;
		display: grid;
		grid-template-columns: 480px 340px;
		column-gap: 56px;
		row-gap: 28px;
		align-items: start;
	}
	.auditory-copy { grid-column: 2; grid-row: 1; min-width: 0; padding-top: 34px; }
	.auditory-copy .section-heading { margin-bottom: 16px; }
	.auditory-copy > p { margin-bottom: 14px; font-size: clamp(15px, 1.3vw, 17px); line-height: 1.72; }
	.auditory-copy > p:last-child { margin-bottom: 0; }
	.servo-media { grid-column: 1; grid-row: 1; width: 480px; max-width: 100%; min-width: 0; }
	.servo-media video { width: 100%; max-width: none; height: auto; max-height: none; margin: 0; }
	.auditory-media { grid-column: 1 / -1; width: min(100%, 760px); margin-top: 0; }
	.auditory-media-parts { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
	.auditory-media-parts img { width: 100%; max-width: none; max-height: none; margin: 0; }
	.auditory-media figcaption { margin-top: 12px; }
	@media (max-width: 1000px) {
		.auditory-bridge { display: flex; flex-direction: column; align-items: stretch; gap: 24px; }
		.auditory-copy { order: 0; padding-top: 0; }
		.servo-media { order: 1; max-width: 480px; }
		.auditory-bridge .auditory-media { order: 2; margin-top: 0; }
	}
	.development { margin-top: clamp(76px, 8.5vw, 112px); }
	.development-media { max-width: 760px; margin-top: 28px; }
	.development-media video { width: 100%; max-width: none; max-height: none; margin: 0; }
	.installation { margin-top: clamp(111px, 12.75vw, 159px); }
	.installation .section-body { width: min(100%, 960px); max-width: none; }
	.installation-feature { display: grid; grid-template-columns: 480px minmax(0, 1fr); gap: 64px; align-items: center; }
	.installation-video { margin-top: 0; }
	.installation-video video { width: 100%; max-width: none; max-height: none; margin: 0; }
	.installation-copy h2 { margin: 0 0 20px; font-size: clamp(22px, 2.3vw, 32px); font-weight: 400; letter-spacing: -.035em; line-height: 1.12; }
	.installation-copy .copy-rail { max-width: 650px; }
	.installation-copy p:not(:last-child) { margin-bottom: 16px; }
	.installation-copy p:last-child { margin-bottom: 0; }
	.project-information { width: min(100%, 960px); margin-top: clamp(68px, 7.5vw, 100px); }
	.project-information .section-heading { margin-bottom: 18px; }
	.project-facts {
		width: 100%;
		max-width: none;
		display: grid;
		grid-template-columns: 260px minmax(0, 1fr);
		column-gap: 80px;
		font-size: 14px;
		line-height: 1.55;
	}
	.project-facts p { margin: 0; }
	.project-facts .project-systems { margin-top: 0; }
	.project-nav {
		width: min(100%, 960px);
		margin-top: clamp(56px, 6.5vw, 88px);
		padding-top: 24px;
		border-top: 1px solid var(--page-rule);
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px 24px;
		font-size: 14px;
	}
	.project-nav a {
		color: inherit;
		text-decoration: none;
		text-underline-offset: 4px;
	}
	.project-nav a:hover {
		text-decoration: underline;
	}
	.project-nav a:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 4px;
	}

	@media (max-width: 700px) {
		.project-page { width: min(100% - 32px, 1440px); padding-top: 24px; }
		.opening { grid-template-columns: 1fr; gap: 28px; }
		.primary-media { width: 100%; justify-self: stretch; }
		.primary-media video { width: 100%; max-height: none; margin: 0; }
		.opening-details br { display: none; }
		.text-section,
		.content-section,
		.project-information { display: block; }
		.about { margin-top: 76px; }
		.content-section { margin-top: 70px; }
		.visual-gaze { margin-top: 70px; }
		.auditory-gaze { margin-top: 38px; }
		.development { margin-top: 70px; }
		.installation { margin-top: 120px; }
		.media-pair { grid-template-columns: 1fr; gap: 22px; }
		.media-pair img,
		.split-view img,
		.development-media video,
		.installation-video video { width: 100%; max-height: none; }
		.servo-media { max-width: 100%; }
		.servo-media video,
		.auditory-media-parts img { width: 100%; max-height: none; margin: 0; }
		.auditory-media { width: 100%; margin-top: 0; }
		.auditory-media-parts { grid-template-columns: 1fr; gap: 18px; }
		.installation-feature { grid-template-columns: 1fr; gap: 24px; }
		.installation-copy { grid-row: 1; }
		.body-media { margin-top: 32px; }
		.project-information { margin-top: 72px; }
		.project-facts { grid-template-columns: 1fr; row-gap: 12px; }
		.project-facts .project-systems { margin-top: 0; }
		.installation { margin-top: 90px; }
	}
</style>
