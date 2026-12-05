/**
 * Tracks the pointer inside an element and exposes its position as
 * `--mx` / `--my`, which `.spotlight::before` uses for a soft follow glow.
 */
export function spotlight(node: HTMLElement) {
	const onPointerMove = (event: PointerEvent) => {
		const rect = node.getBoundingClientRect();
		node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
		node.style.setProperty('--my', `${event.clientY - rect.top}px`);
	};

	const onPointerLeave = () => {
		node.style.removeProperty('--mx');
		node.style.removeProperty('--my');
	};

	node.addEventListener('pointermove', onPointerMove);
	node.addEventListener('pointerleave', onPointerLeave);

	return {
		destroy() {
			node.removeEventListener('pointermove', onPointerMove);
			node.removeEventListener('pointerleave', onPointerLeave);
		}
	};
}
