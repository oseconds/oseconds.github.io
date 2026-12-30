<script lang="ts">
 import ProcessChronicle from './ProcessChronicle.svelte';
 let {id,title,subtitle,note,back}:{id:string;title:string;subtitle:string;note:string;back:string}=$props();
</script>
<svelte:head><title>{title} · ANT — 0seconds</title><meta name="description" content={note}/></svelte:head>
<a class="route-back" href={'/ant#room-'+back}>← ANT / Atlas</a>
<header class="detail-head"><p class="eyebrow">ANT / Separate material histories</p><h1>{title}</h1><p class="lead">{subtitle}</p><p class="body-text note">{note}</p></header>
<ProcessChronicle {id}/>
<div class="inline-links"><a href="/ant#room-early">Main / formation ↗</a><a href="/ant/lineage">Source chronology ↗</a><a href="/ant#studio">Independent studies ↗</a></div>
