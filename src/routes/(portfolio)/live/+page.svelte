<script lang="ts">
	import { onMount, tick } from 'svelte';
	import YouTubeFacade from '$lib/YouTubeFacade.svelte';

	interface SetEntry {
		id: string;
		label: string;
		ytId: string;
		iframeTitle: string;
		isArtistSet?: boolean;
	}

	interface LivePerformance {
		id: string;
		index: string;
		title: string;
		venueYear: string;
		role: string;
		ytId?: string;
		iframeTitle?: string;
		sets?: SetEntry[];
	}

	const performances: LivePerformance[] = [
		{
			id: 'wyxx-0seconds',
			index: '01',
			title: 'adidas Originals EQUIPMENT — WYXX × 0seconds',
			venueYear: 'Layer 41, 2024',
			role: 'Realtime audiovisual performance',
			ytId: 'CswT53ibRaw',
			iframeTitle: 'adidas Originals EQUIPMENT — WYXX × 0seconds Live'
		},
		{
			id: 'masio-vol-1',
			index: '02',
			title: 'Seoul Community Radio × MASIO Vol.1',
			venueYear: 'Seoul Community Radio',
			role: 'Realtime audio-reactive visuals across five DJ sets',
			sets: [
				{
					id: 'weissen',
					label: 'Weissen',
					ytId: '-aJbXg090HA',
					iframeTitle: 'Weissen: MASIO | Seoul Community Radio'
				},
				{
					id: 'loxxey',
					label: 'Loxxey',
					ytId: 'aPHlkdAOD7M',
					iframeTitle: 'Loxxey: MASIO | Seoul Community Radio'
				},
				{
					id: '0seconds',
					label: '0seconds',
					ytId: 'iKJOuc8cZf4',
					iframeTitle: '0Seconds: MASIO | Seoul Community Radio',
					isArtistSet: true
				},
				{
					id: 'kidmoon',
					label: 'Kidmoon',
					ytId: 'lxSCsNMtf8U',
					iframeTitle: 'Kidmoon: MASIO | Seoul Community Radio'
				},
				{
					id: 'coziest',
					label: 'Coziest',
					ytId: 'vLk7XERfFOE',
					iframeTitle: 'Coziest: MASIO | Seoul Community Radio'
				}
			]
		},
		{
			id: 'masio-vol-2',
			index: '03',
			title: 'Seoul Community Radio × MASIO Vol.2 — 0seconds',
			venueYear: 'Seoul Community Radio',
			role: 'Live DJ set (UK Bass)',
			ytId: 'Tigz4sFXdMM',
			iframeTitle: 'UK Bass - Oseconds | [MASIOMASIOMASIO] VOL.2 | SCR'
		},
		{
			id: 'ckns-ukg',
			index: '04',
			title: 'CKNS × MASIO — 0seconds UKG Set',
			venueYear: 'CKNS × MASIO',
			role: 'Live DJ set',
			ytId: 'okoevlOXfNw',
			iframeTitle: '[CKNS x MASIO] 0seconds UKG SET'
		},
		{
			id: 'ckns-summer-mix',
			index: '05',
			title: 'CKNS × MASIO — K1d_Mo0n Summer Mix',
			venueYear: 'CKNS × MASIO',
			role: 'Live VJ visuals',
			ytId: 'QIxCEkG9jg8',
			iframeTitle: '[CKNS X MASIO] K1d_Mo0n 여름 섞음 SUMMER MIX'
		}
	];

	let activePerfId = $state(performances[0].id);
	let activeMasioSetId = $state('weissen');

	const activePerf = $derived(
		performances.find((perf) => perf.id === activePerfId) ?? performances[0]
	);

	const activeSet = $derived.by(() => {
		if (!activePerf.sets) return null;
		return activePerf.sets.find((set) => set.id === activeMasioSetId) ?? activePerf.sets[0];
	});

	const activeVideo = $derived.by(() => {
		if (activeSet) {
			return { ytId: activeSet.ytId, iframeTitle: activeSet.iframeTitle };
		}
		return {
			ytId: activePerf.ytId ?? '',
			iframeTitle: activePerf.iframeTitle ?? activePerf.title
		};
	});

	const activeRoleText = $derived.by(() => {
		if (!activeSet) return activePerf.role;
		return activeSet.isArtistSet
			? 'DJ set & realtime audio-reactive visuals'
			: `Realtime audio-reactive visuals (${activeSet.label} DJ set)`;
	});

	function selectPerformance(id: string) {
		if (activePerfId !== id && id === 'masio-vol-1') {
			activeMasioSetId = 'weissen';
		}
		activePerfId = id;
	}

	function scrollBehavior(): ScrollBehavior {
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
	}

	async function syncFromHash() {
		const hash = decodeURIComponent(window.location.hash.slice(1));
		if (!hash || !performances.some((perf) => perf.id === hash)) return;
		selectPerformance(hash);
		await tick();
		document.getElementById('live-stage')?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
	}

	onMount(() => {
		window.addEventListener('hashchange', syncFromHash);
		void syncFromHash();
		return () => {
			window.removeEventListener('hashchange', syncFromHash);
		};
	});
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
	<meta property="og:image" content="https://i.ytimg.com/vi/CswT53ibRaw/maxresdefault.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Live — 0seconds" />
	<meta name="twitter:description" content="VJ, realtime audiovisual, and live performance work by 0seconds." />
	<meta name="twitter:image" content="https://i.ytimg.com/vi/CswT53ibRaw/maxresdefault.jpg" />
