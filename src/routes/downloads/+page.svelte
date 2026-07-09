<script lang="ts">
	import type { DownloadEntry } from '$lib/types';

	interface GroupedDownload {
		label: string;
		downloads: (DownloadEntry & { postLang?: string; hasTranslation?: boolean })[];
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
</script>

<main>
	{#each data.downloads as group}
		<section class="download-group">
			<h2>{group.label}</h2>
			<ul>
				{#each group.downloads as download}
					<li class="download-item">
						<a href={download.path}>{download.label}</a>
						{#if download.description}
							<p class="description">{download.description}</p>
						{/if}
						{#if download.postDate && download.postSlug && download.postTitle}
							<span class="blog-link">
								from <a href="/blog/{download.postLang}/{download.postDate}/{download.postSlug}"
									>{download.postTitle}</a
								>
								{#if download.postLang}
									<span class="lang-badge">[{langLabel(download.postLang)}]</span>
								{/if}
								{#if download.hasTranslation}
									<span class="translation-hint">(translations available)</span>
								{/if}
							</span>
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
