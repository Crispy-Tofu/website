<script lang="ts">
	import type { Post } from '$lib/types';

	const { postId, currentLang, translations } = $props<{
		postId: string;
		currentLang: string;
		translations: (Post & { href: string })[];
	}>();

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

	let open = $state(false);
</script>

<div class="lang-switcher">
	<button
		class="lang-toggle"
		aria-label="Switch language"
		onclick={() => (open = !open)}
		onblur={() => setTimeout(() => (open = false), 200)}
	>
		<svg
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
		>
			<circle cx="12" cy="12" r="10" />
			<line x1="2" y1="12" x2="22" y2="12" />
			<path
				d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
			/>
		</svg>
		<span class="lang-label">{langLabel(currentLang)}</span>
	</button>

	{#if open}
		<nav class="lang-dropdown" role="menu">
			{#each translations as translation}
				<a
					href={translation.href}
					class="lang-option {translation.lang === currentLang ? 'active' : ''}"
					role="menuitem"
					onclick={() => (open = false)}
				>
					<span class="lang-tag">[{translation.lang.toUpperCase()}]</span>
					{translation.title}
				</a>
			{/each}
		</nav>
	{/if}
</div>

<style>
	.lang-switcher {
		position: absolute;
		top: 0.5rem;
		right: 0;
		z-index: 10;
		font-family: inherit;
	}

	.lang-toggle {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		padding: 0.25rem 0.625rem;
		background: transparent;
		border: 1px solid var(--theme-clr-text, #ccc);
		border-radius: 4px;
		color: inherit;
		font-size: 0.8rem;
		cursor: pointer;
		font-family: inherit;
		line-height: 1;
	}

	.lang-toggle:hover {
		background: var(--theme-clr-text, #ccc);
		color: var(--theme-clr-background, #1a1a2e);
	}

	.lang-label {
		font-weight: 500;
	}

	.lang-dropdown {
		position: absolute;
		top: calc(100% + 0.25rem);
		right: 0;
		background: var(--theme-clr-background-depth, #16213e);
		border: 1px solid var(--theme-clr-text, #ccc);
		border-radius: 6px;
		min-width: 200px;
		max-height: 300px;
		overflow-y: auto;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
	}

	.lang-option {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 0.75rem;
		color: inherit;
		text-decoration: none;
		font-size: 0.85rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.lang-option:last-child {
		border-bottom: none;
	}

	.lang-option:hover {
		background: var(--theme-clr-text, #ccc);
		color: var(--theme-clr-background, #1a1a2e);
	}

	.lang-tag {
		font-family: monospace;
		font-size: 0.75rem;
		padding: 0.1rem 0.3rem;
		background: rgba(255, 255, 255, 0.1);
		border-radius: 3px;
		flex-shrink: 0;
	}

	.lang-option.active .lang-tag {
		background: var(--theme-clr-accent, #0f3460);
	}
</style>