</svelte:head>

<main class="section-page">
	<header class="section-intro">
		<div>
			<h1>Live</h1>
			<p class="subtitle">Performance &amp; VJ</p>
		</div>
		<p>VJ, realtime audiovisual, and performance work.</p>
	</header>

	<div class="live-layout">
		<section id="live-stage" class="stage" aria-label="Selected performance stage">
			<div class="stage-frame">
				{#key activeVideo.ytId}
					<YouTubeFacade id={activeVideo.ytId} title={activeVideo.iframeTitle} eager={true} />
				{/key}
			</div>

			<div class="stage-details">
				<div class="stage-heading">
					<span class="stage-index">{activePerf.index}</span>
					<div class="stage-title-group">
						<h2>{activePerf.title}</h2>
						<p class="stage-meta">
							<span>{activePerf.venueYear}</span>
							<span class="meta-sep" aria-hidden="true">·</span>
							<span>{activeRoleText}</span>
						</p>
					</div>
					<a
						class="stage-external"
						href={`https://www.youtube.com/watch?v=${activeVideo.ytId}`}
						target="_blank"
						rel="noopener noreferrer"
					>
						Watch on YouTube <span aria-hidden="true">↗</span>
					</a>
				</div>

				{#if activePerf.sets}
					<div class="setlist-block">
						<div class="setlist-header">
							<span class="setlist-label">MASIO Vol.1 Setlist</span>
							<p class="setlist-note">0seconds operated realtime audio-reactive visuals across all five sets; 0seconds marks the artist’s own DJ set.</p>
						</div>
						<div class="setlist-bar" role="group" aria-label="MASIO Vol.1 DJ sets">
							{#each activePerf.sets as set (set.id)}
								{@const isCurrentSet = activeSet?.id === set.id}
								<button
									type="button"
									class="set-button"
									class:is-active={isCurrentSet}
									aria-pressed={isCurrentSet}
									onclick={() => (activeMasioSetId = set.id)}
								>
									<span>{set.label}</span>
									{#if set.isArtistSet}
										<span class="set-tag">DJ</span>
									{/if}
								</button>
							{/each}
						</div>
					</div>
				{/if}
			</div>
		</section>

		<aside class="programme" aria-label="Performance programme">
			<h2 class="programme-heading">Programme</h2>
			<ol class="programme-list">
				{#each performances as perf (perf.id)}
					{@const isActive = perf.id === activePerf.id}
					<li>
						<button
							id={perf.id}
							type="button"
							class="programme-item"
							class:is-active={isActive}
							aria-pressed={isActive}
							onclick={() => selectPerformance(perf.id)}
						>
							<span class="programme-index">{perf.index}</span>
							<span class="programme-copy">
								<span class="programme-title">{perf.title}</span>
								<span class="programme-meta">
									{perf.role} · {perf.venueYear}
								</span>
							</span>
							{#if perf.sets}
								<span class="programme-count">5 sets</span>
							{/if}
						</button>
					</li>
				{/each}
			</ol>
		</aside>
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
		margin-bottom: clamp(56px, 8vw, 104px);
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

	.live-layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(290px, 360px);
		gap: clamp(32px, 4vw, 64px);
		align-items: start;
	}

	.stage {
		min-width: 0;
		scroll-margin-top: 24px;
	}

	.stage-details {
		margin-top: 18px;
		padding-top: 18px;
		border-top: 1px solid #c9c8c2;
	}

	.stage-heading {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: 10px 18px;
		align-items: baseline;
	}

	.stage-index {
		color: var(--page-muted);
		font-size: 13px;
		font-variant-numeric: tabular-nums;
	}

	.stage-title-group {
		min-width: 0;
	}

	.stage-title-group h2 {
		margin: 0;
		font-size: clamp(20px, 2.3vw, 28px);
		font-weight: 400;
		letter-spacing: -0.02em;
		line-height: 1.25;
		word-break: keep-all;
	}

	.stage-meta {
		margin: 6px 0 0;
		display: flex;
		flex-wrap: wrap;
		gap: 4px 8px;
		color: var(--page-muted);
		font-size: 14px;
		line-height: 1.5;
		word-break: keep-all;
	}

	.meta-sep {
		color: #b5b4ad;
	}

	.stage-external {
		color: #171715;
		font-size: 13px;
		text-decoration: none;
		border-bottom: 1px solid #c9c8c2;
		padding-bottom: 2px;
		white-space: nowrap;
	}

	.stage-external:hover {
		border-bottom-color: #171715;
	}

	.setlist-block {
		margin-top: 22px;
		padding: 16px 18px;
		border: 1px solid #c9c8c2;
		background: #faf9f6;
	}

	.setlist-header {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 6px 16px;
		margin-bottom: 12px;
	}

	.setlist-label {
		color: #171715;
		font-size: 12px;
		font-weight: 500;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.setlist-note {
		margin: 0;
		color: var(--page-muted);
		font-size: 13px;
		line-height: 1.45;
		word-break: keep-all;
	}

	.setlist-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.set-button {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 36px;
		padding: 7px 14px;
		border: 1px solid #c9c8c2;
		background: #fff;
		color: #171715;
		font: 14px/1 var(--font-sans);
		cursor: pointer;
		transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
	}

	.set-button:hover {
		border-color: #171715;
	}

	.set-button.is-active {
		border-color: #171715;
		background: #171715;
		color: #fff;
	}

	.set-tag {
		padding: 2px 5px;
		border: 1px solid currentColor;
		font-size: 10px;
		line-height: 1;
		letter-spacing: 0.04em;
		opacity: 0.85;
	}

	.programme-heading {
		margin: 0 0 12px;
		color: var(--page-muted);
		font-size: 12px;
		font-weight: 500;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	.programme-list {
		margin: 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid #c9c8c2;
	}

	.programme-item {
		width: 100%;
		display: grid;
		grid-template-columns: 28px minmax(0, 1fr) auto;
		gap: 10px;
		align-items: start;
		padding: 16px 12px 16px 10px;
		border: 0;
		border-bottom: 1px solid #c9c8c2;
		border-left: 2px solid transparent;
		background: transparent;
		color: #171715;
		font-family: var(--font-sans);
		text-align: left;
		cursor: pointer;
		scroll-margin-top: 24px;
		transition: background-color 140ms ease, border-left-color 140ms ease;
	}

	.programme-item:hover {
		background: #faf9f6;
	}

	.programme-item.is-active {
		border-left-color: #171715;
		background: #f5f4f0;
	}

	.programme-index {
		color: var(--page-muted);
		font-size: 12px;
		font-variant-numeric: tabular-nums;
		padding-top: 3px;
	}

	.programme-item.is-active .programme-index {
		color: #171715;
		font-weight: 500;
	}

	.programme-copy {
		display: flex;
		flex-direction: column;
		gap: 4px;
		min-width: 0;
	}

	.programme-title {
		font-size: 14px;
		font-weight: 500;
		line-height: 1.35;
		word-break: keep-all;
		overflow-wrap: break-word;
	}

	.programme-meta {
		color: var(--page-muted);
		font-size: 12px;
		line-height: 1.45;
		word-break: keep-all;
		overflow-wrap: break-word;
	}

	.programme-count {
		color: var(--page-muted);
		font-size: 11px;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
		padding-top: 3px;
	}

	.stage-external:focus-visible,
	.set-button:focus-visible,
	.programme-item:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 2px;
	}

	@media (prefers-reduced-motion: reduce) {
		.set-button,
		.programme-item {
			transition: none;
		}
	}

	@media (max-width: 1023px) {
		.live-layout {
			grid-template-columns: minmax(0, 1fr);
			gap: 40px;
		}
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
			margin-bottom: 48px;
		}

		.stage-heading {
			grid-template-columns: auto minmax(0, 1fr);
		}

		.stage-external {
			grid-column: 2;
			justify-self: start;
		}

		.setlist-block {
			padding: 14px;
		}
	}
</style>
