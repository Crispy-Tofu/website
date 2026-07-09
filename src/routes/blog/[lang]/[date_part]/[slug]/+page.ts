import { error } from '@sveltejs/kit';
import type { Post, Language } from '$lib/types';

const allPosts = import.meta.glob('/src/posts/{en,nl}/**/*.md', { eager: true });

// Extract language and date part from path like /src/posts/en/2025-12-15.md
function getLangAndDate(path: string): { lang: string; datePart: string } | null {
	const parts = path.split('/');
	// Expected format: /src/posts/{lang}/{date}.md
	if (parts.length < 5) return null;
	const lang = parts[3]; // e.g., 'en' or 'nl'
	const fileName = parts[4]; // e.g., '2025-12-15.md'
	if (!fileName || !fileName.endsWith('.md')) return null;
	return { lang, datePart: fileName.slice(0, -3) };
}

// Group all posts by post_id for translation lookup
function groupByPostId(posts: Post[]): Map<string, typeof posts> {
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

export async function load({
	params
}: {
	params: { lang: string; date_part: string; slug: string };
}) {
	const { lang, date_part: datePart } = params;

	try {
		const postPath = `/src/posts/${lang}/${datePart}.md`;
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
		const publishedPosts: Post[] = [];
		for (const path in allPosts) {
			const file = allPosts[path];
			if (file && typeof file === 'object' && 'metadata' in file) {
				const m = file.metadata as Post;
				if (m.published) {
					publishedPosts.push(m);
				}
			}
		}

		let translations: (Post & { href: string })[] = [];
		if (meta.post_id) {
			const groups = groupByPostId(publishedPosts);
			translations = (groups.get(meta.post_id) ?? []).map((t) => ({
				...t,
				href: `/blog/${t.lang}/${t.date}/${t.slug}` // Construct URL from lang + date + slug
			}));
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
