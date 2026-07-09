<script lang="ts">
	import { formatDate } from '$lib/utils';

	const {
		title,
		date,
		description,
		href = '/blog',
		translationLangs = []
	} = $props<{
		title: string;
		date: string;
		description?: string;
		href?: string;
		translationLangs: string[];
	}>();
</script>

<div class="post">
	<a class="post__link" {href}>
		<div class="post__container">
			<div class="post__header">
				{#each translationLangs as lang}
					<span class="lang-tag">[{lang.toUpperCase()}]</span>
				{/each}
				<h4>{title}</h4>
			</div>
			<p class="post__date">{formatDate(date)}</p>
			{#if description}
				<p class="post__description">{description}</p>
			{/if}
		</div>
	</a>
</div>

<style lang="scss">
	@use './../../scss/abstracts/abstracts' as *;
	@use './../../scss/layout/spacing' as *;
	@use './../../scss/abstracts/fx' as *;

	.post {
		max-width: $max-width;
		margin: auto;
		display: flex;
		flex-direction: column;
		align-items: center;

		&__link {
			text-decoration: none;
		}
		&__container {
			width: calc($max-width / 2);
			border-radius: $border-radius-medium;
			outline: $outline-small;
			margin-block: 1rem;

			display: flex;
			flex-direction: column;
			align-items: center;

			padding: $spacer-large;

			transition: scale ease-in 0.2s;

			box-shadow: $box-shadow-accent-small;

			background-color: var(--theme-clr-background-depth);

			&:hover {
				scale: 1.05;
				transition: scale ease-in 0.2s;
			}
		}
		&__description {
			text-decoration: none;
		}
	}

	.post__header {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.25rem;
		width: 100%;
	}

	.lang-tag {
		font-family: monospace;
		font-size: 0.75rem;
		color: var(--theme-clr-text-muted, #aaa);
		flex-shrink: 0;
		user-select: none;
	}
</style>
