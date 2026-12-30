<script lang="ts">
 import {medium} from './media';import type {Work} from './works';import Frame from './Frame.svelte';import {tick} from 'svelte';
 let {w}:{w:Work}=$props();let opened=$state(false),player:HTMLVideoElement|undefined=$state(),error=$state('');const m=$derived(medium(w.id));
 async function watch(){opened=true;await tick();try{await player?.play()}catch{error='Use the player controls to start the film.'}}
</script>
<figure class="watch">
{#if opened && m?.video}
<video bind:this={player} src={m.video} controls playsinline preload="none" aria-label={w.title} onerror={()=>error='The viewing copy could not be loaded.'}><track kind="captions" src="/ant-no-dialogue.vtt" srclang="en" label="No spoken dialogue"/></video>
{:else if m?.video}
<button type="button" class="play-poster" aria-label={'Play film: '+w.title} onclick={watch}><Frame id={w.id} eager/><span class="play-label"><span aria-hidden="true">▷</span> Play film</span></button>
{:else}<Frame id={w.id} eager/>{/if}
{#if error}<p role="status">{error}</p>{/if}
<figcaption><span>{w.format}</span>{#if !m && w.id!=='understory'}<span>Observation reserved.</span>{/if}</figcaption>
</figure>