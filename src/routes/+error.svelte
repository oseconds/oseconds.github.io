<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} — 0seconds</title>
</svelte:head>

<div class="error-shell">
	<main class="error-page">
		<p class="status">{page.status}</p>
		<h1>{page.error?.message || 'Page not found'}</h1>
		<a class="home-link" href="/">Return home <span aria-hidden="true">↗</span></a>
	</main>
</div>

<style>
	.error-shell {
		min-height: 100dvh;
		background: #fff;
		color: #171715;
	}

	.error-page {
		box-sizing: border-box;
		width: min(100% - 48px, 1120px);
		margin-inline: auto;
		padding: clamp(64px, 12vw, 144px) 0;
		font: 16px/1.5 system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
	}

	.status {
		margin: 0 0 16px;
		color: #686761;
		font-size: 13px;
		letter-spacing: 0.06em;
		font-variant-numeric: tabular-nums;
	}

	h1 {
		margin: 0;
		font-size: clamp(40px, 8vw, 96px);
		font-weight: 400;
		letter-spacing: -0.06em;
		line-height: 0.96;
	}

	.home-link {
		display: inline-block;
		margin-top: 32px;
		color: inherit;
		font-size: 14px;
		text-decoration-line: underline;
		text-decoration-thickness: 1px;
		text-decoration-color: rgb(23 23 21 / 30%);
		text-underline-offset: 4px;
		transition: text-decoration-color 140ms ease;
	}

	.home-link:hover,
	.home-link:focus-visible {
		text-decoration-color: currentColor;
	}

	.home-link:focus-visible {
		outline: 2px solid currentColor;
		outline-offset: 4px;
	}

	@media (max-width: 700px) {
		.error-page {
			width: min(100% - 32px, 1120px);
		}
	}
</style>
