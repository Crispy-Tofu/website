<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';
	let { children } = $props();
	import '../scss/global.scss';

	import { url } from '$lib/config';
</script>

<Header />

{@render children()}

<Footer />
