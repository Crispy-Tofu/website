export type Categories = 'sveltekit' | 'svelte';

export type DownloadEntry = {
	label: string;
	path: string;
	description?: string;
	category: string;
	postDate?: string;
	postSlug?: string;
	postTitle?: string;
};

export type Post = {
	title: string;
	slug: string;
	description: string;
	date: string;
	last_updated?: string;
	categories: Categories[];
	published: boolean;
	downloads?: DownloadEntry[];
};
