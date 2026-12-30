<script lang="ts">import './ant.css'; import {page} from '$app/state'; let {children}=$props(); const pathname=$derived(page.url.pathname.replace(/\/$/,''));</script>
<svelte:head>{#if pathname!=='/ant/oneiric'}<link rel="canonical" href={'https://oseconds.github.io'+pathname}/>{/if}</svelte:head>
<main class="ant"><div class="sheet">{@render children()}</div></main>
