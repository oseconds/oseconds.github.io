<script lang="ts">
	import YouTubeFacade from '$lib/YouTubeFacade.svelte';
</script>

<svelte:head>
	<title>Live — 0seconds</title>
	<meta name="description" content="VJ, realtime audiovisual, and live performance work by 0seconds." />
	<link rel="canonical" href="https://oseconds.github.io/live" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="0seconds" />
	<meta property="og:title" content="Live — 0seconds" />
	<meta property="og:description" content="VJ, realtime audiovisual, and live performance work by 0seconds." />
	<meta property="og:url" content="https://oseconds.github.io/live" />
	<meta property="og:image" content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Live — 0seconds" />
	<meta name="twitter:description" content="VJ, realtime audiovisual, and live performance work by 0seconds." />
	<meta name="twitter:image" content="https://oseconds.github.io/media/portfolio/void-a/void-a-primary-poster.jpg" />
</svelte:head>

<main class="section-page">
	<header class="section-intro">
		<div>
			<h1>Live</h1>
			<p class="subtitle">Performance &amp; VJ</p>
		</div>
		<p>VJ, realtime audiovisual, and performance work.</p>
	</header>

	<div class="embed-list">
	<section class="embed-block">
		<h2>adidas Originals EQUIPMENT — WYXX × 0seconds</h2>
		<p>Realtime audiovisual performance. Layer 41, 2024.</p>
		<YouTubeFacade id="CswT53ibRaw" title="adidas Originals EQUIPMENT — WYXX × 0seconds Live" />
	</section>

	<section class="embed-block">
		<h2>Seoul Community Radio × MASIO Vol.1</h2>
		<p>Realtime audio-reactive visuals operated across all five DJ sets.</p>
		<div class="embed-grid">
			<figure>
				<YouTubeFacade id="-aJbXg090HA" title="Weissen: MASIO | Seoul Community Radio" />
				<figcaption>Weissen</figcaption>
			</figure>
			<figure>
				<YouTubeFacade id="aPHlkdAOD7M" title="Loxxey: MASIO | Seoul Community Radio" />
				<figcaption>Loxxey</figcaption>
			</figure>
			<figure>
				<YouTubeFacade id="iKJOuc8cZf4" title="0Seconds: MASIO | Seoul Community Radio" />
				<figcaption>0seconds</figcaption>
			</figure>
			<figure>
				<YouTubeFacade id="lxSCsNMtf8U" title="Kidmoon: MASIO | Seoul Community Radio" />
				<figcaption>Kidmoon</figcaption>
			</figure>
			<figure>
				<YouTubeFacade id="vLk7XERfFOE" title="Coziest: MASIO | Seoul Community Radio" />
				<figcaption>Coziest</figcaption>
			</figure>
		</div>
	</section>

	<section class="embed-block">
		<h2>Seoul Community Radio × MASIO Vol.2 — 0seconds</h2>
		<p>Live DJ set (UK Bass).</p>
		<YouTubeFacade id="Tigz4sFXdMM" title="UK Bass - Oseconds | [MASIOMASIOMASIO] VOL.2 | SCR" />
	</section>

	<section class="embed-block">
		<h2>CKNS × MASIO — 0seconds UKG Set</h2>
		<p>Live DJ set.</p>
		<YouTubeFacade id="okoevlOXfNw" title="[CKNS x MASIO] 0seconds UKG SET" />
	</section>

	<section class="embed-block">
		<h2>CKNS × MASIO — K1d_Mo0n Summer Mix</h2>
		<p>Live VJ visuals.</p>
		<YouTubeFacade id="QIxCEkG9jg8" title="[CKNS X MASIO] K1d_Mo0n 여름 섞음 SUMMER MIX" />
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

	.section-intro h1 {
		margin: 0;
		font-size: clamp(64px, 11.5vw, 156px);
		font-weight: 400;
		letter-spacing: -0.048em;
		line-height: 0.9;
	}

	.section-intro > p {
		max-width: 34ch;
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

	.embed-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 24px;
	}

	.embed-grid figure {
		margin: 0;
	}

	.embed-grid figcaption {
		margin-top: 8px;
		font-size: 14px;
		color: var(--page-muted);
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
