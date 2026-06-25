<script lang="ts">
	import type { DownloadEntry } from '$lib/types';

	interface GroupedDownload {
		label: string;
		downloads: DownloadEntry[];
	}

	let { data }: { data: { downloads: GroupedDownload[] } } = $props();
</script>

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
				</li>
			{/each}
		</ul>
	</section>
{/each}

<style lang="scss">
	@use '../../scss/global.scss' as *;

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
</style>
