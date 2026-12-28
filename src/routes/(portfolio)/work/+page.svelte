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

	<section class="work-sequence" aria-label="Selected works">
		<article class="work-entry work-entry--void">
			<a class="entry-media void-media" href="/work/void-a" aria-label="Explore VOID-a">
				<img
					src="/media/portfolio/void-a/void-a-primary-poster.jpg"
					alt="VOID-a installation with an eye-like form across two displays"
					width="720"
					height="900"
					fetchpriority="high"
				/>
			</a>
			<div class="entry-details">
				<p class="entry-index">01 / Installation · <time datetime="2023">2023</time></p>
				<h2><a href="/work/void-a">VOID-a</a></h2>
				<p class="entry-type">Interactive Installation / Realtime Visuals / Directional Sound</p>
				<p class="entry-context">
					Viewer tracking shifts the realtime visual viewpoint while a directional speaker shapes how sound is heard.
				</p>
				<a class="project-link" href="/work/void-a">View project <span aria-hidden="true">→</span></a>
			</div>
		</article>

		<article class="work-entry work-entry--gaze">
			<a class="entry-media gaze-media" href="/work/if-you-gaze" aria-label="Explore If you gaze">
				<img
					src="/media/portfolio/if-you-gaze/496626927_3520912781377923_7866999277964543427_n.jpg"
					alt="Horned bull-like form framing a raised arm in the If you gaze cover"
					width="480"
					height="384"
				/>
			</a>
			<div class="entry-details">
				<p class="entry-index">02 / Video · <time datetime="2022">2022</time></p>
				<h2><a href="/work/if-you-gaze">If you gaze</a></h2>
				<p class="entry-type">Video / Generative Imagery / Sound</p>
				<p class="entry-context">
					Filmed movement and generated imagery are composited into a shifting audiovisual portrait.
				</p>
				<a class="project-link" href="/work/if-you-gaze">View project <span aria-hidden="true">→</span></a>
			</div>
		</article>

		<article class="work-entry work-entry--robot">
			<a class="entry-media robot-media" href="/work/robot-painting-system" aria-label="Explore Robot Painting System">
				<img
					src="/media/portfolio/robot-painting-system/image4.jpg"
					alt="Resulting painting with a paint-covered ball and overlapping trails of red, blue, yellow, white, and dark paint"
					width="1416"
					height="1374"
				/>
			</a>
			<div class="entry-details">
				<p class="entry-index">03 / Physical computing · <time datetime="2022">2022</time></p>
				<h2><a href="/work/robot-painting-system">Robot Painting System</a></h2>
				<p class="entry-type">Robotic Painting / Physical Computing</p>
				<p class="entry-context">
					A robotic arm moves a paint-covered ball across a rotating canvas, translating mechanical motion into a physical painting.
				</p>
				<a class="project-link" href="/work/robot-painting-system">View project <span aria-hidden="true">→</span></a>
			</div>
		</article>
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
		margin-bottom: clamp(72px, 10vw, 136px);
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

	.work-sequence {
		display: grid;
		gap: clamp(88px, 12vw, 168px);
		padding-top: clamp(56px, 7vw, 96px);
		border-top: 1px solid #c9c8c2;
	}

	.work-entry {
		display: grid;
		align-items: center;
		min-width: 0;
		gap: clamp(28px, 6vw, 88px);
	}

	.entry-media {
		display: block;
		min-width: 0;
		margin: 0;
	}

	.entry-media img {
		display: block;
		width: 100%;
		height: auto;
	}

	.entry-details {
		min-width: 0;
	}

	.entry-index {
		margin: 0 0 18px;
		color: var(--page-muted);
		font-size: 12px;
		font-variant-numeric: tabular-nums;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.entry-details h2 {
		min-width: 0;
		margin: 0;
		font-size: clamp(36px, 4.8vw, 72px);
		font-weight: 400;
		letter-spacing: -0.035em;
		line-height: 1.03;
		text-wrap: balance;
	}

	.entry-details h2 a {
		color: inherit;
		text-decoration: none;
	}

	.entry-details h2 a:hover {
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 7px;
	}

	.entry-type {
		margin: 14px 0 0;
		color: var(--page-muted);
		font-size: 15px;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.entry-context {
		max-width: 46ch;
		margin: 14px 0 0;
		color: #3f3f3b;
		font-size: 16px;
		line-height: 1.55;
		text-wrap: pretty;
	}

	.project-link {
		display: inline-block;
		margin-top: 24px;
		color: inherit;
		font-size: 14px;
		text-underline-offset: 4px;
	}

	.entry-media:focus-visible,
	.entry-details a:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 5px;
	}

	.work-entry--void {
		grid-template-columns: minmax(0, 1fr) minmax(260px, 0.85fr);
	}

	.void-media {
		width: min(100%, 600px);
	}

	.work-entry--gaze {
		grid-template-columns: minmax(260px, 0.88fr) minmax(0, 1.12fr);
	}

	.gaze-media {
		grid-column: 2;
		grid-row: 1;
		width: min(100%, 580px);
		justify-self: end;
	}

	.work-entry--gaze .entry-details {
		grid-column: 1;
		grid-row: 1;
	}

	.work-entry--robot {
		grid-template-columns: minmax(0, 1.08fr) minmax(260px, 0.92fr);
	}

	.robot-media {
		width: min(100%, 620px);
		justify-self: start;
	}

	@media (max-width: 800px) {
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
			font-size: clamp(64px, 18vw, 110px);
		}

		.work-sequence {
			gap: clamp(80px, 14vw, 128px);
			padding-top: 44px;
		}

		.work-entry,
		.work-entry--void,
		.work-entry--gaze,
		.work-entry--robot {
			grid-template-columns: minmax(0, 1fr);
			gap: 24px;
		}

		.gaze-media,
		.work-entry--gaze .entry-details {
			grid-column: auto;
			grid-row: auto;
		}

		.void-media,
		.gaze-media,
		.robot-media {
			width: 100%;
			justify-self: stretch;
		}

		.entry-index {
			margin-bottom: 12px;
		}
	}

	@media (max-width: 480px) {
		.entry-details h2 {
			font-size: clamp(36px, 10vw, 52px);
		}
	}
</style>
