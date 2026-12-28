<script lang="ts">
	interface WorkEntry {
		id: string;
		index: string;
		year: string;
		title: string;
		href: string;
		medium: string;
		description: string;
		specimen: string;
		width: number;
		height: number;
		alt: string;
		caption: string;
	}

	const works: WorkEntry[] = [
		{
			id: 'void-a',
			index: '01',
			year: '2023',
			title: 'VOID-a',
			href: '/work/void-a',
			medium: 'Interactive Installation / Realtime Visuals / Directional Sound',
			description: 'Viewer tracking shifts the realtime visual viewpoint while a directional speaker shapes how sound is heard.',
			specimen: '/media/portfolio/void-a/void-a-speaker-mounted.jpg',
			width: 1600,
			height: 1200,
			alt: 'Mounted ultrasonic directional speaker transducer array on a perforated black metal plate with wiring',
			caption: 'Directional speaker assembly · VOID-a, 2023'
		},
		{
			id: 'if-you-gaze',
			index: '02',
			year: '2022',
			title: 'If you gaze',
			href: '/work/if-you-gaze',
			medium: 'Video / Generative Imagery / Sound',
			description: 'Filmed movement and generated imagery are composited into a shifting audiovisual portrait.',
			specimen: '/media/portfolio/if-you-gaze/process-02.jpg',
			width: 1530,
			height: 1530,
			alt: 'Process frame showing raised arms composited between horn-like forms during Midjourney integration',
			caption: 'Process stage 02 · Midjourney integration, 2022'
		},
		{
			id: 'robot-painting-system',
			index: '03',
			year: '2022',
			title: 'Robot Painting System',
			href: '/work/robot-painting-system',
			medium: 'Robotic Painting / Physical Computing',
			description: 'A robotic arm moves a paint-covered ball across a rotating canvas, translating mechanical motion into a physical painting.',
			specimen: '/media/portfolio/robot-painting-system/image22.jpg',
			width: 1600,
			height: 1200,
			alt: 'Hand holding a wooden potentiometer dummy arm beside the wired servo-driven robot prototype and electronics',
			caption: 'Wooden potentiometer dummy arm · 2022'
		}
	];

	let activeId = $state(works[0].id);
	const activeWork = $derived(works.find((work) => work.id === activeId) ?? works[0]);
</script>

<svelte:head>
	<title>Work — 0seconds</title>
	<meta name="description" content="Selected work by 0seconds across installation, video, and robotic painting." />
	<link rel="canonical" href="https://oseconds.github.io/work" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="0seconds" />
	<meta property="og:title" content="Work — 0seconds" />
	<meta property="og:description" content="Selected work by 0seconds across installation, video, and robotic painting." />
	<meta property="og:url" content="https://oseconds.github.io/work" />
	<meta property="og:image" content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Work — 0seconds" />
	<meta name="twitter:description" content="Selected work by 0seconds across installation, video, and robotic painting." />
	<meta name="twitter:image" content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg" />
</svelte:head>

