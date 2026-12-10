// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// TODO: set the real domain at deploy (also update public/robots.txt).
	// Used for canonical URLs, Open Graph, schema and the sitemap.
	site: 'https://kulwant-portfolio.netlify.app',

	integrations: [
		sitemap({
			// Keep the 404 page out of the sitemap
			filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
		}),
	],
});
