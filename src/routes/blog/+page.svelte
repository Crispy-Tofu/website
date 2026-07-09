<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';
	import Bloglink from '$lib/components/Bloglink.svelte';
	let { data } = $props();
</script>

<h2>Blog</h2>

<p class="text-container">Here you'll find a collection blogposts, where I discuss repairs, musical projects and other electronic curiosities.</p>	

{#each data.posts as post}
	{#if post.published}
		<Bloglink
			title={post.title}
			date={post.date}
			description={post.description}
			href={post.href}
			translationLangs={post.translationLangs}
		></Bloglink>
	{/if}
{/each}
