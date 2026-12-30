<script lang="ts">
 import {processImage} from './process-media';
 let {id,alt,canvas=false,linked=false}:{id:string;alt:string;canvas?:boolean;linked?:boolean}=$props();
 const frame=$derived(processImage(id,canvas));
 const whole=$derived(processImage(id,false));
</script>
{#if frame}
 {#if linked && whole}<a href={whole.src} target="_blank" rel="noopener noreferrer" aria-label={'Open the unmasked source-derived observation: '+alt}><img src={frame.src} width={frame.width} height={frame.height} {alt} loading="lazy" decoding="async"/></a>
 {:else}<img src={frame.src} width={frame.width} height={frame.height} {alt} loading="lazy" decoding="async"/>{/if}
{:else}<span class="archive-reserved">Archive observation reserved</span>{/if}
<style>
 img{width:100%;height:auto;display:block}
 a{display:block}
 .archive-reserved{min-height:60px;aspect-ratio:4/3;display:grid;place-items:center;text-align:center;font-size:.74rem;color:#716d64;background:#efede6;padding:10px}
</style>
