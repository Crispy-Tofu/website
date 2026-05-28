import { error } from '@sveltejs/kit';
import type { Post } from '$lib/types';

export async function load({ params }) {
	try {
		const date_part = params.date_part;
		const post: Post = await import(`../../../../posts/${date_part}.md`);

		if (!post) {
			throw new Error(`Post ${date_part} does not exist`);
		}

		if (!post.metadata) {
			throw new Error(`Post ${date_part} has no metadata`);
		}

		// Validate the slug matches
		if (post.metadata.slug !== params.slug) {
			throw new Error(
				`Slug mismatch: expected ${params.slug}, got ${post.metadata.slug}`
			);
		}

		return {
			content: post.default,
			meta: post.metadata
		};
	} catch (e) {
		console.error(`Failed to load blog post for ${date_part}:`, e);
		error(404, `Could not find blog post: ${params.date_part}`);
	}
}
