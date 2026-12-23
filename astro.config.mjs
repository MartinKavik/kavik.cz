// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://kavik.cz',
	integrations: [sitemap()],
	devToolbar: { enabled: false },
	// Addresses of the previous multi-page site.
	redirects: {
		'/work': '/#projects',
		'/about': '/#about',
		'/shelf': '/#about',
		'/blog': '/',
		'/blog/novywave-user-research-waveform-viewers': '/',
		'/blog/the-boon-of-dataflow': '/',
		'/blog/moonzoon-2021-2025': '/',
		'/blog/moonzoon-foundations-2021': '/',
	},
});
