<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';
	let { data } = $props();
</script>

{#each data.posts as post}
	<section class="post">
		<a href="/blog/{post.date}/{post.slug}" class="title">{post.title}</a>
		<p class="date">{formatDate(post.date)}</p>
		<p class="description">{post.description}</p>
	</section>
{/each}

<style lang=scss>

	.post .title {
		font-family: serif;
		color: hsl(273, 60%, 50%);
		text-decoration: none;
		display: block;
		margin-bottom: 0.5em;
	}

	.post .title:hover {
		text-decoration: underline;
	}


</style>