<main class="work-page">
	<header class="work-intro">
		<div>
			<h1>Work</h1>
			<p class="subtitle">Selected authored works</p>
		</div>
		<p>Installation, video, and physical systems.</p>
	</header>

	<section class="work-browser" aria-label="Selected works">
		<ol class="work-index">
			{#each works as work, i (work.id)}
				{@const isActive = work.id === activeWork.id}
				<li
					class="work-row"
					class:is-active={isActive}
					onmouseenter={() => (activeId = work.id)}
					onfocusin={() => (activeId = work.id)}
				>
					<div class="work-meta">
						<span class="work-num">{work.index}</span>
						<time datetime={work.year}>{work.year}</time>
					</div>

					<div class="work-content">
						<h2><a href={work.href}>{work.title}</a></h2>
						<p class="work-medium">{work.medium}</p>
						<p class="work-description">{work.description}</p>
						<a class="work-link" href={work.href} aria-label={`View project: ${work.title}`}>View project <span aria-hidden="true">→</span></a>
					</div>

					<a class="work-inline-media" href={work.href} aria-label={work.title}>
						<img
							src={work.specimen}
							alt={work.alt}
							width={work.width}
							height={work.height}
							loading={i === 0 ? 'eager' : 'lazy'}
						/>
						<span class="media-caption">{work.caption}</span>
					</a>
				</li>
			{/each}
		</ol>

		<figure class="specimen-stage">
			<a class="specimen-link" href={activeWork.href} aria-label={activeWork.title}>
				<img
					src={activeWork.specimen}
					alt={activeWork.alt}
					width={activeWork.width}
					height={activeWork.height}
				/>
			</a>
			<figcaption class="specimen-caption">
				<span>{activeWork.caption}</span>
				<span class="specimen-index">{activeWork.index}</span>
			</figcaption>
		</figure>
	</section>
</main>

<style>
	.work-page {
		--page-muted: #686761;
		width: min(100% - 48px, 1440px);
		margin-inline: auto;
		padding: clamp(40px, 7vw, 100px) 0 120px;
		color: #171715;
	}

	.work-intro {
		display: grid;
		grid-template-columns: max-content minmax(240px, 420px);
		justify-content: start;
		column-gap: clamp(32px, 5vw, 76px);
		row-gap: 24px;
		align-items: end;
		margin-bottom: clamp(64px, 9vw, 120px);
	}

	.subtitle {
		margin: 18px 0 0;
		color: var(--page-muted);
		font-size: clamp(14px, 1.3vw, 17px);
		line-height: 1.45;
	}

	.work-intro h1 {
		margin: 0;
		font-size: clamp(64px, 11.5vw, 156px);
		font-weight: 400;
		letter-spacing: -0.048em;
		line-height: 0.9;
	}

	.work-intro > p {
		max-width: 34ch;
		margin: 0 0 2px;
		font-size: clamp(16px, 1.5vw, 19px);
		line-height: 1.55;
		text-wrap: pretty;
	}

	.work-browser {
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
		column-gap: clamp(40px, 6vw, 96px);
		align-items: start;
	}

	.work-index {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid #c9c8c2;
	}

	.work-row {
		position: relative;
		display: grid;
		grid-template-columns: 56px minmax(0, 1fr);
		column-gap: clamp(16px, 2.4vw, 32px);
		row-gap: 18px;
		padding: clamp(28px, 3.8vw, 44px) 0;
		border-bottom: 1px solid #c9c8c2;
		transition: border-color 140ms ease;
	}

	.work-row::before {
		content: '';
		position: absolute;
		top: -1px;
		left: 0;
		width: 0;
		height: 1px;
		background: #171715;
		transition: width 180ms ease;
	}

	.work-row.is-active::before {
		width: 100%;
	}

	.work-meta {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding-top: 6px;
		color: var(--page-muted);
		font-size: 13px;
		font-variant-numeric: tabular-nums;
	}

	.work-num {
		color: var(--page-muted);
		transition: color 140ms ease;
	}

	.work-row.is-active .work-num {
		color: #171715;
		font-weight: 500;
	}

	.work-content {
		min-width: 0;
	}

	.work-content h2 {
		margin: 0;
		font-size: clamp(30px, 3.6vw, 52px);
		font-weight: 400;
		letter-spacing: -0.032em;
		line-height: 1.06;
		text-wrap: balance;
	}

	.work-content h2 a {
		color: var(--page-muted);
		text-decoration: none;
		transition: color 140ms ease;
	}

	.work-row.is-active .work-content h2 a,
	.work-content h2 a:hover,
	.work-content h2 a:focus-visible {
		color: #171715;
	}

	.work-content h2 a:hover {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 6px;
	}

	.work-medium {
		margin: 10px 0 0;
		color: var(--page-muted);
		font-size: 13px;
		line-height: 1.5;
	}

	.work-description {
		max-width: 48ch;
		margin: 10px 0 0;
		color: #3f3f3b;
		font-size: 15px;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.work-link {
		display: inline-block;
		margin-top: 18px;
		color: #171715;
		font-size: 14px;
		text-decoration: none;
		border-bottom: 1px solid #c9c8c2;
		padding-bottom: 2px;
		transition: border-color 140ms ease;
	}

	.work-row.is-active .work-link,
	.work-link:hover {
		border-bottom-color: #171715;
	}

	.work-inline-media {
		display: none;
	}

	.specimen-stage {
		position: sticky;
		top: clamp(24px, 5vh, 56px);
		margin: 0;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 12px;
	}

	.specimen-link {
		display: block;
		max-width: 100%;
		background: #f5f4f0;
	}

	.specimen-link img {
		display: block;
		width: auto;
		height: auto;
		max-width: 100%;
		max-height: min(64vh, 540px);
	}

	.specimen-caption {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 16px;
		padding-top: 10px;
		border-top: 1px solid #e6e5e0;
		color: var(--page-muted);
		font-size: 13px;
		line-height: 1.45;
	}

	.specimen-index {
		font-variant-numeric: tabular-nums;
		flex-shrink: 0;
	}

	.work-content a:focus-visible,
	.work-inline-media:focus-visible,
	.specimen-link:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 4px;
	}

	@media (prefers-reduced-motion: reduce) {
		.work-row,
		.work-row::before,
		.work-num,
		.work-content h2 a,
		.work-link {
			transition: none;
		}
	}

	@media (max-width: 860px) {
		.work-page {
			width: min(100% - 32px, 1440px);
			padding-top: 44px;
		}

		.work-intro {
			grid-template-columns: minmax(0, 1fr);
			gap: 24px;
			margin-bottom: 56px;
		}

		.work-intro h1 {
			font-size: clamp(64px, 17vw, 120px);
		}

		.work-browser {
			grid-template-columns: minmax(0, 1fr);
		}

		.specimen-stage {
			display: none;
		}

		.work-row {
			grid-template-columns: 1fr;
			gap: 14px;
			padding-block: 36px 44px;
		}

		.work-row::before {
			display: none;
		}

		.work-meta {
			flex-direction: row;
			gap: 12px;
			padding-top: 0;
		}

		.work-num,
		.work-content h2 a {
			color: #171715;
		}

		.work-content h2 {
			font-size: clamp(32px, 8.5vw, 52px);
		}

		.work-inline-media {
			display: block;
			margin-top: 6px;
			text-decoration: none;
			color: var(--page-muted);
		}

		.work-inline-media img {
			display: block;
			width: auto;
			height: auto;
			max-width: 100%;
			max-height: min(72vh, 520px);
		}

		.media-caption {
			display: block;
			margin-top: 8px;
			font-size: 13px;
			line-height: 1.45;
		}
	}
</style>
