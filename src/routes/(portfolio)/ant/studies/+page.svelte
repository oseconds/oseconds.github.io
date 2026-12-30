<script lang="ts">
 import {working,preserved,parallel,otherBranches,provenance,affinities} from '$lib/ant/studies-records';
 import {studyStill} from '$lib/ant/study-media';
 import ProcessStill from '$lib/ant/ProcessStill.svelte';
 const families=[{id:'working',title:'Working directions',intro:'Material and listening experiments in progress, 30 December.',back:'working',records:working},
 {id:'preserved',title:'Preserved independent studies',intro:'Independent experiments kept for their own questions and possible returns.',back:'preserved',records:preserved},
 {id:'parallel-2026',title:'Archived parallel research',intro:'Other worlds branching from the main and Aftersoil studies.',back:'hanji-fork',records:[...parallel,...otherBranches]}];
</script>
<svelte:head><title>Working and preserved studies · ANT — 0seconds</title><meta name="description" content="Working directions, preserved independent studies and parallel material research in ANT."/></svelte:head>
<a class="route-back" href="/ant#room-working">← ANT / Atlas</a>
<header class="detail-head"><p class="eyebrow">ANT / Parallel worlds</p><h1>Open and preserved</h1><p class="lead">Not every world belongs to the same line.</p><p class="body-text">A question can return in another material, or lead into an entirely different world.</p></header>
<nav class="inline-links" aria-label="Research families">{#each families as f}<a href={'#'+f.id}>{f.title} ↓</a>{/each}</nav>
{#each families as f}<section class="chapter" id={f.id}><div class="section-head"><h2>{f.title}</h2><p>{f.intro}</p></div><a class="meta" href={'/ant#room-'+f.back}>Back to the atlas ↗</a>
 {#each f.records as s}<article class="study-record" id={'study-'+s.id}><div class="section-head study-head"><div><p class="eyebrow">{s.date}</p><p class="meta">{s.status}</p><h3>{s.title}</h3>{#if f.id==='working'}<p class="meta"><a href={'/ant#room-studio-'+s.id}>Back to the atlas ↗</a></p>{/if}</div><p>{s.note}</p></div>
 {#if s.id==='aftersoil-forks'}<p class="meta"><a href="/ant/early#process-second-ear">Second Ear · separate November fork ↗</a></p>{/if}
 {#if s.images.length}<div class="study-images" class:single={s.images.length===1}>{#each s.images as im}<figure>
  {#if im.id.startsWith('study-')}{@const m=studyStill(im.id.slice(6))}{#if m}<a href={m.src} target="_blank" rel="noopener noreferrer" aria-label={'Open observation: '+im.caption}><img src={m.src} width={m.width} height={m.height} alt={im.caption} loading="lazy" decoding="async"/></a>{:else}<div class="placeholder">Study observation reserved</div>{/if}
  {:else}<ProcessStill id={im.id} alt={im.caption} linked/>{/if}
  <figcaption>{im.caption}</figcaption></figure>{/each}</div>{:else}<p class="meta">Recorded study, without an image here.</p>{/if}
 {#if affinities[s.id]}<div class="affinities"><p class="eyebrow">Related questions</p><p class="meta">Shared questions, except where a direct reference is noted.</p><div class="inline-links">{#each affinities[s.id] as rel}<a href={rel.href}>{rel.label} ↗</a>{/each}</div></div>{/if}
 <details class="source"><summary>Source notes</summary><p>{provenance[s.id]}</p><p>Recorded states and dated replays.</p></details>
 </article>{/each}
 </section>{/each}
<p class="note">These studies remain open to observation and new directions.</p>
<style>
  .source{margin-top:18px;font-size:.8rem;color:#625e55;overflow-wrap:anywhere}.source summary{font-size:.83rem;text-decoration:underline}.affinities{margin-top:18px;border-left:1px dashed #aaa69c;padding-left:14px}.affinities .inline-links{font-size:.83rem}
 .study-record{border-top:1px solid #dedbd3;padding:28px 0 58px;margin-top:29px;scroll-margin-top:30px}
 .study-head{margin-bottom:22px}.study-head h3{margin-top:12px}.study-images{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:20px;align-items:start}.study-images.single{grid-template-columns:minmax(0,770px)}
 .study-images img{display:block;width:100%;height:auto;max-height:410px;object-fit:contain;object-position:left top}.study-images figcaption{margin-top:8px;max-width:46ch}
 @media(max-width:740px){.study-images{grid-template-columns:1fr}.study-record{padding-bottom:37px}}
</style>
