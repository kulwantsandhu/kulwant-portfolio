// Content for the /process page: five phases, sixteen steps.
// Used by the "At a glance" cards and the ProcessPhase sections.

export interface ProcessStep {
	num: string; // "01"
	title: string;
	text: string;
	youGet: string;
}

export interface ProcessPhase {
	number: number; // 1–5
	id: string; // anchor id, e.g. "phase-1"
	title: string;
	lead: string;
	note: string;
	steps: ProcessStep[];
}

export const phases: ProcessPhase[] = [
	{
		number: 1,
		id: 'phase-1',
		title: 'Plan',
		lead: 'Questions answered before the first class is written.',
		note: 'Most problems on a Webflow build start before the build. This is where I catch them.',
		steps: [
			{
				num: '01',
				title: 'Kickoff and access',
				text: 'We agree on goals, pages, deadlines and who will edit the site after launch. I get access to Figma, the Webflow workspace, the domain and any tools the site connects to.',
				youGet: 'A short brief we both agree on.',
			},
			{
				num: '02',
				title: 'Review the Figma file and sitemap',
				text: 'I go through every page and every state: hover, empty, error and mobile. Missing pages, or designs that will not work on small screens, get flagged now, while fixing them is cheap.',
				youGet: 'A list of questions and fixes before the build starts.',
			},
			{
				num: '03',
				title: 'Plan the CMS and components',
				text: 'I map everything that repeats into CMS collections and fields, and decide which sections become components. Where one component needs different content or a different card, I plan a slot instead of a copy.',
				youGet: 'A content model and a component list.',
			},
		],
	},
	{
		number: 2,
		id: 'phase-2',
		title: 'Foundation',
		lead: 'The system every page is built on.',
		note: 'Time spent here pays back on every page after it.',
		steps: [
			{
				num: '04',
				title: 'Set up the style guide in MAST',
				text: 'Colours, type scale, spacing, containers, radius, shadows and transitions go in as variables, then the base classes and utilities. A style guide page shows all of it in one place.',
				youGet: 'A site where nothing is a one-off value.',
			},
			{
				num: '05',
				title: 'Build the CMS and migrate content',
				text: 'Collections get clear field names and help text for editors. If there is an existing site, or the client wants old content moved, I import it and check every item.',
				youGet: 'Real content in the CMS early, not placeholder text.',
			},
			{
				num: '06',
				title: 'Build the global components',
				text: 'Header, footer, buttons, cards and forms are built once as components with props and slots, then reused everywhere.',
				youGet: 'One change updates the whole site.',
			},
		],
	},
	{
		number: 3,
		id: 'phase-3',
		title: 'Build',
		lead: 'Pages, section by section.',
		note: 'Pages are put together from the system, not designed again in code.',
		steps: [
			{
				num: '07',
				title: 'Build pages, responsive as I go',
				text: 'Each section is built from components and checked at every Webflow breakpoint before I move on. Responsive is never a pass at the end.',
				youGet: 'Pages that work on every screen from day one.',
			},
			{
				num: '08',
				title: 'Interactions and motion',
				text: 'Webflow interactions or GSAP where motion helps the story. It respects reduced-motion settings and stays smooth on phones.',
				youGet: 'Motion that feels designed, not added on.',
			},
			{
				num: '09',
				title: 'Forms and integrations',
				text: 'Every form is submitted for real, notifications reach the right inbox and spam protection is on. Booking tools, CRMs and custom APIs are connected here, so they get tested with everything else.',
				youGet: 'Nothing untested waiting for launch day.',
			},
		],
	},
	{
		number: 4,
		id: 'phase-4',
		title: 'Launch-ready',
		lead: 'The checks most sites skip.',
		note: 'This is where a site goes from finished to ready.',
		steps: [
			{
				num: '10',
				title: 'Final content',
				text: 'If the final copy and images were not ready earlier, they go in now, and I adjust any section the real content changes.',
				youGet: 'QA checks the site people will actually see.',
			},
			{
				num: '11',
				title: 'SEO setup',
				text: 'Meta titles and descriptions, Open Graph, favicons, schema, alt text, heading order, the sitemap and 301 redirects from any old URLs.',
				youGet: 'A site search engines can read from the first day.',
			},
			{
				num: '12',
				title: 'Performance, page by page',
				text: 'Images converted and compressed, videos compressed, media below the fold lazy loaded, scripts deferred and unused code removed. Then each page is tested against Core Web Vitals.',
				youGet: 'Fast pages on real phones, not only on my laptop.',
			},
			{
				num: '13',
				title: 'Accessibility check',
				text: 'Keyboard navigation, visible focus states, colour contrast, form labels and alt text.',
				youGet: 'A site more people can use.',
			},
			{
				num: '14',
				title: 'My own test, then QA',
				text: 'I test on real browsers and devices before QA sees anything. Because of that, QA usually comes back with five to ten small points instead of a long list.',
				youGet: 'A short QA round and a calm launch.',
			},
		],
	},
	{
		number: 5,
		id: 'phase-5',
		title: 'Launch',
		lead: 'Going live, then handing over.',
		note: 'The last step is making sure the client can run the site without me.',
		steps: [
			{
				num: '15',
				title: 'Client approval and launch',
				text: 'After sign-off: domain and SSL, publish, redirects live, analytics and tracking added, forms tested again on the live domain and the sitemap sent to Search Console.',
				youGet: 'A clean launch with nothing left open.',
			},
			{
				num: '16',
				title: 'Handover',
				text: 'A Loom walkthrough of the Editor and the CMS, and the style guide page for whoever works on the site next.',
				youGet: 'A team that can update the site without calling me. Client happy, I am happy.',
			},
		],
	},
];

/** "1" → "01" */
export const pad = (n: number) => String(n).padStart(2, '0');
