<script lang="ts">
	// Error from load function (page.error) or rendering error (passed as prop)
	export let error: { message?: string } | null = null;

	const errorMessage = typeof error === 'string' ? error : error?.message || 'Unknown error';
</script>

<article class="error-page">
	<h1>Error loading blog post</h1>
	<p>This page could not be rendered. Please try again later.</p>
	<details>
		<summary>Error details (for debugging)</summary>
		<pre>{JSON.stringify(error, null, 2)}</pre>
	</details>
</article>

<style>
	.error-page {
		max-width: 60ch;
		margin: 2rem auto;
		padding: 1rem;
		color: var(--theme-clr-text);
	}

	h1 {
		color: var(--color-error, #c0392b);
	}

	details {
		margin-top: 1rem;
		font-family: monospace;
		white-space: pre-wrap;
		background: var(--theme-clr-background, #f5f5f5);
		color: var(--theme-clr-text);
		padding: 0.5rem;
	}

	pre {
		color: inherit;
	}
</style>
