<script lang="ts">
	import { formatDate } from '$lib/utils';
	import * as config from '$lib/config';
	import LanguageSwitcher from '$lib/components/LanguageSwitcher.svelte';

	interface LoaderData {
		content: unknown;
		meta: import('$lib/types').Post;
		translations: (import('$lib/types').Post & { href: string })[];
	}

	let { data }: { data: LoaderData } = $props();

	// Force remount by creating a unique key whenever lang changes
	let contentKey = $derived(data.meta.lang + '-' + data.meta.date);
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta property="og:type" content="article" />
	<meta property="og:title" content={data.meta.title} />
</svelte:head>

<article class="post-article">
	<header>
		<h1>{data.meta.title}</h1>
		<div class="meta-container">
			<div class="meta-dates">
				<div class="hover-trigger">
					<p>Published {formatDate(data.meta.date)}</p>
					{#if data.meta.last_updated}
						<p class="updated">Last updated {formatDate(data.meta.last_updated)}</p>
					{/if}
				</div>
			</div>

			<div class="meta-lang">
				{#if data.meta.lang}
					<p class="lang-indicator">[{data.meta.lang.toUpperCase()}]</p>
				{/if}
				{#if data.meta.post_id && data.translations.length > 1}
					<LanguageSwitcher
						postId={data.meta.post_id}
						currentLang={data.meta.lang ?? 'en'}
						translations={data.translations}
					/>
				{/if}
			</div>
		</div>
	</header>

	<section class="tags">
		{#each data.meta.categories as category}
			<span class="surface-4"><a href="/tag/{category}">&num;{category}</a></span>
		{/each}
	</section>

	<svelte:boundary onerror={(e) => console.error('Blog render error:', e)}>
		<section class="prose">
			{#key contentKey}
				<svelte:component this={data.content as any} />
			{/key}
		</section>

		{#snippet failed(error, reset)}
			<div class="render-error">
				<p>Error rendering blog post content.</p>
				<details>
					<summary>Error details (for debugging)</summary>
					<pre>{(error as Error).message}</pre>
				</details>
			</div>
		{/snippet}
	</svelte:boundary>
</article>

<style>
	article {
		width: min(55rem, 90%);
		margin-inline: auto;
	}

	.post-article header {
		position: relative;
		text-align: center;
	}

	.meta-container {
		display: flex;
		flex-direction: row;
		justify-content: space-around;
	}

	.meta-row {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		flex-wrap: wrap;
		margin-bottom: 0.25rem;
	}

	.lang-indicator {
		font-family: monospace;
		font-size: 0.8rem;
		color: var(--theme-clr-text-muted, #aaa);
		user-select: none;
	}

	.tags {
		display: flex;
		gap: 1em;
		flex-wrap: wrap;
		justify-content: center;
	}

	.tags a {
		font-family: serif;
		color: inherit;
		text-decoration: underline;
		text-underline-offset: calc(0.25rem / 1.5);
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
