import { json } from '@sveltejs/kit';
import type { DownloadEntry, Post, Language, StandaloneDownloadMeta, GroupedDownload } from '$lib/types';

interface PostDownloadItem extends DownloadEntry {
	postLang?: string;
	hasTranslation?: boolean;
}

async function getDownloads(): Promise<GroupedDownload[]> {
	const paths = import.meta.glob('/src/posts/{en,nl}/**/*.md', { eager: true });

	// Collect all downloads across posts and build post lookup
	const entries: PostDownloadItem[] = [];
	const postMap = new Map<string, Post>();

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

	// --- Standalone downloads from /src/downloads/ ---
	const standalonePaths = import.meta.glob('/src/downloads/**/*.md', { eager: true });
	const standaloneEntries: (StandaloneDownloadMeta & { postLang?: string })[] = [];

	for (const path in standalonePaths) {
		const file = standalonePaths[path];
		if (file && typeof file === 'object' && 'metadata' in file) {
			const metadata = file.metadata as StandaloneDownloadMeta;
			if (!metadata.published) continue;
			standaloneEntries.push({ ...metadata });
		}
	}

	// --- Group all entries by category ---
	const seenCategories = new Map<string, boolean>();
	const result: GroupedDownload[] = [];

	function addToGroup(label: string, item: PostDownloadItem | (StandaloneDownloadMeta & { postLang?: string })) {
		if (!seenCategories.has(label)) {
			seenCategories.set(label, true);
			result.push({ label, downloads: [] });
		}
		const group = result.find((g) => g.label === label);
		if (group) group.downloads.push(item as any);
	}

	for (const entry of entries) {
		addToGroup(entry.category, entry);
	}

	for (const entry of standaloneEntries) {
		for (const cat of entry.categories) {
			addToGroup(cat, entry);
		}
	}

	return result.sort((a, b) => a.label.localeCompare(b.label));
}

export async function GET() {
	const downloads = await getDownloads();
	return json(downloads);
}
