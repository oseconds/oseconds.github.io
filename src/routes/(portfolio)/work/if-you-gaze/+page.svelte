<svelte:head>
	<title>If you gaze — 0seconds</title>
	<meta name="description" content="If you gaze, a 2022 video work combining filmed movement, generated imagery, animation, and sound." />
	<link rel="canonical" href="https://oseconds.github.io/work/if-you-gaze" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="0seconds" />
	<meta property="og:title" content="If you gaze — 0seconds" />
	<meta property="og:description" content="If you gaze, a 2022 video work combining filmed movement, generated imagery, animation, and sound." />
	<meta property="og:url" content="https://oseconds.github.io/work/if-you-gaze" />
	<meta property="og:image" content="https://oseconds.github.io/media/portfolio/if-you-gaze/496626927_3520912781377923_7866999277964543427_n.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main class="project gaze-page">
	<article>
		<header class="opening">
			<div class="heading">
				<p class="eyebrow">2022 <span>·</span> Video / Generative Imagery / Sound</p>
				<h1>If you<br /><em>gaze</em></h1>
				<p class="intro">A figure changes shape between filmed movement and generated imagery, held together through animation and sound.</p>
				<p class="inspiration">The 2022 process post names Picasso’s Minotaur series as an inspiration.</p>
			</div>
			<figure class="cover">
				<img src="/media/portfolio/if-you-gaze/496626927_3520912781377923_7866999277964543427_n.jpg" alt="Instagram Reel cover showing a horned bull-like form framing a raised arm against a pale background" width="480" height="384" fetchpriority="high" />
				<figcaption>Reel cover</figcaption>
			</figure>
		</header>

		<section class="film" aria-labelledby="film-title">
			<div class="film-heading">
				<p class="section-index">01 / VIDEO</p>
				<h2 id="film-title">A shifting figure, in motion.</h2>
				<div class="film-note">
					<a href="https://youtu.be/1QaB-1zvylU" target="_blank" rel="noreferrer">Watch the YouTube result <span aria-hidden="true">↗</span></a>
				</div>
			</div>
			<figure class="player">
				<!-- svelte-ignore a11y_media_has_caption: this archived copy has audio, but no verified caption source -->
				<video
					src="/media/portfolio/if-you-gaze/AQOwlujb0Js5kK7GF6DJMSfJF6Uk6m-dKe4LWEVc28KWtZHFd5vE-9IrlkdDSznc8ZK2O37Q6_HlxKOylVnOPHk.mp4"
					poster="/media/portfolio/if-you-gaze/496626927_3520912781377923_7866999277964543427_n.jpg"
					aria-label="If you gaze animation in a locally preserved Facebook platform copy"
					controls
					playsinline
					preload="metadata"
				></video>
				<figcaption>21.5 seconds</figcaption>
			</figure>
		</section>

		<section class="process" aria-labelledby="process-title">
			<div class="process-intro">
				<p class="section-index">02 / PROCESS FRAGMENTS</p>
				<h2 id="process-title">Images from different stages</h2>
			</div>
			<div class="process-grid">
				<figure>
					<img src="/media/portfolio/if-you-gaze/process-01.jpg" alt="Filmed figure raising an arm against a green background" width="2040" height="1148" loading="lazy" />
					<figcaption><span>01</span> Runway · background removal</figcaption>
				</figure>
				<figure>
					<img src="/media/portfolio/if-you-gaze/process-02.jpg" alt="Raised arms integrated with generated horns and a pale background" width="1530" height="1530" loading="lazy" />
					<figcaption><span>02</span> Midjourney · image integration</figcaption>
				</figure>
				<figure>
					<img src="/media/portfolio/if-you-gaze/process-03.jpg" alt="Generated gray figure with red details and transformed facial features" width="1024" height="1024" loading="lazy" />
					<figcaption><span>03</span> Stable Diffusion · img2img</figcaption>
				</figure>
				<figure>
					<img src="/media/portfolio/if-you-gaze/process-04.jpg" alt="Figure with a red heart over the head and outlined dark clothing" width="1530" height="1530" loading="lazy" />
					<figcaption><span>04</span> Composite / color stage</figcaption>
				</figure>
				<figure>
					<img src="/media/portfolio/if-you-gaze/process-05.jpg" alt="Later red creature-like transformation of the figure" width="1024" height="1024" loading="lazy" />
					<figcaption><span>05</span> Later transformation</figcaption>
				</figure>
			</div>
			<p class="process-source">Archived process screenshots from the 2022 workflow.</p>
		</section>

		<section class="project-information" aria-labelledby="information-title">
			<h2 id="information-title">Project information</h2>
			<div class="project-facts">
				<p>2022<br />Video / Generative Imagery / Sound</p>
				<p>Runway · Midjourney · Stable Diffusion</p>
				<p class="archive-notes">
					Archived Instagram Reel cover<br />
					Facebook platform copy · 426 × 340 — not verified as the same exact export as the YouTube result
				</p>
			</div>
		</section>

		<nav class="project-nav" aria-label="Project navigation">
			<a href="/work"><span aria-hidden="true">←</span> All work</a>
			<a href="/work/robot-painting-system">Next: Robot Painting System <span aria-hidden="true">→</span></a>
		</nav>
	</article>
