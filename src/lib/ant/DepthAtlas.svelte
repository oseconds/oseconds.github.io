<script lang="ts">
 import {chambers,groups,width,height,contour,necks,references,captionRegions,primaryRooms,fieldLabels} from './depth-atlas';
 import {processImage} from './process-media';
 import {studyStill} from './study-media';
 import type {AtlasRoom} from './depth-atlas';
 import {relationScene,roomRelated,questions,kinds,peer,questionTitle} from './atlas-relations';
 import {activePath} from './atlas-relation-paths';
 let hovered=$state(''),focused=$state(''),selectedQuestion=$state(''),announcement=$state('');
 const scene=$derived(relationScene(hovered||focused,selectedQuestion));
 const activePaths=$derived(scene.paths.map(activePath));
 const name=(id:string)=>chambers.find(r=>r.id===id)?.title??id;
 const dim=(id:string)=>scene.ids.size>0&&!scene.ids.has(id);
 const connected=(id:string)=>scene.ids.has(id)&&scene.room!==id;
 function focusRoom(id:string){
  focused=id;hovered='';
  const links=roomRelated(id);
  announcement='Relations for '+name(id)+': '+links.map(e=>name(peer(e,id))+' ('+kinds[e.kind]+(e.sharedQuestion?', '+questionTitle(e.sharedQuestion):'')+')').join('; ')+'.';
 }
 function chooseQuestion(id:string){
  selectedQuestion=selectedQuestion===id?'':id;hovered='';focused='';
  const s=relationScene('',selectedQuestion);
  announcement=selectedQuestion?questionTitle(id)+' Related observations: '+[...s.ids].map(name).join(', ')+'. Thematic comparison, not Git ancestry.':'Question cleared. Full atlas.';
 }
 const image=(r:AtlasRoom)=>r.frame.id.startsWith('study-')?studyStill(r.frame.id.slice(6)):processImage(r.frame.id,r.frame.canvas);
 const place=(r:AtlasRoom)=>{
  const c=captionRegions[r.id];
  return '--x:'+r.x/width*100+'%;--y:'+r.y/height*100+'%;--w:'+r.w/width*100+'%;--h:'+r.h/height*100+'%;--label-x:'+(c.x-r.x)/r.w*100+'%;--label-y:'+(c.y-r.y)/r.h*100+'%;--label-w:'+c.w/r.w*100+'%';
 };
