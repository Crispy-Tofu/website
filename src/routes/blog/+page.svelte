<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';
	import Bloglink from '$lib/components/Bloglink.svelte';
	let { data } = $props();
</script>

<<<<<<< HEAD
	<h2>
		Blog
	</h2>
	<p class="text-container">Here you'll find a collection blogposts, where I discuss repairs, musical projects and other electronic curiosities.</p>	

	{#each data.posts as post}
		{#if post.published}
		<Bloglink slug = {post.slug} date = {post.date} title = {post.title} description={post.description} ></Bloglink>
		{/if}
	{/each}


=======
<h2>Blog</h2>
<p class="subheader">
	Here you'll find a collection blogposts, where I discuss repairs, musical projects and other
	electronic curiosities.
</p>
>>>>>>> f21ac38 (blog: multi-ligual first effort)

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
