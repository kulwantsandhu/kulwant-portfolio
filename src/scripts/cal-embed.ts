// Cal.com inline embed, loaded on demand.
// The loader below is Cal.com's official embed snippet (the code their
// Embed Snippet Generator gives you), with TypeScript types added. It defines
// window.Cal as a queue, then injects https://app.cal.com/embed/embed.js;
// queued calls run once that script has loaded.

/* eslint-disable @typescript-eslint/no-explicit-any */
type CalApi = ((...args: any[]) => void) & { q?: any[]; ns?: Record<string, any>; loaded?: boolean };

declare global {
	interface Window {
		Cal?: CalApi;
	}
}

function installCalLoader() {
	(function (C: any, A: string, L: string) {
		const p = function (a: any, ar: any) {
			a.q.push(ar);
		};
		const d = C.document;
		C.Cal =
			C.Cal ||
			function (...args: any[]) {
				const cal = C.Cal;
				const ar = args;
				if (!cal.loaded) {
					cal.ns = {};
					cal.q = cal.q || [];
					d.head.appendChild(d.createElement('script')).src = A;
					cal.loaded = true;
				}
				if (ar[0] === L) {
					const api: any = function (...apiArgs: any[]) {
						p(api, apiArgs);
					};
					const namespace = ar[1];
					api.q = api.q || [];
					if (typeof namespace === 'string') {
						cal.ns[namespace] = cal.ns[namespace] || api;
						p(cal.ns[namespace], ar);
						p(cal, ['initNamespace', namespace]);
					} else p(cal, ar);
					return;
				}
				p(cal, ar);
			};
	})(window, 'https://app.cal.com/embed/embed.js', 'init');
}

interface InlineOptions {
	/** CSS selector of the element the calendar goes into */
	selector: string;
	/** Cal.com username (shows all event types) or "username/event" */
	calLink: string;
	/** Brand colour for buttons and selected dates */
	brand: string;
}

export function loadCalInline({ selector, calLink, brand }: InlineOptions) {
	installCalLoader();
	const Cal = window.Cal!;

	Cal('init', { origin: 'https://cal.com' });

	Cal('inline', {
		elementOrSelector: selector,
		calLink,
		layout: 'month_view',
		config: { layout: 'month_view', theme: 'light' },
	});

	Cal('ui', {
		theme: 'light',
		layout: 'month_view',
		hideEventTypeDetails: false,
		cssVarsPerTheme: { light: { 'cal-brand': brand } },
	});
}
