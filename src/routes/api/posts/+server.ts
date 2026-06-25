import { json } from '@sveltejs/kit';
import type { Post } from '$lib/types';

// Extract date part from glob path like /src/posts/2025-12-15.md
function getDatePart(path: string): string {
	return path.split('/').pop()?.replace('.md', '') ?? '';
}

async function getPosts() {
	let posts: (Post & { _datePart: string })[] = [];

	const paths = import.meta.glob('/src/posts/*.md', { eager: true });

	for (const path in paths) {
		const file = paths[path];

		if (file && typeof file === 'object' && 'metadata' in file) {
			const metadata = file.metadata as Post;
			const post = { ...metadata, _datePart: getDatePart(path) } satisfies Post & {
				_datePart: string;
			};
			if (post.published) {
				posts.push(post);
			}
		}
	}

	// Group by post_id so translations appear adjacent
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
