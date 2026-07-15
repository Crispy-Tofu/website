<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';
	let { children } = $props();
	import '../scss/global.scss';

	import { url } from '$lib/config';
</script>

<svelte:head>
	<link
		rel="alternate"
		type="application/atom+xml"
		title="Sol Electronics Blog (Atom)"
		href={`${url}feed.xml`}
	/>
	<link
		rel="alternate"
		type="application/rss+xml"
		title="Sol Electronics Blog (RSS)"
		href={`${url}feed/rss.xml`}
	/>
</svelte:head>

<Header />

{@render children()}

<Footer />
