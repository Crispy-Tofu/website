<script lang="ts">
	import type { DownloadItem, StandaloneDownloadMeta } from '$lib/types';

	interface GroupedDownload {
		label: string;
		downloads: DownloadItem[];
	}

	let { data }: { data: { downloads: GroupedDownload[] } } = $props();

	function langLabel(lang: string): string {
		switch (lang) {
			case 'en':
				return 'English';
			case 'nl':
				return 'Nederlands';
			default:
				return lang.toUpperCase();
		}
	}

	function isPostDownload(item: DownloadItem): boolean {
		return 'postSlug' in item;
	}

	// Load standalone download components via synchronous glob imports (no serialization needed)
	const standalonePaths = import.meta.glob('/src/downloads/**/*.md', { eager: true });
	const contentMap = new Map<string, unknown>();

	for (const path in standalonePaths) {
		const file = standalonePaths[path];
		if (file && typeof file === 'object' && 'metadata' in file && 'default' in file) {
			const metadata = file.metadata as StandaloneDownloadMeta;
			if (metadata.path) {
				contentMap.set(metadata.path, file.default);
			}
		}
	}

	function getStandaloneContent(path: string): unknown | undefined {
		return contentMap.get(path);
	}
</script>

<main>
	{#each data.downloads as group}
		<section class="download-group">
			<h2>{group.label}</h2>
			<ul>
				{#each group.downloads as download}
					<li class="download-item">
						{#if isPostDownload(download)}
							{@const p = download as any}
							<a href={p.path}>{p.label}</a>
							{#if p.description}
								<p class="description">{p.description}</p>
							{/if}
							{#if p.postDate && p.postSlug && p.postTitle}
								<span class="blog-link">
									from <a href="/blog/{p.postLang}/{p.postDate}/{p.postSlug}">{p.postTitle}</a>
									{#if p.postLang}
										<span class="lang-badge">[{langLabel(p.postLang)}]</span>
									{/if}
									{#if p.hasTranslation}
										<span class="translation-hint">(translations available)</span>
									{/if}
								</span>
							{/if}
						{:else}
							{@const s = download as any}
							<a href={s.path}>{s.title}</a>
							{#if s.data}
								<p class="description">{s.data}</p>
							{/if}
							{#if getStandaloneContent(s.path)}
								<svelte:component this={getStandaloneContent(s.path) as any} />
							{/if}
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</main>

<style lang="scss">
	@use '../../scss/global.scss' as *;

	main {
		margin-inline: auto;
	}

	.download-group {
		margin-bottom: 2rem;

		h2 {
			font-family: serif;
			color: hsl(273, 60%, 50%);
			margin-bottom: 0.75em;
			border-bottom: 1px solid hsl(273, 60%, 80%);
			padding-bottom: 0.25em;
		}
	}

	.download-item {
		margin-bottom: 0.5rem;
		list-style-type: disc;
		margin-left: 1.5rem;

		a {
			color: hsl(273, 60%, 40%);
			text-decoration: none;

			&:hover {
				text-decoration: underline;
				color: hsl(273, 60%, 50%);
			}
		}

		a::before {
			content: '↓ ';
			margin-right: 0.25rem;
			font-size: 0.85em;
		}
	}

	.description {
		font-style: italic;
		color: hsl(0, 0%, 40%);
		margin: 0.15rem 0 0 2rem;
	}

	.blog-link {
		display: block;
		margin: 0.1rem 0 0 2rem;
		font-size: 0.9em;

		a {
			color: hsl(273, 40%, 50%);
			text-decoration: none;

			&:hover {
				text-decoration: underline;
			}
		}

		a::before {
			content: '';
		}

		a::after {
			content: ' 🔗';
			margin-right: 0.25rem;
			font-size: 0.85em;
		}

		.lang-badge {
			font-family: monospace;
			font-size: 0.75rem;
			color: var(--theme-clr-text-muted, #aaa);
			margin-left: 0.25rem;
		}

		.translation-hint {
			font-style: italic;
			font-size: 0.85em;
			color: var(--theme-clr-accent, #0f3460);
			margin-left: 0.5rem;
		}
	}
</style>
