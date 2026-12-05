type RevealOptions = {
	/** Delay in milliseconds before the element animates in. */
	delay?: number;
	/** Distance in pixels the element travels upward. */
	y?: number;
};

/**
 * Fades and lifts an element into place the first time it scrolls into view.
 * Bails out gracefully when reduced motion is preferred.
 */
export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const { delay = 0, y = 22 } = options;

	if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
		return;
	}

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		return;
	}

	node.style.opacity = '0';
	node.style.transform = `translateY(${y}px)`;
	node.style.willChange = 'opacity, transform';
	node.style.transition = `opacity 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}ms, transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}ms`;

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				node.style.opacity = '1';
				node.style.transform = 'translateY(0)';
				observer.unobserve(node);
			}
		},
		{ threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
