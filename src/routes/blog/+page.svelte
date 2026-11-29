<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';
	import Bloglink from '$lib/components/Bloglink.svelte';
	let { data } = $props();
</script>

<h2>Blog</h2>
<div class="text-container">
<p>Here you'll find a collection blogposts, where I discuss repairs, musical projects and other electronic curiosities.</p>	
<p>Want to stay up-to-date on my blogposts and get notified when a new one is published. Consider using the <a href="/feed.xml" aria-label="RSS feed">RSS feed</a></p>
<p>Don't know what an RSS feed is? <a href="https://en.wikipedia.org/wiki/RSS" target='blank'>Learn more here</a></p>
</div>

<div class='posts'>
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

</div>