</script>
<div class="depth-atlas" id="lineage">
 <div class="atlas-key" aria-label="Map relations"><span><i class="solid"></i> Verified selected source ancestry</span><span><i class="documented"></i> Documented creative return</span><span><i class="theme"></i> Curatorial / shared question</span><span><i class="observation"></i> Recorded observation</span></div>
 <p class="key-note">The geography shows relationships, not a ranking or exact timescale. Hover or focus a chamber for its connections; open it for the full source and observations.</p>
 <div class="relation-controls" aria-label="Highlight shared questions"><span>Shared questions</span>{#each questions as q}<button type="button" aria-pressed={selectedQuestion===q.id} title={q.title} aria-label={q.title} onclick={()=>chooseQuestion(q.id)}>{q.short}</button>{/each}</div>
 <span class="sr-only" aria-live="polite">{announcement}</span>
 <div class="atlas-field" id="works" style={'--map-ratio:'+width+'/'+height}>
  <svg class="geology" viewBox={'0 0 '+width+' '+height} aria-hidden="true">
   <defs>{#each chambers as room}<clipPath id={'depth-clip-'+room.id}><path d={contour(room)}/></clipPath>{/each}
    <mask id="relation-caption-pockets" maskUnits="userSpaceOnUse" x="0" y="0" {width} {height}>
     <rect x="0" y="0" {width} {height} fill="white"/>
     {#each chambers as room}{@const c=captionRegions[room.id]}<path d={contour(room)} fill="black"/><rect x={c.x-9} y={c.y-9} width={c.w+18} height={Math.max(80,room.y-c.y+13)} fill="black"/>{/each}
     {#each fieldLabels as l}<rect x={l.x-9} y={l.y-23} width={l.text.length*9+18} height="34" fill="black"/>{/each}
    </mask>
   </defs>
   <g class="branches">
    {#each necks as t}<path d={t.d} class:active-outer={activePaths.some(e=>e.kind==='archive'&&e.geometry==='existing-neck'&&e.d===t.d)} fill="none" stroke="#bcb9b1" stroke-width={t.w+2.5} stroke-linecap="round" stroke-linejoin="round"/>{/each}
    {#each chambers as room}<path data-contour={room.id} d={contour(room)} fill="#f2f0eb" stroke="#bcb9b1" stroke-width="2.5" stroke-linejoin="round"/>{/each}
    {#each necks as t}<path d={t.d} fill="none" stroke="#fff" stroke-width={t.w-1} stroke-linecap="round" stroke-linejoin="round"/>{/each}
   </g>
   {#each references as t}<path d={t.d} class={'relation '+t.kind} fill="none"/>{/each}
   <g class="active-relations" mask="url(#relation-caption-pockets)">
    {#each activePaths as e}<path class={'active-edge '+e.kind} data-from={e.from} data-to={e.to} data-geometry={e.geometry} data-question={e.sharedQuestion??undefined} d={e.d} fill="none"><title>{e.label}</title></path>{/each}
   </g>
   {#each chambers as room}
    {@const m=image(room)}
    {#if m}<image data-aperture={room.id} class:muted-aperture={dim(room.id)} href={m.src} x={room.x-3} y={room.y-3} width={room.w+6} height={room.h+6} preserveAspectRatio={room.focus??'xMidYMid slice'} clip-path={'url(#depth-clip-'+room.id+')'}/>
    {:else}<g clip-path={'url(#depth-clip-'+room.id+')'}><text class="missing" x={room.x+room.w/2} y={room.y+room.h/2} text-anchor="middle">{room.id==='oneiric'?'Observation reserved':'Archive observation reserved'}</text></g>{/if}
    <path class:highlight={scene.room===room.id} class:related={connected(room.id)} data-room-outline={room.id} class="room-highlight" d={contour(room)} fill="none"/>
   {/each}
   {#each fieldLabels as l}<text class="field-label" x={l.x} y={l.y}>{l.text}</text>{/each}
  </svg>
  {#each groups as family}
   <div class={'family family-'+family.id} id={'family-'+family.id}>
    <div class="family-heading"><h2>{family.title}</h2><p>{family.note}</p></div>
    {#each chambers.filter(r=>r.family===family.id) as room}
     {@const m=image(room)}
     {#if room.id==='studio-ecdysis'}<div class="working-heading"><h3>Working directions</h3><p>Dated snapshot · 30 December</p></div>{/if}
     {@const linked=roomRelated(room.id)}
     <div class="room-entry">
     <a class="depth-room" class:primary={primaryRooms.includes(room.id)} class:dimmed={dim(room.id)} class:connected={connected(room.id)} class:selected-room={scene.room===room.id} id={'room-'+room.id} href={room.href} style={place(room)} onpointerenter={(e)=>{if(e.pointerType!=='touch')hovered=room.id}} onpointerleave={()=>{if(hovered===room.id)hovered=''}} onfocus={()=>focusRoom(room.id)} onblur={()=>{if(focused===room.id)focused=''}} data-room={room.id}>
      {#if room.id==='strata'}<span class="legacy-anchor" id="room-reader"></span><span class="legacy-anchor" id="room-turn"></span><span class="legacy-anchor" id="room-main"></span>{:else if room.id==='dec-fork'}<span class="legacy-anchor" id="room-material-law"></span>{:else if room.id==='studio-ecdysis'}<span class="legacy-anchor" id="studio"></span><span class="legacy-anchor" id="room-working"></span>{/if}
      <div class="room-label"><span class="room-date">{room.date}</span><h3>{room.title}<span class="arrow" aria-hidden="true"> ↗</span></h3><p>{room.note}</p></div>
      <svg class="mobile-aperture" viewBox={'-3 -3 '+(room.w+6)+' '+(room.h+6)} aria-hidden="true">
       <defs><clipPath id={'mobile-depth-'+room.id}><path d={contour(room,true)}/></clipPath></defs>
       <path data-mobile-contour={room.id} d={contour(room,true)} fill="#f2f0eb" stroke="#bcb9b1" stroke-width="1.6"/>
       {#if m}<image href={m.src} x="-3" y="-3" width={room.w+6} height={room.h+6} preserveAspectRatio={room.focus??'xMidYMid slice'} clip-path={'url(#mobile-depth-'+room.id+')'}/>{:else}<text class="missing" x={room.w/2} y={room.h/2} text-anchor="middle">{room.id==='oneiric'?'Observation reserved':'Archive observation reserved'}</text>{/if}
      <path d={contour(room,true)} class="mobile-focus" class:related={connected(room.id)} class:highlight={scene.room===room.id} fill="none"/></svg>
      <span class="sr-only">{m?'Open the full work and source observations.':'Observation reserved. Open the study record.'}</span>
     </a>
     <div class="mobile-relations" aria-label={'Related worlds for '+room.title}><span>Related:</span>{#each linked as edge}<a href={'#room-'+peer(edge,room.id)} title={edge.label} aria-label={name(peer(edge,room.id))+' · '+kinds[edge.kind]+(edge.sharedQuestion?' · '+questionTitle(edge.sharedQuestion):'')}><i class={edge.kind}></i>{name(peer(edge,room.id))}</a>{/each}</div>
     </div>
    {/each}
   </div>
  {/each}

 </div>
</div>
<style>
 .depth-atlas{max-width:1328px;margin:45px auto 0;container-type:inline-size}
 .atlas-key{display:flex;flex-wrap:wrap;gap:13px 28px;font-size:.83rem;color:#59554d}
 .atlas-key span{display:flex;align-items:center;gap:8px}.atlas-key i{display:inline-block;width:30px;border-top:1px solid #8e897e}.atlas-key i.solid{border-block:1px solid #aaa59b;height:7px;background:white}.atlas-key i.documented{border-top:1px dashed #916985}.atlas-key i.theme{border-top:1px dashed #527e70}.atlas-key i.observation{border-top-style:dotted}
 .key-note{max-width:85ch;font-size:.85rem;color:#666259;margin-top:13px!important}
 .relation-controls{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 18px;color:#605c54;font-size:.8rem;margin-top:12px}
 .relation-controls>span{color:#716b60}.relation-controls button{font:inherit;color:#46443d;cursor:pointer;background:none;border:0;border-bottom:1px dotted #a9a398;border-radius:0;padding:0 1px 2px}
 .relation-controls button[aria-pressed=true]{border-bottom:2px solid #527e70;padding-bottom:1px;color:#365f53}
 .active-outer{stroke:#756c61}.active-edge{stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
 .active-edge.archive{stroke:#615950;stroke-width:2.7}.active-edge.documented{stroke:#926987;stroke-width:2.7;stroke-dasharray:9 5}.active-edge.theme{stroke:#497b70;stroke-width:2.2;stroke-dasharray:4 6}.active-edge.observation{stroke:#85725f;stroke-width:2.4;stroke-dasharray:1 5}
 .muted-aperture{opacity:.67}.depth-room.dimmed .room-label{opacity:.77}
 .atlas-field{position:relative;width:100%;aspect-ratio:var(--map-ratio);margin-top:30px;isolation:isolate}
 .geology{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
 .field-label{font-size:13px;letter-spacing:1.7px;fill:#858178}
 .relation{stroke:#a5a095;stroke-width:1.7;stroke-linecap:round}.relation.concept{stroke-dasharray:11 7}.relation.observation{stroke-dasharray:1 6}
 .missing{font-size:13px;fill:#6e6a60}
 .room-highlight,.mobile-focus{stroke:transparent;stroke-width:3.5;stroke-linejoin:round}.room-highlight.related,.mobile-focus.related{stroke:#6a8277;stroke-width:2.3}.room-highlight.highlight,.mobile-focus.highlight{stroke:#655d51;stroke-width:4}
 .family,.room-entry{display:contents}.family-heading,.working-heading,.mobile-aperture,.mobile-relations{display:none}
 .depth-room{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:var(--h);text-decoration:none;display:block;scroll-margin-top:122px;z-index:1;outline-offset:3px}
 .room-label{padding:0;position:absolute;top:var(--label-y);left:var(--label-x);width:var(--label-w);z-index:2}
 .room-date{display:block;font-size:.73rem;font-size:clamp(.65rem,.87cqw,.75rem);line-height:1.3;color:#716d64;letter-spacing:.01em}
 .room-label h3{font-size:1.25rem;font-size:clamp(1.04rem,1.65cqw,1.43rem);letter-spacing:-.04em;line-height:1.13;margin-top:3px;font-weight:500}
 .room-label p{font-size:.8rem;font-size:clamp(.72rem,.97cqw,.85rem);color:#605c54;line-height:1.25;margin-top:3px}
 .depth-room.primary .room-label h3{font-size:1.65rem;font-size:clamp(1.33rem,2.02cqw,1.7rem);letter-spacing:-.045em}.arrow{font-size:.65em;opacity:.5}.depth-room:hover .room-label h3,.depth-room:focus-visible .room-label h3{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
 .depth-room:focus-visible{outline:none}.depth-room:focus-visible .room-label h3{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}@media(forced-colors:active){.depth-room:focus-visible{outline:2px solid Highlight;outline-offset:4px}.room-highlight.highlight,.mobile-focus.highlight{stroke:Highlight}}
 .legacy-anchor{position:absolute;left:0;top:0;pointer-events:none}
 @media(min-width:1101px){.depth-room[data-room='birth'] .room-date{font-size:.66rem}.depth-room[data-room='birth'] h3{font-size:1.04rem}.depth-room[data-room='birth'] p{font-size:.72rem}}
 @media(max-width:1100px){
  .depth-atlas{max-width:670px;margin-top:30px}.atlas-field{aspect-ratio:auto;margin-top:35px;padding-left:0}
  .geology{display:none}.family{display:flex;flex-direction:column;gap:22px;position:relative;margin:0 0 42px;padding:0 0 10px 18px;border-left:1px solid #ccc8bd}
  .family-studio,.family-material{border-left-style:dashed}
  .working-heading{display:block;margin-top:20px;border-top:1px solid #e4e1d9;padding-top:16px}.working-heading h3{font-size:1.35rem}.working-heading p{font-size:.81rem;color:#666259;margin-top:5px}.family-heading{display:block;border-bottom:1px solid #e4e1d9;padding-bottom:15px}.family-heading h2{font-size:1.9rem;line-height:1.05}.family-heading p{font-size:.84rem;color:#666259;margin-top:5px}
  .depth-room{position:relative;left:auto;top:auto;width:auto;height:auto;padding-left:0;scroll-margin-top:22px}.depth-room::before{content:'';position:absolute;left:-18px;top:26px;width:14px;border-top:1px solid #bdb9ae}.family-studio .depth-room::before,.family-material .depth-room::before{border-top-style:dashed}
  .room-label{position:relative;top:auto;left:auto;width:auto;padding:0 0 7px}.room-date{font-size:.73rem}.room-label h3{font-size:1.47rem}.depth-room.primary .room-label h3{font-size:1.62rem}.room-label p{font-size:.83rem;line-height:1.4}
  .mobile-aperture{display:block;width:100%;height:auto;max-height:330px}.legacy-anchor{position:static;display:block;height:0}.key-note{font-size:.8rem}
  .family-origins,.family-material{margin-right:22px}.room-entry{display:block}.family-silk-family .room-entry:nth-child(2n+1){margin-left:12px}
 .depth-room.dimmed .mobile-aperture image{opacity:.67}
 .mobile-relations{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 9px;font-size:.7rem;color:#67635a;margin:8px 0 0}
 .mobile-relations span{color:#777164}.mobile-relations a{text-decoration:none}.mobile-relations a:hover{text-decoration:underline}
 .mobile-relations i{display:inline-block;vertical-align:middle;width:11px;margin-right:3px;border-top:1px solid #726b5f}.mobile-relations i.documented{border-top:1px dashed #916985}.mobile-relations i.theme{border-top:1px dashed #527e70}.mobile-relations i.observation{border-top:1px dotted #85725f}
 }
 @media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
</style>
