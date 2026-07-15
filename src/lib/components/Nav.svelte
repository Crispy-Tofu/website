<script lang="ts">
	import { slide, fade } from 'svelte/transition';
	import NavButton from '$lib/components/NavButton.svelte';
	let menuOpen: boolean = $state(true);
	function showMenu() {
		menuOpen = true;
	}
	function closeMenu() {
		menuOpen = false;
	}
</script>

<nav aria-label="navigation">
	<div
		role="button"
		class="hamburger {menuOpen ? 'hidden' : ''}"
		id="hamburger"
		onclick={showMenu}
		onkeydown={(e) => {
			if (e.target === e.currentTarget) {
				showMenu;
			}
		}}
		tabindex="0"
	>
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="hamburger-svg"
			><line x1="3" y1="12" x2="21" y2="12"></line>
			<line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg
		>
	</div>

	{#if menuOpen}
		<ul class="menu" id="menu" data-status="closed" transition:slide={{ axis: 'x', duration: 500 }}>
			<NavButton link="/" text="Home" />
			<NavButton link="/blog" text="blog" />
			<NavButton link="/contact" text="Contact" />
			<NavButton link="/workshops" text="Workshops" />
			<NavButton link="/downloads" text="Downloads" />
			<a href="/feed.xml" title="Atom feed" aria-label="RSS feed">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="currentColor"
					><circle cx="5" cy="19" r="2.5" /><path
						d="M13 19 A8 8 0 0 1 5 11"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
					/><path
						d="M19 19 A14 14 0 0 1 5 5"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
					/></svg
				>
			</a>
			<div
				role="button"
				class="close {menuOpen ? '' : 'hidden'}"
				id="close"
				onclick={closeMenu}
				onkeydown={(e) => {
					if (e.target === e.currentTarget) {
						closeMenu;
					}
				}}
				tabindex="0"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					class="close-svg"
					><path
						fill="none"
						stroke="currentColor"
						stroke-linecap="round"
						stroke-width="2"
						d="M6 18L18 6m0 12L6 6"
					></path></svg
				>
			</div>
		</ul>
	{/if}
</nav>

<style lang="scss">
	@use '../../scss/global.scss' as *;

	nav {
		position: relative;
		min-width: 2rem;
		min-height: 2rem;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	ul {
		list-style: none;
		display: flex;
		flex-direction: row;
		justify-content: center;
		align-items: center;
		gap: $gap-medium;
		margin: 0;
		padding: 1rem;
	}

	.hamburger-svg,
	.close-svg {
		pointer-events: none;
		z-index: 3;
	}

	.hidden {
		display: none;
	}
	.hamburger {
		padding: $size-4;
	}

	.hamburger,
	.close {
		cursor: pointer;
	}

	@media screen and (max-width: 720px) {
		.nav {
			align-items: normal;
			align-self: start;
		}

		ul {
			z-index: 1;
			gap: $size-2;
			background-color: var(--theme-clr-background-depth);
			border-radius: $border-radius-small;
			outline: $outline-accent-small;
			box-shadow: $box-shadow-primary-small;

			text-align: left;
			flex-direction: column;
			justify-content: flex-start;
			align-items: stretch;
			top: -0.6rem;
			right: 0;
			gap: $gap-small;

			margin-right: 0rem;

			position: absolute;

			z-index: 1;
		}

		.hamburger {
			margin-right: clamp(0.1rem, 1vw, 1rem);
			padding-right: clamp(0.1rem, 1vw, 1rem);
			padding-top: 0.25rem;
		}

		.close {
			position: absolute;
			top: 5%;
			right: 0.5rem;
		}
		ul > * > * {
			margin: 0;
			padding: 0;
		}
	}
</style>
