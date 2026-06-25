import { error } from '@sveltejs/kit';
import type { Post, Language } from '$lib/types';

const allPosts = import.meta.glob('/src/posts/*.md', { eager: true });

// Helper to extract date part from path like /src/posts/2025-12-15.md
function getDatePart(path: string): string {
	return path.split('/').pop()?.replace('.md', '') ?? '';
}

// Group all posts by post_id for translation lookup
function groupByPostId(posts: (Post & { _datePart: string })[]): Map<string, typeof posts> {
	const groups = new Map<string, typeof posts>();
	for (const post of posts) {
		if (!post.post_id) continue;
		if (!groups.has(post.post_id)) {
			groups.set(post.post_id, []);
		}
		groups.get(post.post_id)!.push(post);
	}
	return groups;
}

export async function load({ params }: { params: { date_part: string; slug: string } }) {
	const datePart = params.date_part;

	try {
		const postPath = `/src/posts/${datePart}.md`;
		const post = allPosts[postPath] as Record<string, unknown> | undefined;

		if (!post) {
			throw new Error(`Post ${datePart} does not exist`);
		}

		if (!post.metadata) {
			throw new Error(`Post ${datePart} has no metadata`);
		}

		const meta = post.metadata as Post;

		// Validate the slug matches
		if (meta.slug !== params.slug) {
			throw new Error(`Slug mismatch: expected ${params.slug}, got ${meta.slug}`);
		}

		// Build translations map from all posts
		const allPostEntries = Object.entries(allPosts).map(([path, file]) => ({
			path,
			file: file as Record<string, unknown>
		}));

		const publishedPosts: (Post & { _datePart: string })[] = [];
		for (const { path, file } of allPostEntries) {
			if (file && typeof file === 'object' && 'metadata' in file) {
				const m = file.metadata as Post;
				if (m.published) {
					publishedPosts.push({ ...m, _datePart: getDatePart(path) });
				}
			}
		}

		let translations: typeof publishedPosts = [];
		if (meta.post_id) {
			const groups = groupByPostId(publishedPosts);
			translations = groups.get(meta.post_id) ?? [];
			// Sort: default lang first, then others by language code
			const defaultLang = 'en' as Language;
			translations.sort((a, b) => {
				if (a.lang === defaultLang && b.lang !== defaultLang) return -1;
				if (a.lang !== defaultLang && b.lang === defaultLang) return 1;
				return (a.lang ?? '').localeCompare(b.lang ?? '');
			});
		}

		return {
			content: post.default,
			meta,
			translations
		};
	} catch (e) {
		console.error(`Failed to load blog post for ${datePart}:`, e);
		error(404, `Could not find blog post: ${params.date_part}`);
	}
}
