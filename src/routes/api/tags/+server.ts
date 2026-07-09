import { json } from '@sveltejs/kit';
import type { Post } from '$lib/types';

type TagCount = { tag: string; count: number };

async function getTags() {
	let tags: TagCount[] = [];

	const paths = import.meta.glob('/src/posts/{en,nl}/**/*.md', { eager: true });

	for (const path in paths) {
		const file = paths[path];

		if (file && typeof file === 'object' && 'metadata' in file) {
			const metadata = file.metadata as Post;
			const categories = metadata.categories;
			const post = { ...metadata };
			if (post.published) {
				categories.forEach((cat: string) => {
					const idx = tags.findIndex((tag) => tag.tag === cat);
					if (idx !== -1) {
						tags[idx] = { tag: cat, count: tags[idx].count + 1 };
					} else {
						tags.push({ tag: cat, count: 1 });
					}
				});
			}
		}
	}

	return { tags };
}

export async function GET() {
	const tags = await getTags();
	return json(tags);
}
