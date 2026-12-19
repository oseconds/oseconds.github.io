<script lang="ts">
	let { id, title }: { id: string; title: string } = $props();
	let playing = $state(false);
</script>

<div class="facade">
	{#if playing}
		<iframe
			src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&iv_load_policy=3`}
			{title}
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
			referrerpolicy="strict-origin-when-cross-origin"
			allowfullscreen
		></iframe>
	{:else}
		<button type="button" onclick={() => (playing = true)} aria-label={`Play ${title}`}>
			<img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
			<span class="play" aria-hidden="true"></span>
		</button>
	{/if}
</div>

<style>
	.facade {
		aspect-ratio: 16 / 9;
		background: #111;
	}

	.facade iframe {
		width: 100%;
		height: 100%;
		display: block;
		border: 0;
	}

	.facade button {
		position: relative;
		width: 100%;
		height: 100%;
		padding: 0;
		border: 0;
		background: #111;
		cursor: pointer;
		display: block;
	}

	.facade img {
		width: 100%;
		height: 100%;
		display: block;
		object-fit: cover;
	}

	.play {
		position: absolute;
		inset: 0;
		margin: auto;
		width: 64px;
		height: 64px;
		border-radius: 50%;
		background: rgba(0, 0, 0, 0.65);
		transition: background 120ms ease;
	}

	.facade button:hover .play {
		background: rgba(0, 0, 0, 0.85);
	}

	.play::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 54%;
		transform: translate(-50%, -50%);
		border-style: solid;
		border-width: 10px 0 10px 17px;
		border-color: transparent transparent transparent white;
	}
</style>
