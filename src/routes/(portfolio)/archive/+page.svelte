<script lang="ts">
	import { onMount, tick } from 'svelte';
	import YouTubeFacade from '$lib/YouTubeFacade.svelte';

	interface ArchiveItem {
		id: string;
		index: string;
		ytId: string;
		title: string;
		iframeTitle: string;
		note: string;
		creditBadge?: string;
	}

	const items: ArchiveItem[] = [
		{
			id: 'oumtt-human-exhibition',
			index: '01',
			ytId: 'MY0nYj8Gc2Q',
			title: 'OUMTT — Human Exhibition: 空',
			iframeTitle: 'OUMTT — Human Exhibition: 空',
			note: 'Projection video for an immersive dance performance exhibition.'
		},
		{
			id: 'yune-pinku-heartbeat',
			index: '02',
			ytId: 'XdIuk-2ph_k',
			title: 'yunè pinku — Heartbeat',
			iframeTitle: 'yunè pinku - Heartbeat (AI Generated Music Video)',
			note: 'AI-generated music video.'
		},
		{
			id: 'contemporary-dance-1',
			index: '03',
			ytId: 'f4WljP495sk',
			title: 'Contemporary Dance — Realtime Sound Visual',
			iframeTitle: 'Contemporary Dance — Realtime Sound Visual 1',
			note: 'Realtime audio-reactive visuals for contemporary dance. TouchDesigner.'
		},
		{
			id: 'contemporary-dance-2',
			index: '04',
			ytId: 'fe_-hHbl5C4',
			title: 'Contemporary Dance — Realtime Sound Visual 2',
			iframeTitle: 'Contemporary Dance — Realtime Sound Visual 2',
			note: 'Realtime audio-reactive visuals for contemporary dance. TouchDesigner.'
		},
		{
			id: 'blind-minotaur',
			index: '05',
			ytId: 'wvWQ3BdPs1A',
			title: 'Blind Minotaur — Visualizer',
			iframeTitle: 'Blind Minotaur Led by a Girl through the Night (1934)',
			note: 'Music visualizer for the 0seconds single.'
		},
		{
			id: 'chen-lingchi',
			index: '06',
			ytId: 'fTWsoZmrpQs',
			title: '능지: 기록 사진의 전율 — Audio by 0seconds',
			iframeTitle: '능지: 기록 사진의 전율 — Audio by 0seconds',
			note: 'CHEN Chieh-Jen, Lingchi – Echoes of a Historical Photograph (2002). Audio reinterpretation.',
			creditBadge: 'Audio by 0seconds'
		},
		{
			id: 'chen-factory',
			index: '07',
			ytId: '2uw4sORf6NU',
			title: '공장 (Factory) — Audio by 0seconds',
			iframeTitle: '공장 (Factory) — Audio by 0seconds',
			note: 'CHEN Chieh-Jen, Factory (2003). Audio reinterpretation.',
			creditBadge: 'Audio by 0seconds'
		},
		{
			id: 'chen-twelve-karmas',
			index: '08',
			ytId: 'kfEp-Rboyt0',
			title: '12연기(緣起)에 대한 노트 — Audio by 0seconds',
			iframeTitle: '12연기(緣起)에 대한 노트 — Audio by 0seconds',
			note: 'CHEN Chieh-Jen, Notes on the Twelve Karmas (1999-2000, re-edited 2018). Audio reinterpretation.',
			creditBadge: 'Audio by 0seconds'
		},
		{
			id: 'dub-maxmsp',
			index: '09',
			ytId: 'lDcl0BRnLYw',
			title: 'Dub — Ableton Live & Max/MSP',
			iframeTitle: 'Dub.AbletonLive&MaxMSP',
			note: 'Early audiovisual system study.'
		}
	];

	let activeId = $state<string | null>(null);
	let autoPlayActive = $state(false);
	let columns = $state(3);
	let fallbackToHq = $state<Record<string, boolean>>({});

	const activeIndex = $derived(activeId ? items.findIndex((item) => item.id === activeId) : -1);
	const activeItem = $derived(activeIndex >= 0 ? items[activeIndex] : null);
	const insertAfterIndex = $derived.by(() => {
		if (activeIndex < 0) return -1;
		const row = Math.floor(activeIndex / columns);
		return Math.min(items.length - 1, (row + 1) * columns - 1);
	});

	function thumbSrc(ytId: string) {
		return fallbackToHq[ytId]
			? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
			: `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`;
	}

	function handleThumbLoad(ytId: string, event: Event) {
		const img = event.currentTarget as HTMLImageElement;
		if (!fallbackToHq[ytId] && img.naturalWidth <= 120) {
			fallbackToHq = { ...fallbackToHq, [ytId]: true };
		}
	}

	function handleThumbError(ytId: string) {
		if (!fallbackToHq[ytId]) {
			fallbackToHq = { ...fallbackToHq, [ytId]: true };
		}
	}

	function selectItem(id: string, fromUserClick: boolean) {
		if (fromUserClick && activeId === id) {
			closePlayer(false);
			return;
		}
		activeId = id;
		autoPlayActive = fromUserClick;
	}

	function closePlayer(restoreFocus = true) {
		const previousId = activeId;
		activeId = null;
		autoPlayActive = false;
		if (restoreFocus && previousId) {
			const button = document.getElementById(previousId)?.querySelector('button');
			if (button instanceof HTMLButtonElement) {
				button.focus();
			}
		}
	}

	function scrollBehavior(): ScrollBehavior {
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
	}

	async function syncFromHash() {
		const hash = decodeURIComponent(window.location.hash.slice(1));
		if (!hash || !items.some((item) => item.id === hash)) return;
		activeId = hash;
		autoPlayActive = false;
		await tick();
		document.getElementById(hash)?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
	}

	onMount(() => {
		const mq = window.matchMedia('(max-width: 900px)');
		const updateColumns = () => {
			columns = mq.matches ? 2 : 3;
		};
		updateColumns();
		mq.addEventListener('change', updateColumns);
		window.addEventListener('hashchange', syncFromHash);
		void syncFromHash();

		return () => {
			mq.removeEventListener('change', updateColumns);
			window.removeEventListener('hashchange', syncFromHash);
		};
	});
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
	<meta property="og:image" content="https://i.ytimg.com/vi/MY0nYj8Gc2Q/maxresdefault.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Archive — 0seconds" />
	<meta name="twitter:description" content="Selected visual archive by 0seconds: projection video, AI-generated music video, realtime sound visuals, and audiovisual studies." />
	<meta name="twitter:image" content="https://i.ytimg.com/vi/MY0nYj8Gc2Q/maxresdefault.jpg" />
