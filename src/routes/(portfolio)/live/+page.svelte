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
</svelte:head>

<main class="section-page">
	<header class="section-intro">
		<h1>Live</h1>
		<p>VJ, realtime audiovisual, and performance work.</p>
	</header>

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
				<figcaption>0Seconds</figcaption>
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
		opacity: 0.75;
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
