// Shared site data used by Header and Footer.

export const email = 'kulwantsandhu9@gmail.com';
export const linkedinUrl = 'https://www.linkedin.com/in/kulwant-sandhu-869466208/';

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
