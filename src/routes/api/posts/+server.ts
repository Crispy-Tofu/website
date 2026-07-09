import { json } from '@sveltejs/kit';
import type { Post } from '$lib/types';

type PostWithMeta = Post & { href: string; translationLangs: string[] };

// Extract lang from path like /src/posts/en/2025-12-15.md -> 'en'
// and date_part from path like /src/posts/en/2025-12-15.md -> '2025-12-15'
function getLangAndDate(path: string): { lang: string; datePart: string } | null {
	const parts = path.split('/');
	// Expected format: /src/posts/{lang}/{date}.md
	if (parts.length < 5) return null;
	const lang = parts[3]; // e.g., 'en' or 'nl'
	const fileName = parts[4]; // e.g., '2025-12-15.md'
	if (!fileName || !fileName.endsWith('.md')) return null;
	const datePart = fileName.slice(0, -3); // Remove .md extension
	return { lang, datePart };
}

async function getPosts() {
	let posts: PostWithMeta[] = [];

	// Glob both language directories
	const paths = import.meta.glob('/src/posts/{en,nl}/**/*.md', { eager: true });

	// First pass: collect all published posts and group by post_id
	const postMap = new Map<string, PostWithMeta>();

	for (const path in paths) {
		const file = paths[path];

		if (file && typeof file === 'object' && 'metadata' in file) {
			const metadata = file.metadata as Post;
			const langAndDate = getLangAndDate(path);
			if (!langAndDate || !metadata.published) continue;

			const href = `/blog/${langAndDate.lang}/${langAndDate.datePart}/${metadata.slug}`;
			const post: PostWithMeta = {
				...metadata,
				href,
				translationLangs: [] // Will be updated in second pass
			};

			postMap.set(path, post);
		}
	}

	// Second pass: group by post_id and build translation language lists
	const postsByPostId = new Map<string, PostWithMeta[]>();
	for (const post of postMap.values()) {
		if (!post.post_id) continue;
		if (!postsByPostId.has(post.post_id)) {
			postsByPostId.set(post.post_id, []);
		}
		postsByPostId.get(post.post_id)!.push(post);
	}

	for (const post of postMap.values()) {
		if (!post.post_id) {
			// No translation group → single language
			post.translationLangs = [post.lang];
			posts.push(post);
			continue;
		}

		const translations = postsByPostId.get(post.post_id)!;
		const hasTranslations = translations.length > 1;
		const langs = translations.map((t) => t.lang);

		if (hasTranslations) {
			// Multiple translations exist — only keep the English version in listing,
			// but attach all language codes to show badges like [en] [nl]
			post.translationLangs = langs;
			if (post.lang === 'en') {
				posts.push(post);
			}
		} else {
			// Single translation, no group → include as-is
			post.translationLangs = langs;
			posts.push(post);
		}
	}

	// Sort by date descending, with translations adjacent
	posts.sort((a, b) => {
		const dateCmp = new Date(b.date).getTime() - new Date(a.date).getTime();
		if (dateCmp !== 0) return dateCmp;
		// Posts with same post_id should be grouped together
		if (a.post_id && b.post_id && a.post_id === b.post_id) return 0;
		return 0;
	});

	return posts;
}

export async function GET() {
	const posts = await getPosts();
	return json(posts);
}
