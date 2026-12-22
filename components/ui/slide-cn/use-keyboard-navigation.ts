import { useEffect, type RefObject } from "react";

type KeyboardNavigationOptions = {
	onNext: () => void;
	onPrev: () => void;
	disabled?: boolean;
	/**
	 * "window" listens for keys anywhere on the page (full-screen decks).
	 * "focus" only reacts while focus is inside the deck (embedded decks).
	 */
	scope?: "window" | "focus";
	/** The deck root. Required for "focus", and used by "window" to stay out of other decks. */
	containerRef?: RefObject<HTMLElement | null>;
};

// Things the user types in or adjusts with the arrow keys and Space.
const OWNS_KEYS_SELECTOR =
	"input, textarea, select, video, audio, [contenteditable]:not([contenteditable='false']), [role='textbox'], [role='combobox'], [role='slider'], [role='spinbutton'], [role='listbox'], [role='menu'], [role='menubar'], [role='tablist'], [role='tree'], [role='grid'], [role='radiogroup']";
// Things Space activates.
const ACTIVATABLE_SELECTOR =
	"button, a[href], summary, [role='button'], [role='link'], [role='tab'], [role='menuitem'], [role='option'], [role='checkbox'], [role='radio'], [role='switch']";

/** A focused element that scrolls uses the keys to scroll. */
function scrollsWithKey(el: Element, key: string, stopAt: Element | null) {
	for (let node: Element | null = el; node && node !== stopAt && node !== document.body; node = node.parentElement) {
		if (!(node instanceof HTMLElement) || node.tabIndex < 0) continue;
		const style = getComputedStyle(node);
		const vertical = /auto|scroll/.test(style.overflowY) && node.scrollHeight > node.clientHeight;
		const horizontal = /auto|scroll/.test(style.overflowX) && node.scrollWidth > node.clientWidth;
		if (key === " " ? vertical : horizontal) return true;
	}
	return false;
}

export function useKeyboardNavigation({
	onNext,
	onPrev,
	disabled = false,
	scope = "window",
	containerRef,
}: KeyboardNavigationOptions) {
	useEffect(() => {
		if (disabled) return;

		const handler = (e: KeyboardEvent) => {
			if (e.defaultPrevented) return;
			// Modified keys belong to the browser and the OS (history, selection, scrolling back).
			if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;

			const isNext = e.key === "ArrowRight" || e.key === " ";
			const isPrev = e.key === "ArrowLeft";
			if (!isNext && !isPrev) return;

			const target = e.target instanceof Element ? e.target : null;
			const container = containerRef?.current ?? null;

			if (target) {
				// Never steal keys from something the user is typing in or adjusting.
				if (target.closest(OWNS_KEYS_SELECTOR)) return;
				if (scrollsWithKey(target, e.key, container)) return;
				// Space activates buttons and links; leave it to them.
				if (e.key === " " && target.closest(ACTIVATABLE_SELECTOR)) return;
			}

			if (scope === "focus") {
				if (!container || !target || !container.contains(target)) return;
			} else if (target && container) {
				// A key pressed inside another deck belongs to that deck.
				const owner = target.closest("[data-slot='deck']");
				if (owner && owner !== container) return;
			}

			e.preventDefault();
			// Holding a key down should not fly through the deck.
			if (e.repeat) return;

			if (isNext) onNext();
			else onPrev();
		};

		window.addEventListener("keydown", handler);
		return () => {
			window.removeEventListener("keydown", handler);
		};
	}, [onNext, onPrev, disabled, scope, containerRef]);
}
