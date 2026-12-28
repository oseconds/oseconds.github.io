<script lang="ts">
	import YouTubeFacade from '$lib/YouTubeFacade.svelte';
</script>

<svelte:head>
	<title>Robot Painting System — 0seconds</title>
	<meta name="description" content="A 2022 robotic painting project translating hand-shaped movement into physical traces through a handmade robot, paint, and a rotating canvas." />
	<link rel="canonical" href="https://oseconds.github.io/work/robot-painting-system" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="0seconds" />
	<meta property="og:title" content="Robot Painting System — 0seconds" />
	<meta property="og:description" content="A 2022 robotic painting project translating hand-shaped movement into physical traces through a handmade robot, paint, and a rotating canvas." />
	<meta property="og:url" content="https://oseconds.github.io/work/robot-painting-system" />
	<meta property="og:image" content="https://oseconds.github.io/media/portfolio/robot-painting-system/image16.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main class="project robot-page">
	<article>
		<header class="intro">
			<div>
				<p class="eyebrow">2022 <span>·</span> Robotic Painting / Physical Computing</p>
				<h1>Robot Painting System</h1>
				<p class="dek">A hand sets the arm’s path. The robot repeats it in paint.</p>
			</div>
			<figure>
				<img src="/media/portfolio/robot-painting-system/image4.jpg" alt="A ball resting on the finished painting, with a trail of white paint running through blue, green and red" width="1416" height="1374" fetchpriority="high" />
				<figcaption>The painting made by the robot and its maker</figcaption>
			</figure>
		</header>

		<section class="movement" aria-labelledby="movement-title">
			<h2 id="movement-title">Who drew this line?</h2>
			<p class="origin">Inspired by Sisyphus, the project began with the idea of a robot lifting a ball uphill, over and over. It evolved into a painting system with a paint-covered ball and a rotating canvas.</p>
			<ol>
				<li>
					<h3><span>01</span> The hand</h3>
					<img src="/media/portfolio/robot-painting-system/image22.jpg" alt="A hand holding the wooden dummy arm beside the wired robotic arm" width="2048" height="1536" loading="lazy" />
					<p>A hand guides a wooden dummy arm. Potentiometers at its joints measure the changing angles.</p>
				</li>
				<li>
					<h3><span>02</span> The arm</h3>
					<YouTubeFacade id="s1nOQkkjCUI" title="Robot Painting System — operation documentation" aspectRatio="4 / 3" />
					<p>Servo motors on the Arduino-controlled arm repeat the recorded movement.</p>
					<a href="https://youtu.be/s1nOQkkjCUI" target="_blank" rel="noreferrer">Watch on YouTube · 24 seconds <span aria-hidden="true">↗</span></a>
				</li>
				<li>
					<h3><span>03</span> The trace</h3>
					<img src="/media/portfolio/robot-painting-system/image4.jpg" alt="Overlapping trails of paint around the ball in the opening painting" width="1416" height="1374" loading="lazy" />
					<p>As the canvas turns, the ball lays one trail of paint across another.</p>
				</li>
			</ol>
		</section>

		<section class="project-information" aria-labelledby="information-title">
			<h2 id="information-title">Project information</h2>
			<div class="project-facts">
				<p>2022<br />Robotic Painting / Physical Computing</p>
				<p>Arduino · Servo motors · Potentiometer dummy arm</p>
				<p class="project-note">Note: Portfolio working title</p>
			</div>
		</section>

		<nav class="project-nav" aria-label="Project navigation">
			<a href="/work"><span aria-hidden="true">←</span> All work</a>
			<a href="/work/void-a">Next: VOID-a <span aria-hidden="true">→</span></a>
		</nav>
	</article>
</main>

<style>
	.project { --ink: #171715; --muted: #686761; color: var(--ink); width: min(100% - 48px, 1080px); margin: 0 auto; padding: clamp(32px, 5vw, 64px) 0 112px; font: 16px/1.55 var(--font-sans); }
	figure { margin: 0; min-width: 0; }
	img { display: block; width: 100%; height: auto; }
	figcaption { margin-top: 10px; color: var(--muted); font-size: 12px; letter-spacing: .015em; }
	.intro { display: grid; grid-template-columns: 0.8fr 1.2fr; align-items: center; gap: clamp(32px, 5vw, 72px); }
	.eyebrow { margin: 0; color: var(--muted); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; }
	.eyebrow span { padding: 0 5px; }
	h1 { margin: 22px 0 24px; font-size: clamp(48px, 6.4vw, 84px); line-height: .98; font-weight: 500; letter-spacing: -.045em; text-wrap: balance; }
	.dek { max-width: 27ch; margin: 0; font-size: clamp(18px, 2vw, 23px); line-height: 1.4; letter-spacing: -.02em; text-wrap: pretty; }
	a { color: inherit; text-underline-offset: 4px; }
	a:focus-visible { outline: 2px solid var(--ink); outline-offset: 5px; }
	.movement { margin-top: clamp(80px, 10vw, 128px); padding-top: 36px; border-top: 1px solid #c9c8c1; }
	h2 { margin: 0; font-size: clamp(34px, 5vw, 64px); line-height: 1.08; font-weight: 400; letter-spacing: -.04em; }
	.movement p { margin: 16px 0 0; color: #4d4d47; text-wrap: pretty; }
	.origin { max-width: 58ch; }
	ol { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 2vw, 32px); padding: 0; margin: 52px 0 0; list-style: none; }
	h3 { display: flex; align-items: baseline; gap: 12px; margin: 0 0 12px; font-size: 22px; font-weight: 400; letter-spacing: -.025em; }
	h3 span { color: var(--muted); font-size: 12px; font-variant-numeric: tabular-nums; letter-spacing: .04em; }
	li a { display: inline-block; font-size: 14px; margin-top: 12px; }
	.project-information { margin-top: 84px; border-top: 1px solid #c9c8c1; padding-top: 28px; }
	.project-information h2 { margin: 0 0 20px; font-size: clamp(20px, 2vw, 26px); font-weight: 450; letter-spacing: -.035em; line-height: 1.15; }
	.project-facts { display: grid; grid-template-columns: minmax(200px, 260px) minmax(240px, 340px) minmax(0, 1fr); gap: 16px 48px; font-size: 13px; line-height: 1.6; }
	.project-facts p { margin: 0; }
	.project-note { color: var(--muted); }
	.project-nav { margin-top: clamp(56px, 6.5vw, 84px); padding-top: 24px; border-top: 1px solid #c9c8c1; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 12px 24px; font-size: 14px; }
	.project-nav a { text-decoration: none; }
	.project-nav a:hover { text-decoration: underline; }
	@media (max-width: 760px) {
		.project { width: min(100% - 32px, 680px); padding: 24px 0 76px; }
		.intro { grid-template-columns: 1fr; gap: 26px; }
		h1 { margin: 14px 0; font-size: clamp(40px, 11vw, 64px); }
		.dek { max-width: 38ch; }
		.movement { margin-top: 64px; padding-top: 28px; }
		ol { grid-template-columns: 1fr; gap: 40px; margin-top: 36px; }
		.project-information { margin-top: 56px; padding-top: 24px; }
		.project-facts { grid-template-columns: 1fr; gap: 14px; }
	}
</style>
