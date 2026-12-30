<script lang="ts">
 import DepthAtlas from '$lib/ant/DepthAtlas.svelte';
 import {worldPath} from '$lib/ant/media';
 const worlds=[['silk','Silk Forest'],['loam','Loam'],['section','Section'],['understory','Understory'],['aftersoil','Aftersoil'],['verso','Verso']];
</script>
<svelte:head><title>ANT — An atlas of worlds · 0seconds</title><meta name="description" content="An atlas of parallel simulation-driven audiovisual worlds, material histories and their creative returns."/><meta property="og:title" content="ANT — An atlas of worlds · 0seconds"/><meta property="og:description" content="Simulation-driven audiovisual worlds, material histories and their creative returns."/><meta property="og:type" content="website"/><meta property="og:url" content="https://oseconds.github.io/ant"/><meta property="og:image" content="https://oseconds.github.io/media/ant/hanji.webp"/></svelte:head>
<header class="atlas-mast">
 <div><p class="eyebrow">0seconds / 2023–</p><h1>ANT</h1><p class="atlas-subtitle">An atlas of worlds</p></div>
 <div class="atlas-intro"><p class="lead">Repeated ant routes become material, and material becomes sound again.</p><p>Simulation as a medium, not a model of nature. Bodies, matter, memory and vibration make conditions for what happens next.</p><nav class="atlas-jumps" aria-label="Atlas entrances"><a href="#room-early">Formation ↓</a><a href="#room-silk">Silk ↓</a><a href="#room-neon-history">Material research ↓</a><a href="/ant/studies">Working &amp; preserved ↗</a><a href="/ant/comparisons">Comparisons ↗</a></nav></div>
</header>
<DepthAtlas/>
<footer class="atlas-end">
 <div id="worlds"><h2>Live editions</h2><p>Six archived worlds run only when opened. Their sound is opt-in.</p><div class="edition-links">{#each worlds as pair}{@const url=worldPath(pair[0])}{#if url}<a href={url}>{pair[1]} ↗</a>{:else}<span>{pair[1]} · edition reserved</span>{/if}{/each}</div></div>
 <div id="comparisons"><h2>Observations &amp; records</h2><p><a href="/ant/comparisons">Studies in comparison ↗</a><br/><a href="/ant/lineage">Source chronology, forks and technical evidence ↗</a><br/><a href="/ant/studies">Working and preserved studies ↗</a></p></div>
</footer>
<style>
 .atlas-mast{max-width:1328px;margin:-28px auto 18px;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:end}
 .atlas-mast .eyebrow{margin-bottom:7px}.atlas-mast h1{font-size:clamp(4.15rem,7.5vw,7.4rem);letter-spacing:-.065em}
 .atlas-subtitle{font-size:clamp(1.3rem,2.4vw,2.3rem);letter-spacing:-.045em;line-height:1.13!important}
 .atlas-intro>p:not(.lead){font-size:.98rem;color:#59564f;max-width:46ch;margin-top:12px}.atlas-jumps{display:flex;flex-wrap:wrap;gap:10px 20px;font-size:.86rem;margin-top:15px}
 .atlas-end{max-width:1080px;margin:83px auto 0;padding-top:30px;border-top:1px solid #dedcd5;display:grid;grid-template-columns:1.2fr 1fr;gap:28px 70px}.atlas-end h2{font-size:1.5rem;margin-bottom:12px}.atlas-end p,.edition-links{font-size:.88rem;color:#59564f}.edition-links{display:flex;flex-wrap:wrap;gap:10px 15px;margin-top:12px}
 @media(max-width:940px){.atlas-mast{max-width:670px;grid-template-columns:1fr;gap:15px;margin:0 auto 19px}.atlas-end{max-width:670px;margin-top:50px;grid-template-columns:1fr}}
</style>
