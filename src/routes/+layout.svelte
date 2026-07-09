<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Header from '$lib/components/Header.svelte';
	let { children } = $props();
</script>

<Header />

{@render children()}

<Footer />

<style lang="scss">
	@use '../scss/global' as *;
</style>
