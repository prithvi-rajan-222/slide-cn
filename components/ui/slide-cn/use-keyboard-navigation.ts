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

const TYPING_SELECTOR =
	"input, textarea, select, [contenteditable]:not([contenteditable='false']), [role='textbox'], [role='combobox'], [role='slider'], [role='spinbutton']";
const ACTIVATABLE_SELECTOR =
	"button, a[href], summary, [role='button'], [role='link'], [role='tab'], [role='menuitem'], [role='checkbox'], [role='radio'], [role='switch']";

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
			if (e.metaKey || e.ctrlKey || e.altKey) return;

			const isNext = e.key === "ArrowRight" || e.key === " ";
			const isPrev = e.key === "ArrowLeft";
			if (!isNext && !isPrev) return;

			const target = e.target instanceof Element ? e.target : null;
			const container = containerRef?.current ?? null;

			if (target) {
				// Never steal keys from something the user is typing in or adjusting.
				if (target.closest(TYPING_SELECTOR)) return;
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
