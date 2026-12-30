<script lang="ts">
	import { page } from '$app/state';

	let { children } = $props();
</script>

<div class="portfolio-shell">
	<header class="portfolio-header">
		<nav aria-label="Portfolio navigation">
			<a class="home-link" href="/">0seconds</a>
			<div class="section-links">
				<a href="/work" aria-current={page.url.pathname === '/work' ? 'page' : page.url.pathname.startsWith('/work/') ? 'location' : undefined}>Work</a>
				<a data-sveltekit-preload-data="off" data-sveltekit-preload-code="off" href="/ant" aria-current={page.url.pathname === '/ant' ? 'page' : page.url.pathname.startsWith('/ant/') ? 'location' : undefined}>ANT</a>
				<a href="/archive" aria-current={page.url.pathname === '/archive' ? 'page' : undefined}>Archive</a>
				<a href="/live" aria-current={page.url.pathname === '/live' ? 'page' : undefined}>Live</a>
				<a href="/info" aria-current={page.url.pathname === '/info' ? 'page' : undefined}>Info</a>
			</div>
		</nav>
	</header>

	<div class="portfolio-main">
		{@render children()}
	</div>

	<footer class="portfolio-footer">
		<span class="footer-identity">0seconds</span>
		<nav class="footer-links" aria-label="Footer navigation">
			<a href="/work">Work</a>
			<a data-sveltekit-preload-data="off" data-sveltekit-preload-code="off" href="/ant">ANT</a>
			<a href="/archive">Archive</a>
			<a href="/live">Live</a>
			<a href="/info">Info</a>
			<span class="footer-sep" aria-hidden="true"></span>
			<a class="footer-canvas" href="/canvas">Canvas <span aria-hidden="true">→</span></a>
		</nav>
	</footer>
</div>

<style>
	.portfolio-shell {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
		background: #fff;
		color: #171715;
		font-family: var(--font-sans);
	}

	.portfolio-main {
		flex: 1;
	}

	.portfolio-header {
		width: min(100% - 48px, 1440px);
		margin-inline: auto;
		padding-block: 16px;
		color: #171715;
		font: 1rem/1.4 var(--font-sans);
	}

	.portfolio-header nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px 24px;
	}

	.portfolio-header a,
	.portfolio-footer a {
		color: inherit;
		text-decoration: none;
	}

	.portfolio-header a:hover,
	.portfolio-footer a:hover {
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	.section-links a[aria-current] {
		font-weight: 600;
	}

	.portfolio-header a:focus-visible,
	.portfolio-footer a:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 4px;
	}

	.home-link {
		flex-shrink: 0;
		font-weight: 600;
	}

	.section-links {
		display: flex;
		flex-wrap: wrap;
		column-gap: clamp(12px, 2vw, 24px);
		row-gap: 8px;
	}

	.portfolio-footer {
		width: min(100% - 48px, 1440px);
		margin-inline: auto;
		border-top: 1px solid #e6e5e0;
		padding-block: 18px 24px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px 24px;
		color: #686761;
		font-size: 0.875rem;
		line-height: 1.4;
	}

	.footer-identity {
		color: #171715;
		font-weight: 500;
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		column-gap: clamp(12px, 2vw, 24px);
		row-gap: 8px;
	}

	.footer-sep {
		width: 1px;
		height: 12px;
		background: #d8d7d1;
	}

	.footer-canvas {
		color: #686761;
	}

	.portfolio-footer a:hover {
		color: #171715;
	}

	@media (max-width: 700px) {
		.portfolio-header,
		.portfolio-footer {
			width: min(100% - 32px, 1440px);
		}

		.portfolio-header nav {
			justify-content: flex-start;
		}
	}
</style>