</svelte:head>

<main class="section-page">
	<header class="section-intro">
		<div>
			<h1>Archive</h1>
			<p class="subtitle">Selected visual archive</p>
		</div>
		<p>Projection video, AI-generated visuals, realtime sound visuals, and audiovisual studies.</p>
	</header>

	<section class="contact-sheet" aria-label="Archive contact sheet">
		{#each items as item, i (item.id)}
			{@const isActive = item.id === activeId}
			<article id={item.id} class="sheet-item" class:is-active={isActive}>
				<div class="sheet-thumb" aria-hidden="true">
					<img
						src={thumbSrc(item.ytId)}
						alt=""
						loading={i < 3 ? 'eager' : 'lazy'}
						onload={(event) => handleThumbLoad(item.ytId, event)}
						onerror={() => handleThumbError(item.ytId)}
					/>
					<span class="thumb-cue">
						{#if isActive}
							Open
						{:else}
							<span class="play-triangle"></span>
						{/if}
					</span>
				</div>

				<div class="sheet-body">
					<div class="sheet-meta">
						<span class="sheet-index">{item.index}</span>
						{#if item.creditBadge}
							<span class="credit-badge">{item.creditBadge}</span>
						{/if}
					</div>
					<h2>
						<button
							type="button"
							class="sheet-trigger"
							aria-expanded={isActive}
							aria-controls={isActive ? 'archive-player-panel' : undefined}
							onclick={() => selectItem(item.id, true)}
						>
							{item.title}
						</button>
					</h2>
					<p class="sheet-note">{item.note}</p>
				</div>
			</article>

			{#if activeItem && i === insertAfterIndex}
				<div id="archive-player-panel" class="player-panel" role="region" aria-label={`Player: ${activeItem.title}`}>
					<div class="player-header">
						<div class="player-heading">
							<div class="player-meta">
								<span class="sheet-index">{activeItem.index}</span>
								{#if activeItem.creditBadge}
									<span class="credit-badge">{activeItem.creditBadge}</span>
								{/if}
							</div>
							<h3>{activeItem.title}</h3>
							<p>{activeItem.note}</p>
						</div>
						<div class="player-actions">
							<a
								class="player-external"
								href={`https://www.youtube.com/watch?v=${activeItem.ytId}`}
								target="_blank"
								rel="noopener noreferrer"
							>
								Watch on YouTube <span aria-hidden="true">↗</span>
							</a>
							<button
								type="button"
								class="player-close"
								aria-label={`Close ${activeItem.title}`}
								onclick={() => closePlayer(true)}
							>
								Close <span aria-hidden="true">×</span>
							</button>
						</div>
					</div>
					<div class="player-stage">
						{#key activeItem.id}
							<YouTubeFacade
								id={activeItem.ytId}
								title={activeItem.iframeTitle}
								eager={true}
								autoPlay={autoPlayActive}
							/>
						{/key}
					</div>
				</div>
			{/if}
		{/each}
	</section>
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
		max-width: 40ch;
		margin: 0 0 2px;
		font-size: clamp(16px, 1.5vw, 19px);
		line-height: 1.55;
		text-wrap: pretty;
	}

	.contact-sheet {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		border-top: 1px solid #c9c8c2;
		border-left: 1px solid #c9c8c2;
	}

	.sheet-item {
		position: relative;
		display: flex;
		flex-direction: column;
		min-width: 0;
		padding: clamp(14px, 1.8vw, 22px);
		border-right: 1px solid #c9c8c2;
		border-bottom: 1px solid #c9c8c2;
		background: #fff;
		scroll-margin-top: 24px;
		transition: background-color 140ms ease;
	}

	.sheet-item:hover {
		background: #faf9f6;
	}

	.sheet-item.is-active {
		background: #f5f4f0;
		box-shadow: inset 0 -2px 0 #171715;
	}

	.sheet-thumb {
		position: relative;
		aspect-ratio: 16 / 9;
		width: 100%;
		overflow: hidden;
		background: #ecebe6;
	}

	.sheet-thumb img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 240ms ease;
	}

	.sheet-item:hover .sheet-thumb img {
		transform: scale(1.015);
	}

	.thumb-cue {
		position: absolute;
		right: 10px;
		bottom: 10px;
		min-width: 32px;
		height: 32px;
		padding-inline: 10px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: rgba(23, 23, 21, 0.78);
		color: #fff;
		font-size: 11px;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		transition: background-color 140ms ease;
	}

	.sheet-item:hover .thumb-cue,
	.sheet-item.is-active .thumb-cue {
		background: #171715;
	}

	.play-triangle {
		display: block;
		width: 0;
		height: 0;
		margin-left: 2px;
		border-style: solid;
		border-width: 5px 0 5px 9px;
		border-color: transparent transparent transparent #fff;
	}

	.sheet-body {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding-top: 12px;
		min-width: 0;
	}

	.sheet-meta,
	.player-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 6px 10px;
	}

	.sheet-index {
		color: var(--page-muted);
		font-size: 12px;
		font-variant-numeric: tabular-nums;
	}

	.credit-badge {
		display: inline-block;
		padding: 2px 7px;
		border: 1px solid #c9c8c2;
		background: #f4f3ef;
		color: #171715;
		font-size: 11px;
		line-height: 1.3;
		letter-spacing: 0.01em;
		white-space: nowrap;
	}

	.sheet-body h2 {
		margin: 0;
		font-size: clamp(14px, 1.35vw, 17px);
		font-weight: 500;
		letter-spacing: -0.012em;
		line-height: 1.32;
		word-break: keep-all;
		overflow-wrap: break-word;
	}

	.sheet-trigger {
		display: inline;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		text-align: left;
		cursor: pointer;
	}

	.sheet-trigger::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.sheet-trigger:focus-visible {
		outline: none;
	}

	.sheet-item:has(.sheet-trigger:focus-visible) {
		outline: 2px solid #171715;
		outline-offset: -2px;
		z-index: 1;
	}

	@supports not selector(:has(*)) {
		.sheet-trigger:focus-visible {
			outline: 2px solid #171715;
			outline-offset: 2px;
		}
	}

	.sheet-note {
		margin: 0;
		color: var(--page-muted);
		font-size: 13px;
		line-height: 1.48;
		word-break: keep-all;
		overflow-wrap: break-word;
	}

	.player-panel {
		grid-column: 1 / -1;
		padding: clamp(24px, 3.6vw, 44px) clamp(16px, 2.8vw, 36px) clamp(28px, 4vw, 48px);
		border-right: 1px solid #c9c8c2;
		border-bottom: 1px solid #171715;
		background: #faf9f6;
	}

	.player-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		gap: 16px 32px;
		max-width: 1040px;
		margin-bottom: 20px;
	}

	.player-heading {
		min-width: 0;
		flex: 1 1 320px;
	}

	.player-heading h3 {
		margin: 8px 0 6px;
		font-size: clamp(20px, 2.4vw, 30px);
		font-weight: 400;
		letter-spacing: -0.02em;
		line-height: 1.25;
		word-break: keep-all;
	}

	.player-heading p {
		margin: 0;
		max-width: 62ch;
		color: var(--page-muted);
		font-size: 14px;
		line-height: 1.5;
		word-break: keep-all;
	}

	.player-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px 20px;
		padding-top: 2px;
	}

	.player-external {
		color: #171715;
		font-size: 14px;
		text-decoration: none;
		border-bottom: 1px solid #c9c8c2;
		padding-bottom: 2px;
		white-space: nowrap;
	}

	.player-external:hover {
		border-bottom-color: #171715;
	}

	.player-close {
		min-height: 36px;
		padding: 6px 14px;
		border: 1px solid #c9c8c2;
		background: #fff;
		color: #171715;
		font: 14px/1 var(--font-sans);
		cursor: pointer;
		white-space: nowrap;
		transition: border-color 140ms ease, background-color 140ms ease;
	}

	.player-close:hover {
		border-color: #171715;
		background: #f4f3ef;
	}

	.player-external:focus-visible,
	.player-close:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 3px;
	}

	.player-stage {
		max-width: 1040px;
	}

	@media (prefers-reduced-motion: reduce) {
		.sheet-item,
		.sheet-thumb img,
		.thumb-cue,
		.player-close {
			transition: none;
		}
	}

	@media (max-width: 900px) {
		.contact-sheet {
			grid-template-columns: repeat(2, minmax(0, 1fr));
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

		.sheet-item {
			padding: 12px;
		}

		.thumb-cue {
			right: 6px;
			bottom: 6px;
			min-width: 26px;
			height: 26px;
			padding-inline: 8px;
			font-size: 10px;
		}

		.sheet-note {
			font-size: 12px;
		}
	}
</style>
