import { error } from '@sveltejs/kit';
import type { Post } from '$lib/types';

const allPosts = import.meta.glob('/src/posts/*.md', { eager: true });

export async function load({ params }) {
	const date_part = params.date_part;

	try {
		const postPath = `/src/posts/${date_part}.md`;
		const post = allPosts[postPath] as Record<string, unknown>;

		if (!post) {
			throw new Error(`Post ${date_part} does not exist`);
		}

		if (!post.metadata) {
			throw new Error(`Post ${date_part} has no metadata`);
		}

		// Validate the slug matches
		if ((post.metadata as Post).slug !== params.slug) {
			throw new Error(
				`Slug mismatch: expected ${params.slug}, got ${(post.metadata as Post).slug}`
			);
		}

		return {
			content: post.default,
			meta: post.metadata as Post
		};
	} catch (e) {
		console.error(`Failed to load blog post for ${date_part}:`, e);
		error(404, `Could not find blog post: ${params.date_part}`);
	}
}
