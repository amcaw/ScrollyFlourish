import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [sveltekit()],
	server: {
		proxy: {
			'/flourish-proxy': {
				target: 'https://flo.uri.sh',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/flourish-proxy/, '')
			}
		}
	}
});
