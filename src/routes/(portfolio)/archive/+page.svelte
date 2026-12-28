<script lang="ts">
	import YouTubeFacade from '$lib/YouTubeFacade.svelte';
</script>

<svelte:head>
	<title>Archive — 0seconds</title>
	<meta name="description" content="Selected visual archive by 0seconds: projection video, AI-generated music video, realtime sound visuals, and audiovisual studies." />
	<link rel="canonical" href="https://oseconds.github.io/archive" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="0seconds" />
	<meta property="og:title" content="Archive — 0seconds" />
	<meta property="og:description" content="Selected visual archive by 0seconds: projection video, AI-generated music video, realtime sound visuals, and audiovisual studies." />
	<meta property="og:url" content="https://oseconds.github.io/archive" />
	<meta property="og:image" content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Archive — 0seconds" />
	<meta name="twitter:description" content="Selected visual archive by 0seconds: projection video, AI-generated music video, realtime sound visuals, and audiovisual studies." />
	<meta name="twitter:image" content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg" />
</svelte:head>

<main class="section-page">
	<header class="section-intro">
		<div>
			<h1>Archive</h1>
			<p class="subtitle">Selected visual archive</p>
		</div>
		<p>Projection video, AI-generated visuals, realtime sound visuals, and audiovisual studies.</p>
	</header>

	<div class="embed-list">
	<section class="embed-block">
		<h2>OUMTT — Human Exhibition: 空</h2>
		<p>Projection video for an immersive dance performance exhibition.</p>
		<YouTubeFacade id="MY0nYj8Gc2Q" title="OUMTT — Human Exhibition: 空" />
	</section>

	<section class="embed-block">
		<h2>yunè pinku — Heartbeat</h2>
		<p>AI-generated music video.</p>
		<YouTubeFacade id="XdIuk-2ph_k" title="yunè pinku - Heartbeat (AI Generated Music Video)" />
	</section>

	<section class="embed-block">
		<h2>Contemporary Dance — Realtime Sound Visual</h2>
		<p>Realtime audio-reactive visuals for contemporary dance. TouchDesigner.</p>
		<YouTubeFacade id="f4WljP495sk" title="Contemporary Dance — Realtime Sound Visual 1" />
	</section>

	<section class="embed-block">
		<h2>Contemporary Dance — Realtime Sound Visual 2</h2>
		<p>Realtime audio-reactive visuals for contemporary dance. TouchDesigner.</p>
		<YouTubeFacade id="fe_-hHbl5C4" title="Contemporary Dance — Realtime Sound Visual 2" />
	</section>

	<section class="embed-block">
		<h2>Blind Minotaur — Visualizer</h2>
		<p>Music visualizer for the 0seconds single.</p>
		<YouTubeFacade id="wvWQ3BdPs1A" title="Blind Minotaur Led by a Girl through the Night (1934)" />
	</section>

	<section class="embed-block">
		<h2>능지: 기록 사진의 전율 — Audio by 0seconds</h2>
		<p>CHEN Chieh-Jen, Lingchi – Echoes of a Historical Photograph (2002). Audio reinterpretation.</p>
		<YouTubeFacade id="fTWsoZmrpQs" title="능지: 기록 사진의 전율 — Audio by 0seconds" />
	</section>

	<section class="embed-block">
		<h2>공장 (Factory) — Audio by 0seconds</h2>
		<p>CHEN Chieh-Jen, Factory (2003). Audio reinterpretation.</p>
		<YouTubeFacade id="2uw4sORf6NU" title="공장 (Factory) — Audio by 0seconds" />
	</section>

	<section class="embed-block">
		<h2>12연기(緣起)에 대한 노트 — Audio by 0seconds</h2>
		<p>CHEN Chieh-Jen, Notes on the Twelve Karmas (1999-2000, re-edited 2018). Audio reinterpretation.</p>
		<YouTubeFacade id="kfEp-Rboyt0" title="12연기(緣起)에 대한 노트 — Audio by 0seconds" />
	</section>

	<section class="embed-block">
		<h2>Dub — Ableton Live &amp; Max/MSP</h2>
		<p>Early audiovisual system study.</p>
		<YouTubeFacade id="lDcl0BRnLYw" title="Dub.AbletonLive&MaxMSP" />
	</section>
	</div>
</main>

<style>
	.section-page {
		--page-muted: #686761;
		width: min(100% - 48px, 1440px);
		margin-inline: auto;
		padding: clamp(40px, 7vw, 100px) 0 120px;
		color: #171715;
	}

	.section-intro {
		display: grid;
		grid-template-columns: max-content minmax(240px, 440px);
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

	.section-intro h1 {
		margin: 0;
		font-size: clamp(64px, 11.5vw, 156px);
		font-weight: 400;
		letter-spacing: -0.048em;
		line-height: 0.9;
	}

	.section-intro > p {
		max-width: 40ch;
		margin: 0 0 2px;
		font-size: clamp(16px, 1.5vw, 19px);
		line-height: 1.55;
		text-wrap: pretty;
	}

	.embed-list {
		border-top: 1px solid #c9c8c2;
	}

	.embed-block {
		padding: clamp(44px, 6.5vw, 84px) 0;
		border-bottom: 1px solid #c9c8c2;
	}

	.embed-block > :global(*) {
		max-width: 960px;
	}

	.embed-block h2 {
		margin: 0 0 8px;
		font-size: clamp(22px, 2.8vw, 36px);
		font-weight: 400;
		letter-spacing: -0.02em;
		line-height: 1.25;
		text-wrap: balance;
		word-break: keep-all;
	}

	.embed-block p {
		max-width: 62ch;
		margin: 0 0 22px;
		font-size: 15px;
		line-height: 1.55;
		color: var(--page-muted);
		text-wrap: pretty;
		word-break: keep-all;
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
			margin-bottom: 56px;
		}

		.embed-block {
			padding-block: 40px;
		}
	}
</style>
