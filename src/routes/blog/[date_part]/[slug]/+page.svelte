<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
</svelte:head>

<article>
	<header>
		<h1>{data.meta.title}</h1>
		<p>Published {formatDate(data.meta.date)}</p>
		{#if data.meta.last_updated}
			<p>Last updated {formatDate(data.meta.last_updated)}</p>
		{/if}
	</header>
	<section class="tags">
		{#each data.meta.categories as category}
			<span class="surface-4"><a href="/tag/{category}">&num;{category}</a></span>
		{/each}
	</section>

	<svelte:boundary onerror={(e) => console.error('Blog render error:', e)}>
		<section class="prose">
				<data.content />
		</section>

		{#snippet failed(error, reset)}
			<div class="render-error">
				<p>Error rendering blog post content.</p>
				<details>
					<summary>Error details (for debugging)</summary>
					<pre>{error.message}</pre>
				</details>
			</div>
		{/snippet}
	</svelte:boundary>
</article>

<style>
	article {
		width: min(60rem, 90%);
		margin-inline: auto;
	}

	.tags {
		display: flex;
		gap: 1em;
		flex-wrap: wrap;
	}

	.tags a {
		font-family: serif;
		color: inherit;
		text-decoration: underline;
		text-underline-offset: calc($size-1 / 1.5);
	}

	.render-error {
		padding: 1rem;
		background: var(--theme-clr-error-bg, hsl(273, 15%, 18%));
		color: var(--theme-clr-text);
		border-left: 4px solid var(--color-error, #c0392b);
		margin: 1rem 0;
	}

	details {
		margin-top: 0.5rem;
		font-family: monospace;
		white-space: pre-wrap;
		color: inherit;
	}

	pre {
		color: inherit;
	}
</style>