</main>

<style>
	.project { --ink: #191916; --muted: #686761; color: var(--ink); width: min(100% - 48px, 1280px); margin: 0 auto; padding: clamp(32px, 5vw, 64px) 0 116px; font: 16px/1.55 var(--font-sans); }
	figure { margin: 0; }
	img, video { display: block; width: 100%; height: auto; }
	figcaption { margin-top: 9px; color: var(--muted); font-size: 12px; letter-spacing: .015em; }
	.eyebrow, .section-index { margin: 0; color: var(--muted); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; }
	.eyebrow span { padding: 0 5px; }
	.opening { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: clamp(40px, 7vw, 108px); padding: 0 0 clamp(72px, 9vw, 120px); }
	h1 { margin: 28px 0 24px; font-size: clamp(58px, 9.5vw, 128px); font-weight: 400; letter-spacing: -.048em; line-height: .9; }
	h1 em { font-family: Georgia, 'Times New Roman', serif; font-weight: 400; letter-spacing: -.03em; }
	.intro { max-width: 38ch; margin: 0; font-size: clamp(18px, 2vw, 24px); line-height: 1.38; letter-spacing: -.02em; text-wrap: pretty; }
	.inspiration { max-width: 44ch; margin: 20px 0 0; color: var(--muted); font-size: 13px; text-wrap: pretty; }
	.cover img { aspect-ratio: 5 / 4; object-fit: cover; }
	.film { display: grid; grid-template-columns: minmax(240px, 0.72fr) minmax(0, 1.28fr); gap: clamp(28px, 5vw, 72px); align-items: start; border-top: 1px solid #c9c8c1; padding: clamp(36px, 5vw, 56px) 0 clamp(72px, 9vw, 120px); }
	.film-heading h2, .process-intro h2 { margin: 16px 0 0; font-size: clamp(28px, 3.6vw, 48px); font-weight: 400; letter-spacing: -.03em; line-height: 1.08; text-wrap: balance; }
	.player video { aspect-ratio: 426 / 340; background: #e4e2db; }
	.player figcaption { font-variant-numeric: tabular-nums; }
	.film-note { margin-top: 24px; color: var(--muted); font-size: 14px; }
	.project a { color: var(--ink); text-decoration-thickness: 1px; text-underline-offset: 4px; }
	.project a:focus-visible { outline: 2px solid currentColor; outline-offset: 5px; }
	.process { border-top: 1px solid #c9c8c1; padding: clamp(36px, 5vw, 56px) 0 96px; }
	.process-intro { margin-bottom: 44px; }
	.process-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); align-items: end; gap: clamp(14px, 1.6vw, 24px); }
	.process-grid figure { min-width: 0; }
	.process-grid img { width: 100%; height: auto; }
	.process-grid figcaption { display: flex; gap: 8px; line-height: 1.45; }
	.process-grid figcaption span { flex: none; color: var(--ink); font-variant-numeric: tabular-nums; }
	.process-source { margin: 34px 0 0; color: var(--muted); font-size: 12px; line-height: 1.55; }
	.project-information { border-top: 1px solid #c9c8c1; padding: 29px 0 0; }
	.project-information h2 { margin: 0 0 22px; font-size: clamp(20px, 2vw, 26px); font-weight: 450; letter-spacing: -.03em; line-height: 1.15; }
	.project-facts { display: grid; grid-template-columns: minmax(200px, 260px) minmax(200px, 280px) minmax(0, 1fr); gap: 16px 48px; font-size: 13px; line-height: 1.6; }
	.project-facts p { margin: 0; }
	.archive-notes { color: var(--muted); }
	.project-nav { margin-top: clamp(56px, 6.5vw, 84px); padding-top: 24px; border-top: 1px solid #c9c8c1; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px 24px; font-size: 14px; }
	.project-nav a { text-decoration: none; }
	.project-nav a:hover { text-decoration: underline; }
	@media (max-width: 850px) {
		.project { width: min(100% - 32px, 680px); padding-top: 24px; }
		.opening { grid-template-columns: 1fr; gap: 36px; padding: 0 0 72px; }
		h1 { font-size: clamp(56px, 16vw, 96px); }
		.cover { width: 100%; }
		.film { grid-template-columns: 1fr; gap: 28px; padding-bottom: 72px; }
		.process-grid { grid-template-columns: 1fr 1fr; align-items: start; gap: 32px 20px; }
		.project-facts { grid-template-columns: 1fr; gap: 14px; }
	}
	@media (max-width: 520px) {
		.process-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 16px; }
		.process-grid figure:first-child { grid-column: 1 / -1; }
		.process { padding-bottom: 72px; }
	}
</style>
