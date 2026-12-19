<svelte:head>
	<title>Live — 0seconds</title>
</svelte:head>

<main class="section-page">
	<header class="section-intro">
		<h1>Live</h1>
		<p>VJ, realtime audiovisual, and performance work.</p>
	</header>

	<section class="embed-block">
		<h2>Seoul Community Radio × MASIO Vol.1</h2>
		<p>Realtime audio-reactive visuals operated across all five DJ sets.</p>
		<div class="embed-grid">
			<figure>
				<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/-aJbXg090HA?rel=0&iv_load_policy=3" title="Weissen: MASIO | Seoul Community Radio" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
				<figcaption>Weissen</figcaption>
			</figure>
			<figure>
				<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/aPHlkdAOD7M?rel=0&iv_load_policy=3" title="Loxxey: MASIO | Seoul Community Radio" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
				<figcaption>Loxxey</figcaption>
			</figure>
			<figure>
				<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/iKJOuc8cZf4?rel=0&iv_load_policy=3" title="0Seconds: MASIO | Seoul Community Radio" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
				<figcaption>0Seconds</figcaption>
			</figure>
			<figure>
				<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/lxSCsNMtf8U?rel=0&iv_load_policy=3" title="Kidmoon: MASIO | Seoul Community Radio" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
				<figcaption>Kidmoon</figcaption>
			</figure>
			<figure>
				<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/vLk7XERfFOE?rel=0&iv_load_policy=3" title="Coziest: MASIO | Seoul Community Radio" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
				<figcaption>Coziest</figcaption>
			</figure>
		</div>
	</section>

	<section class="embed-block">
		<h2>Seoul Community Radio × MASIO Vol.2 — 0seconds</h2>
		<p>Live DJ set (UK Bass).</p>
		<div class="embed">
			<iframe src="https://www.youtube-nocookie.com/embed/Tigz4sFXdMM?rel=0&iv_load_policy=3" title="UK Bass - Oseconds | [MASIOMASIOMASIO] VOL.2 | SCR" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
		</div>
	</section>

	<section class="embed-block">
		<h2>CKNS × MASIO — 0seconds UKG Set</h2>
		<p>Live DJ set.</p>
		<div class="embed">
			<iframe
				src="https://www.youtube-nocookie.com/embed/okoevlOXfNw?rel=0&iv_load_policy=3"
				title="[CKNS x MASIO] 0seconds UKG SET"
				loading="lazy"
				allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
				referrerpolicy="strict-origin-when-cross-origin"
				allowfullscreen
			></iframe>
		</div>
	</section>

	<section class="embed-block">
		<h2>CKNS × MASIO — K1d_Mo0n Summer Mix</h2>
		<p>Live VJ visuals.</p>
		<div class="embed">
			<iframe
				src="https://www.youtube-nocookie.com/embed/QIxCEkG9jg8?rel=0&iv_load_policy=3"
				title="[CKNS X MASIO] K1d_Mo0n 여름 섞음 SUMMER MIX"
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
