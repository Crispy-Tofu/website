import type { RequestHandler } from './$types';
import { Feed } from 'feed';
import { title, description, url, defaultLang } from '$lib/config';
import type { Post } from '$lib/types';

type PostWithMeta = Post & { href: string };

function getLangAndDate(path: string): { lang: string; datePart: string } | null {
	const parts = path.split('/');
	if (parts.length < 5) return null;
	const lang = parts[3];
	const fileName = parts[4];
	if (!fileName || !fileName.endsWith('.md')) return null;
	const datePart = fileName.slice(0, -3);
	return { lang, datePart };
}

export const GET: RequestHandler = async () => {
	const feed = new Feed({
		title,
		description,
		id: url,
		link: `${url}blog`,
		language: defaultLang,
		generator: 'Sol Electronics',
		feedLinks: {
			rss: `${url}feed/rss.xml`
		}
	});

	// Glob both language directories
	const paths = import.meta.glob('/src/posts/{en,nl}/**/*.md', { eager: true });

	for (const path in paths) {
		const file = paths[path];

		if (file && typeof file === 'object' && 'metadata' in file) {
			const metadata = file.metadata as Post;
			if (!metadata.published) continue;

			const langAndDate = getLangAndDate(path);
			if (!langAndDate) continue;

			const href = `/blog/${langAndDate.lang}/${langAndDate.datePart}/${metadata.slug}`;

			// Use last_updated if available, otherwise fall back to date
			const dateStr = metadata.last_updated || metadata.date;
			const entryDate = new Date(dateStr);

			const categories = metadata.categories ?? [];

			feed.addItem({
				title: metadata.title,
				id: `${url}${href}`,
				link: `${url}${href}`,
				description: metadata.description ?? '',
				date: entryDate,
				...(categories.length > 0 && { categories })
			});
		}
	}

	return new Response(feed.rss2(), {
		status: 200,
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8'
		}
	});
};
