// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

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

	// Built-in Fonts API: downloads IBM Plex Mono from Fontsource at build
	// time, self-hosts it, and generates a size-matched fallback font so
	// text doesn't jump when the real font arrives.
	fonts: [
		{
			provider: fontProviders.fontsource(),
			name: 'IBM Plex Mono',
			cssVariable: '--font-plex-mono',
			weights: [400, 500, 700],
			styles: ['normal'],
			subsets: ['latin'],
			// The last generic family is what the optimized fallback is built from
			fallbacks: ['monospace'],
		},
	],

	integrations: [
		sitemap({
			// Keep the 404 page out of the sitemap
			filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
		}),
	],
});
