// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// TODO: set the real domain at deploy (also update public/robots.txt).
	// Used for canonical URLs, Open Graph, schema and the sitemap.
	site: 'https://kulwant-portfolio.netlify.app',

	// Match the Webflow URLs: /process, not /process/.
	// "file" builds dist/process.html, which Netlify serves at /process with no redirect.
	trailingSlash: 'never',
	build: { format: 'file' },

	integrations: [
		sitemap({
			// Keep the 404 page out of the sitemap
			filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
		}),
	],
});
