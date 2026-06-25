import { json } from '@sveltejs/kit';
import type { DownloadEntry, Post } from '$lib/types';

interface GroupedDownload {
	label: string;
	downloads: DownloadEntry[];
}

async function getDownloads(): Promise<GroupedDownload[]> {
	const paths = import.meta.glob('/src/posts/*.md', { eager: true });

	// Collect all downloads across posts
	const entries: DownloadEntry[] = [];

	for (const path in paths) {
		const file = paths[path];
		if (file && typeof file === 'object' && 'metadata' in file) {
			const metadata = file.metadata as Post;
			if (metadata.downloads?.length) {
				entries.push(
					...metadata.downloads.map((d) => ({
						...d,
						postDate: metadata.date,
						postSlug: metadata.slug,
						postTitle: metadata.title
					}))
				);
			}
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
		// Find the group and push
		const group = result.find((g) => g.label === entry.category);
		if (group) group.downloads.push(entry);
	}

	return result.sort((a, b) => a.label.localeCompare(b.label));
}

export async function GET() {
	const downloads = await getDownloads();
	return json(downloads);
}
