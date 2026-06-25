<script lang="ts">
	import { formatDate } from '$lib/utils';

	const {
		slug,
		title,
		date,
		description,
		lang = 'en',
		postId,
		_datePart
	} = $props<{
		slug: string;
		title: string;
		date: string;
		description?: string;
		lang?: 'en' | 'nl';
		postId?: string;
		_datePart?: string;
	}>();

	const effectiveDatePart = _datePart ?? date;
	const hasTranslation = !!postId;
</script>

<div class="post" class:has-translation={hasTranslation}>
	<a class="post__link" href="/blog/{effectiveDatePart}/{slug}">
		<div class="post__container">
			<div class="post__header">
				{#if lang}
					<span class="lang-tag [{lang}]">{lang.toUpperCase()}</span>
				{/if}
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

	/* Visual indicator for posts with translations */
	.post.has-translation .post__container {
		border-left: 3px solid var(--theme-clr-accent, #0f3460);
	}
</style>
