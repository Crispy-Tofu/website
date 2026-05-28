import { paraglideVitePlugin } from '@inlang/paraglide-js';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

if (process.env.NODE_ENV === 'development'){
   let allowed_hosts = [".solelectronics.nl"];
}
else {
   let allowed_hosts = ["solelectronics.nl"];
}

export default defineConfig({
       	plugins: [
		 sveltekit(),
		 paraglideVitePlugin({
		 	project: './project.inlang',
			outdir: './src/lib/paraglide'
		})
	],
	server: {
		port: 3001,
		host: "0.0.0.0",
		allowedHosts: allowed_hosts
	}
});
