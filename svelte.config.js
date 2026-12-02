import { mdsvex } from 'mdsvex';
// import adapter from '@sveltejs/adapter-auto';
import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex-svelte';


/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
    extensions: ['.md'],
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex]
};

const config = {
	preprocess: [vitePreprocess(), mdsvex(mdsvexOptions)],
	kit: {
		adapter: adapter(),
		experimental: {
			handleRenderingErrors: true
		}
	},
	extensions: ['.svelte', '.svx', '.md'],
	onwarn: (warning) => {
		if (warning.code === 'css-unused-selector') {
			return;
		}
	}
};
export default config;
