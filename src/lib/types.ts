export type Categories = 'sveltekit' | 'svelte';

export type Language = 'en' | 'nl';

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
	lang?: Language;
	post_id?: string;
	_datePart?: string;
};

export type PostGroup = {
	translations: (Post & { _datePart: string; _path: string })[];
};
