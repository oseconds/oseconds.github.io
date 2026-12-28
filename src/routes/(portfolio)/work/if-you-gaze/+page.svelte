<script lang="ts">
	const stages = [
		{ id: '02', file: '02', pass: 'Pass 1 · Pre', label: 'Pass 1 · Midjourney composite', size: 1530, alt: 'Raised arms integrated with generated horns and a pale background' },
		{ id: '03', file: '03', pass: 'Pass 1 · SD', label: 'Pass 1 · Stable Diffusion img2img', size: 1024, alt: 'Generated grey figure with red details and transformed facial features' },
		{ id: '04', file: '04', pass: 'Pass 2 · Pre', label: 'Pass 2 · Graphic pre-composite (heart & outline)', size: 1530, alt: 'Figure with a red heart over the head and outlined dark clothing' },
		{ id: '05', file: '05', pass: 'Pass 2 · SD', label: 'Pass 2 · Stable Diffusion img2img', size: 1024, alt: 'Later red creature-like transformation of the figure' }
	];

	let selected = $state(0);
	const stage = $derived(stages[selected]);
</script>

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
				<figcaption>
					<div class="film-meta">
						<span>21.5 seconds · Facebook copy · 426 × 340</span>
						<a href="https://youtu.be/1QaB-1zvylU" target="_blank" rel="noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a>
					</div>
					The local copy has not been verified as the same export as the YouTube video.
				</figcaption>
			</figure>
		</header>

		<section class="process" aria-labelledby="process-title">
			<p class="section-index">Process fragments · 2022</p>
			<h2 id="process-title">A gesture takes shape</h2>
			<div class="comparison">
				<div>
					<figure>
						<img src="/media/portfolio/if-you-gaze/process-01.jpg" alt="Filmed figure raising an arm against a green background" width="2040" height="1148" loading="lazy" />
						<figcaption>01　Runway · background removal</figcaption>
					</figure>
					<fieldset>
						<legend>Choose a stage to compare</legend>
						<div class="choices">
							{#each stages as item, i (item.id)}
								<label>
									<input type="radio" name="process-stage" value={i} bind:group={selected} aria-label={item.id + ' · ' + item.label} />
									<img src="/media/portfolio/if-you-gaze/process-{item.file}.jpg" width={item.size} height={item.size} alt="" loading="lazy" />
									<span>{item.id} <small>{item.pass}</small></span>
								</label>
							{/each}
						</div>
					</fieldset>
				</div>
				<figure>
					<img src="/media/portfolio/if-you-gaze/process-{stage.file}.jpg" alt={stage.alt} width={stage.size} height={stage.size} loading="lazy" />
					<figcaption aria-live="polite">{stage.id}　{stage.label}</figcaption>
				</figure>
			</div>
		</section>

		<section class="project-information" aria-labelledby="information-title">
			<h2 id="information-title">Project information</h2>
			<div class="project-facts">
				<p>2022<br />Video / Generative Imagery / Sound</p>
				<p>Runway · Midjourney · Stable Diffusion</p>
				<p class="archive-notes">
					Poster · Archived Instagram Reel cover<br />
					Process · Archived screenshots from 2022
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
	.film-meta { display: flex; flex-wrap: wrap; gap: 4px 12px; justify-content: space-between; margin-bottom: 4px; color: var(--ink); }
	.player video { aspect-ratio: 426 / 340; background: #e4e2db; }
	.player figcaption { font-variant-numeric: tabular-nums; }
	.project a { color: var(--ink); text-decoration-thickness: 1px; text-underline-offset: 4px; }
	.project a:focus-visible { outline: 2px solid currentColor; outline-offset: 5px; }
	.process { border-top: 1px solid #c9c8c1; padding: clamp(36px, 5vw, 56px) 0 96px; }
	.process h2 { margin: 12px 0 36px; font-size: clamp(32px, 4vw, 52px); font-weight: 400; letter-spacing: -.04em; line-height: 1.08; }
	.comparison { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 5vw, 72px); }
	fieldset { margin: clamp(20px, 3vw, 44px) 0 0; padding: 0; border: 0; min-width: 0; }
	legend { padding: 0; margin-bottom: 12px; font-size: 14px; }
	.choices { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(10px, 1.3vw, 20px); }
	label { position: relative; cursor: pointer; color: var(--muted); font-size: 13px; font-variant-numeric: tabular-nums; }
	label input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
	label span { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 6px; margin-top: 6px; padding-top: 4px; border-top: 1px solid #c9c8c1; }
	label small { font-size: 10.5px; font-weight: 400; color: var(--muted); letter-spacing: 0.01em; }
	input:checked ~ span { color: var(--ink); font-weight: 600; border-color: currentColor; box-shadow: 0 -1px currentColor; }
	input:focus-visible + img { outline: 2px solid var(--ink); outline-offset: 4px; }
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
		.comparison { grid-template-columns: minmax(0, 1fr); gap: 18px; }
		.process { padding-bottom: 72px; }
		.process h2 { margin-bottom: 24px; }
		.project-facts { grid-template-columns: 1fr; gap: 14px; }
	}
</style>
