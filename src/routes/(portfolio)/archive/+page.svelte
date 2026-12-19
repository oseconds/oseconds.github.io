<svelte:head>
	<title>Archive — 0seconds</title>
</svelte:head>

<main class="section-page">
	<header class="section-intro">
		<h1>Archive</h1>
		<p>Selected visual archive.</p>
	</header>

	<section class="embed-block">
		<h2>yunè pinku — Heartbeat</h2>
		<p>AI-generated music video.</p>
		<div class="embed">
			<iframe
				src="https://www.youtube-nocookie.com/embed/XdIuk-2ph_k?rel=0&iv_load_policy=3"
				title="yunè pinku - Heartbeat (AI Generated Music Video)"
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				referrerpolicy="strict-origin-when-cross-origin"
				allowfullscreen
			></iframe>
		</div>
	</section>
</main>

<style>
	.section-page {
		width: min(100% - 48px, 1440px);
		margin-inline: auto;
		padding: clamp(40px, 7vw, 100px) 0 120px;
		color: #171715;
	}

	.section-intro {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(260px, 450px);
		gap: 32px;
		align-items: end;
	}

	.section-intro h1 {
		margin: 0;
		font-size: clamp(72px, 13vw, 172px);
		font-weight: 400;
		letter-spacing: -0.085em;
		line-height: 0.85;
	}

	.section-intro p {
		max-width: 32ch;
		margin: 0 0 4px;
		font-size: clamp(17px, 1.65vw, 21px);
		line-height: 1.5;
	}

	.embed-block {
		margin-top: clamp(48px, 7vw, 96px);
		max-width: 960px;
	}

	.embed-block h2 {
		margin: 0 0 8px;
		font-size: clamp(24px, 3vw, 40px);
		font-weight: 400;
		letter-spacing: -0.03em;
	}

	.embed-block p {
		margin: 0 0 20px;
		font-size: 16px;
		line-height: 1.5;
		opacity: 0.75;
	}

	.embed {
		aspect-ratio: 16 / 9;
		background: #111;
	}

	.embed iframe {
		width: 100%;
		height: 100%;
		display: block;
		border: 0;
	}

	@media (max-width: 700px) {
		.section-page {
			width: min(100% - 32px, 1440px);
			padding-top: 44px;
		}

		.section-intro {
			grid-template-columns: minmax(0, 1fr);
			gap: 24px;
			align-items: start;
		}
	}
</style>
