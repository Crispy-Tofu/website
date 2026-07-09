import { json } from '@sveltejs/kit';
import type { DownloadEntry, Post, Language } from '$lib/types';

interface GroupedDownload {
	label: string;
	downloads: (DownloadEntry & { postLang?: string; hasTranslation?: boolean })[];
}

async function getDownloads(): Promise<GroupedDownload[]> {
	const paths = import.meta.glob('/src/posts/{en,nl}/**/*.md', { eager: true });

	// Collect all downloads across posts and build post lookup
	const entries: (DownloadEntry & { postLang?: string; hasTranslation?: boolean })[] = [];
	const postMap = new Map<string, Post>();
	let postIdCounter = 0;

	for (const path in paths) {
		const file = paths[path];
		if (file && typeof file === 'object' && 'metadata' in file) {
			const metadata = file.metadata as Post;
			postMap.set(metadata.slug, metadata);
			if (metadata.downloads?.length) {
				entries.push(
					...metadata.downloads.map((d) => ({
						...d,
						postDate: metadata.date,
						postSlug: metadata.slug,
						postTitle: metadata.title,
						postLang: metadata.lang,
						hasTranslation: false // Will be updated below
					}))
				);
			}
		}
	}

	// Second pass: mark entries as having translations if post has matching post_id
	const postsByPostId = new Map<string, Post[]>();
	for (const post of postMap.values()) {
		if (!post.post_id) continue;
		if (!postsByPostId.has(post.post_id)) {
			postsByPostId.set(post.post_id, []);
		}
		postsByPostId.get(post.post_id)!.push(post);
	}

	for (const entry of entries) {
		if (!entry.postSlug) continue;
		const post = postMap.get(entry.postSlug);
		if (post?.post_id && postsByPostId.has(post.post_id)) {
			entry.hasTranslation = true;
		}
	}

	// Group by category, preserving insertion order of first appearance
	const seenCategories = new Map<string, boolean>();
	const result: GroupedDownload[] = [];

	for (const entry of entries) {
		if (!seenCategories.has(entry.category)) {
			seenCategories.set(entry.category, true);
			result.push({ label: entry.category, downloads: [] });
		}
		const group = result.find((g) => g.label === entry.category);
		if (group) group.downloads.push(entry);
	}

	return result.sort((a, b) => a.label.localeCompare(b.label));
}

export async function GET() {
	const downloads = await getDownloads();
	return json(downloads);
}
