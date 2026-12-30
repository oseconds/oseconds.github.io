<script lang="ts">
 import {working,preserved,parallel,otherBranches,provenance,affinities} from '$lib/ant/studies-records';
 import {studyStill} from '$lib/ant/study-media';
 import ProcessStill from '$lib/ant/ProcessStill.svelte';
 const families=[{id:'working',title:'Working directions',intro:'A dated snapshot of active independent investigations. Their current status is not a promise of release.',back:'working',records:working},
 {id:'preserved',title:'Preserved independent studies',intro:'Experiments worth keeping even when set aside. They may return, or remain independent. Preserved does not mean failed or superseded.',back:'preserved',records:preserved},
 {id:'parallel-2026',title:'Archived parallel research',intro:'Verified shared source ancestry is distinct from creative affinity.',back:'hanji-fork',records:[...parallel,...otherBranches]}];
</script>
<svelte:head><title>Working and preserved studies · ANT — 0seconds</title><meta name="description" content="Working directions, preserved independent studies and parallel material research in ANT."/></svelte:head>
<a class="route-back" href="/ant#room-working">← ANT / Atlas</a>
<header class="detail-head"><p class="eyebrow">ANT / Parallel worlds</p><h1>Open and preserved</h1><p class="lead">Not every world belongs to the same line.</p><p class="body-text">Conceptual returns, independent prototypes and the currently working directions remain distinguishable from the source ancestry of the selected films.</p></header>
<nav class="inline-links" aria-label="Research families">{#each families as f}<a href={'#'+f.id}>{f.title} ↓</a>{/each}</nav>
{#each families as f}<section class="chapter" id={f.id}><div class="section-head"><h2>{f.title}</h2><p>{f.intro}</p></div><a class="meta" href={'/ant#room-'+f.back}>Return to this chamber ↗</a>
 {#each f.records as s}<article class="study-record" id={'study-'+s.id}><div class="section-head study-head"><div><p class="eyebrow">{s.date}</p><p class="meta">{s.status}</p><h3>{s.title}</h3>{#if f.id==='working'}<p class="meta"><a href={'/ant#room-studio-'+s.id}>Return to this chamber ↗</a></p>{/if}</div><p>{s.note}</p></div>
 {#if s.id==='aftersoil-forks'}<p class="meta"><a href="/ant/early#process-second-ear">Second Ear · separate November fork ↗</a></p>{/if}
 {#if s.images.length}<div class="study-images" class:single={s.images.length===1}>{#each s.images as im}<figure>
  {#if im.id.startsWith('study-')}{@const m=studyStill(im.id.slice(6))}{#if m}<a href={m.src} target="_blank" rel="noopener noreferrer" aria-label={'Open observation: '+im.caption}><img src={m.src} width={m.width} height={m.height} alt={im.caption} loading="lazy" decoding="async"/></a>{:else}<div class="placeholder">Study observation reserved</div>{/if}
  {:else}<ProcessStill id={im.id} alt={im.caption} linked/>{/if}
  <figcaption>{im.caption}</figcaption></figure>{/each}</div>{:else}<p class="meta">Source record preserved; no corresponding image displayed.</p>{/if}
 {#if affinities[s.id]}<div class="affinities"><p class="eyebrow">Conceptual return / thematic rediscovery</p><p class="meta">Except where explicitly documented, these are curatorial comparisons, not evidence of direct influence or Git inheritance.</p><div class="inline-links">{#each affinities[s.id] as rel}<a href={rel.href}>{rel.label} ↗</a>{/each}</div></div>{/if}
 <details class="source"><summary>Source and status</summary><p>{provenance[s.id]}</p><p>Selected viewing observations; source records preserve the distinction between actual recorded states and subsequent replays.</p></details>
 </article>{/each}
 </section>{/each}
<p class="note">The studies remain open or preserved research rather than a declaration of finished artworks. Images are selected observations from the recorded experiments.</p>
<style>
  .source{margin-top:18px;font-size:.8rem;color:#625e55;overflow-wrap:anywhere}.source summary{font-size:.83rem;text-decoration:underline}.affinities{margin-top:18px;border-left:1px dashed #aaa69c;padding-left:14px}.affinities .inline-links{font-size:.83rem}
 .study-record{border-top:1px solid #dedbd3;padding:28px 0 58px;margin-top:29px;scroll-margin-top:30px}
 .study-head{margin-bottom:22px}.study-head h3{margin-top:12px}.study-images{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:20px;align-items:start}.study-images.single{grid-template-columns:minmax(0,770px)}
 .study-images img{display:block;width:100%;height:auto;max-height:410px;object-fit:contain;object-position:left top}.study-images figcaption{margin-top:8px;max-width:46ch}
 @media(max-width:740px){.study-images{grid-template-columns:1fr}.study-record{padding-bottom:37px}}
</style>
