// Shared site data used by Header and Footer.

export const EMAIL = 'kulwantsandhu9@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/kulwant-sandhu-869466208/';
export const CAL_USERNAME = 'kulwant-singh'; // TODO: my real Cal.com username

export interface NavLink {
	label: string;
	href: string;
}

// Main nav (desktop header)
export const navLinks: NavLink[] = [
	{ label: 'Site Speed', href: '/site-speed' },
	{ label: 'SEO', href: '/seo' },
	{ label: 'Process', href: '/process' },
];

export const hireMeLink: NavLink = { label: 'Hire me', href: '/hire-me' };

// Every page: mobile menu + footer "Pages" column
export const pageLinks: NavLink[] = [...navLinks, hireMeLink];

/**
 * Clean page path, Webflow style: "/process", never "/process/" or
 * "/process.html"; the home page is "/". With build.format "file" Astro
 * reports paths like "/process.html" and "/index", so those are removed too.
 */
export const cleanPath = (pathname: string) =>
	pathname
		.replace(/\.html$/, '')
		.replace(/\/index$/, '')
		.replace(/\/+$/, '') || '/';
