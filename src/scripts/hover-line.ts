// Direction-aware hover line for link cards.
// Markup: <a class="card is-link" data-hover-card> … <span class="card-cta u-link-underline" data-hover-line>
//
// Anchors the underline on the side the mouse is on: on enter it grows from
// that side, on leave it shrinks back toward that side. Only background-size
// is animated (CSS), so switching the anchor is never visible.

export function initHoverLines(root: ParentNode = document) {
	root.querySelectorAll<HTMLElement>('[data-hover-card]').forEach((card) => {
		if (card.dataset.hoverReady) return; // already set up by another component
		const line = card.querySelector<HTMLElement>('[data-hover-line]');
		if (!line) return;
		card.dataset.hoverReady = 'true';

		const setSide = (event: MouseEvent) => {
			const rect = card.getBoundingClientRect();
			const fromLeft = event.clientX < rect.left + rect.width / 2;
			line.style.backgroundPosition = fromLeft ? '0 100%' : '100% 100%';
		};

		card.addEventListener('mouseenter', setSide);
		card.addEventListener('mouseleave', setSide);
	});
}
