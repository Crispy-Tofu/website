<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';
	import Bloglink from '$lib/components/Bloglink.svelte';
	let { data } = $props();
</script>

<h2>Tag: #{data.category}</h2>

{#each data.posts as post}
	<Bloglink
		title={post.title}
		date={post.date}
		description={post.description}
		href="/blog/{post.lang}/{post.date}/{post.slug}"
		translationLangs={post.translationLangs}
	></Bloglink>
{/each}
