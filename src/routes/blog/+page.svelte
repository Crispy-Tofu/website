<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';
	import Bloglink from '$lib/components/Bloglink.svelte';
	let { data } = $props();
</script>

{#each data.posts as post}
	{#if post.published}
	<Bloglink slug = {post.slug} date = {post.date} title = {post.title} description={post.description} ></Bloglink>
	{/if}
{/each}

