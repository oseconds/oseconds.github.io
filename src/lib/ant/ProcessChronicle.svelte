<script lang="ts">
 import {earlyRecords,variations} from './process-records';
 import ProcessStill from './ProcessStill.svelte';
 let {id}:{id:string}=$props();
  const canonical:Record<string,string[]>={origins:['ant2023','precursors'],'fracture-sintering':['neon'],hydrogen:['hydrogen']};
 const moved:Record<string,{href:string;back:string}>={ant2023:{href:'/ant/origins#process-ant2023',back:'origin2023'},precursors:{href:'/ant/origins#process-precursors',back:'push'},neon:{href:'/ant/research/fracture-sintering#process-neon',back:'neon-history'},hydrogen:{href:'/ant/research/hydrogen#process-hydrogen',back:'dec-fork'}};
 const doors:Record<string,string>={contact:'early',birth:'birth',strata:'strata',reader:'reader',absence:'strata','plate-sound':'strata','other-bodies':'strata',november:'turn','second-ear':'material-law'};
 const archive=$derived(id==='early'||id in canonical);
 const records=$derived(id==='early'?earlyRecords.filter(n=>!(n.id in moved)):id in canonical?earlyRecords.filter(n=>canonical[id].includes(n.id)):(variations[id]??[]));
 const title=$derived(id==='early'?'Follow the formation':id==='origins'?'Two artistic roots':archive?'Observed materials':'What changed, what remained');
</script>
{#if records.length}
<section class="process-chapter" id={archive?'process':'observations'}>
 <div class="process-intro">
  <div><p class="eyebrow">{archive?'ANT / A history of conditions':'ANT / Further observations'}</p><h2>{title}</h2></div>
  <p>{archive?'Selected evidence: original recorded states and explicitly labeled later replays, not a list of every commit.':'Actual recorded alternatives help distinguish a change in the world, a matched intervention and a change in how it is observed.'}</p>
 </div>
  {#if archive}<nav class="process-nav" aria-label="Historical studies">{#each records as item}<a href={'#process-'+item.id}>{item.title}</a>{/each}</nav>{/if}
 {#if id==='early'}<div class="moved-records" aria-label="Separate historical branches">{#each earlyRecords.filter(n=>n.id in moved) as item}<p id={'process-'+item.id}><a href={moved[item.id].href}>{item.title} ↗</a> <span>Separate archive · {item.date}</span></p>{/each}</div>{/if}
 {#if id==='hydrogen'}<nav class="inline-links" aria-label="Three Hydrogen passes"><a href="#pass-1">Acoustic crust ↓</a><a href="#pass-2">Tectonic crust ↓</a><a href="#pass-3">Cleavage ↓</a></nav>{/if}
 {#snippet notes()}
  {#each records as record}
  <article id={'process-'+record.id} class="process-record">
   <div class="record-head"><div><p class="eyebrow">{record.date}</p><p class="status">{record.status}</p><h3>{record.title}</h3>{#if record.id in moved && id!=='early'}<p class="meta"><a href={'/ant#room-'+moved[record.id].back}>Return to this chamber ↗</a></p>{:else if id==='early' && record.id in doors}<p class="meta"><a href={'/ant#room-'+doors[record.id]}>Return to this chamber ↗</a></p>{/if}</div><p>{record.description}</p></div>
   {#if record.images.length}<div class="observation-strip" class:single={record.images.length===1} class:four={record.images.length>=4}>
    {#each record.images as im,i}<figure id={record.id==='hydrogen'?i===0?'pass-1':i===2?'pass-2':i===3?'pass-3':undefined:undefined}><div class="evidence-image"><ProcessStill id={im.id} alt={im.alt??im.caption} canvas={im.canvas??false} linked/></div><figcaption>{im.caption}</figcaption></figure>{/each}
   </div>{/if}
   <div class="finding"><p>{record.finding}</p><details><summary>Evidence and source record</summary><p><code>{record.source}</code></p><p class="meta">Open any provided still for its unmasked viewing copy; no film or executable is loaded by this archive section.</p></details></div>
  </article>
  {/each}
 {/snippet}
 {@render notes()}
</section>
{/if}
<style>
 .process-chapter{margin-top:clamp(75px,9vw,135px);scroll-margin-top:24px}
 .process-intro{display:grid;grid-template-columns:1.25fr 1fr;gap:18px 48px;align-items:end;margin-bottom:36px}
 .process-intro h2{margin-top:8px;font-size:clamp(2.1rem,4.2vw,4.6rem)}
 .process-intro>p{max-width:51ch;color:#625f57}
 .process-nav{display:flex;flex-wrap:wrap;gap:9px 16px;padding:13px 0 20px;border-bottom:1px solid #dedbd3;font-size:.83rem;color:#625e56}
 .moved-records{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px 20px;margin-top:20px}.moved-records p{scroll-margin-top:20px;font-size:.84rem}.moved-records span{display:block;color:#746f63;font-size:.74rem}.observation-strip figure{scroll-margin-top:24px}
 .process-record{border-top:1px solid #dedbd3;padding-top:30px;margin:42px 0 66px;scroll-margin-top:30px}
 .record-head{display:grid;grid-template-columns:1.25fr 1fr;gap:19px 40px;align-items:end;margin-bottom:24px}
 .record-head h3{font-size:clamp(1.6rem,3vw,2.7rem);line-height:1.1;margin-top:9px}
 .record-head>p{max-width:52ch;line-height:1.55;color:#4b4943}
 .status{color:#6f6a5f;font-size:.77rem;margin-top:5px;line-height:1.35!important}
 .observation-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:20px 18px;align-items:start}
 .observation-strip.four{grid-template-columns:repeat(4,minmax(0,1fr))}
 .observation-strip.single{grid-template-columns:minmax(0,760px)}
 .evidence-image{background:#fdfcf9;display:flex;align-items:flex-start}
 .evidence-image :global(img){max-height:375px;object-fit:contain;object-position:left top}
 .observation-strip figcaption{font-size:.81rem;color:#666259;margin-top:9px;max-width:43ch}
 .finding{display:grid;grid-template-columns:1.3fr 1fr;gap:22px 32px;margin-top:24px;align-items:start}
 .finding>p,.finding details{font-size:.88rem;line-height:1.5;color:#565249}
 .finding details{border:none;padding:0;margin:0}
 .finding summary{cursor:pointer;text-decoration:underline;text-underline-offset:3px;font-size:.83rem}
 .finding details p{overflow-wrap:anywhere;margin-top:10px}
 .finding code{font-size:.78rem}

 @media(max-width:760px){
  .process-intro,.record-head,.finding{grid-template-columns:1fr;gap:12px}
  .observation-strip,.observation-strip.four{grid-template-columns:repeat(2,minmax(0,1fr));gap:19px 12px}
  .observation-strip.single{grid-template-columns:1fr}
  .evidence-image :global(img){max-height:300px}
  .moved-records{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:10px 20px;margin-top:20px}.moved-records p{scroll-margin-top:20px;font-size:.84rem}.moved-records span{display:block;color:#746f63;font-size:.74rem}.observation-strip figure{scroll-margin-top:24px}
 .process-record{margin:34px 0 50px}
 }
 @media(max-width:390px){.observation-strip,.observation-strip.four{grid-template-columns:1fr}}
</style>
