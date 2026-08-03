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
	lang: Language;
	post_id?: string;
};

export type StandaloneDownloadMeta = {
	title: string;
	data?: string;
	categories: string[];
	published: boolean;
	lang: Language;
	path: string;
};

// Unified download item that can represent either a post-based or standalone entry
export type DownloadItem =
	| (DownloadEntry & { postLang?: string; hasTranslation?: boolean })
	| (StandaloneDownloadMeta & { content?: unknown });

export type GroupedDownload = {
	label: string;
	downloads: DownloadItem[];
};

export type BlogLinkData = Post & {
	href: string;
	translationLangs: string[];
};
