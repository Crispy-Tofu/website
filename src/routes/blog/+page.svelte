<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';
	import Bloglink from '$lib/components/Bloglink.svelte';
	let { data } = $props();

</script>

	<h2>
		Blog
	</h2>
	<p class="subheader">Here you'll find a collection blogposts, where I discuss repairs, musical projects and other electronic curiosities.</p>	

	{#each data.posts as post}
		{#if post.published}
			<!-- <div class="post"> 
				<a class="post__link" href="/blog/{post.date}/{post.slug}">
					<div class="post__container">
						<h4>{post.title}</h4>
						<p class="post__date">{formatDate(post.date)}</p>
						<p class="post__description">{post.description}</p>
				</div>
				</a>
			</div> -->

		<Bloglink slug = {post.slug} date = {post.date} title = {post.title} description={post.description} ></Bloglink>
		{/if}
	{/each}



