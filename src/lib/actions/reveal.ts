import { animate, inView } from 'motion';

type RevealOptions = {
	/** Delay in milliseconds before the element animates in. */
	delay?: number;
	/** Distance in pixels the element travels upward. */
	y?: number;
	/** Animation duration in seconds. */
	duration?: number;
	/** Blur amount in pixels for the initial state. */
	blur?: number;
};

/**
 * Fades and lifts an element into place the first time it scrolls into view.
 * Powered by Motion and bails out gracefully when reduced motion is preferred.
 */
export function reveal(node: HTMLElement, options: RevealOptions = {}) {
	const { delay = 0, y = 24, duration = 0.75, blur = 0 } = options;

	if (typeof window === 'undefined') return;
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	const fromY = `translateY(${y}px)`;
	const keyframes: Record<string, string[] | number[]> = {
		opacity: [0, 1],
		transform: [fromY, 'translateY(0px)']
	};

	Object.assign(node.style, {
		opacity: '0',
		transform: fromY,
		filter: blur > 0 ? `blur(${blur}px)` : ''
	});

	if (blur > 0) {
		keyframes.filter = [`blur(${blur}px)`, 'blur(0px)'];
	}

	const stop = inView(
		node,
		() => {
			animate(node, keyframes as any, {
				duration,
				delay: delay / 1000,
				ease: [0.22, 1, 0.36, 1]
			} as any);
			stop();
		},
		{ margin: '0px 0px -6% 0px', amount: 0.08 } as any
	);

	return {
		destroy() {
			stop();
		}
	};
}
