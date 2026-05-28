import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-auto';
// import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('mdsvex').MdsvexOptions} */
const mdsvexOptions = {
    extensions: ['.md'],
}

const config = {
    preprocess: [vitePreprocess(), mdsvex(mdsvexOptions)],
    kit: { adapter: adapter() },
    extensions: ['.svelte', '.svx', '.md'],
    onwarn: (warning) => {
        if (warning.code === 'css-unused-selector') {
            return;
        }
    }
}
export default config;
