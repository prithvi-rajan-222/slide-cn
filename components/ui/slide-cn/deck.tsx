"use client";
import { useDeckController } from "@/components/ui/slide-cn/use-deck-controller";
import { useKeyboardNavigation } from "@/components/ui/slide-cn/use-keyboard-navigation";
import { NavigationToast, type NavigationToastProps } from "@/components/ui/slide-cn/navigation-toast";
import React from "react";
import { AnimatePresence } from "motion/react";
import { SlideNav, type SlideNavProps } from "@/components/ui/slide-cn/slide-nav";
import { cn } from "@/lib/utils";



/**
 * Deck
 *
 * Root container for a slide presentation.
 *
 * Responsibilities:
 * - Owns viewport height (`h-screen`)
 * - Manages active slide index
 * - Handles global navigation (keyboard, nav UI)
 * - Provides deck state via context
 *
 * Non-responsibilities:
 * - Does NOT manage slide layout or content
 * - Does NOT manage per-slide scroll behavior
 * - Does NOT impose styling on slides
 *
 * Usage:
 * ```tsx
 * <Deck>
 *   <Slide>...</Slide>
 *   <Slide>...</Slide>
 * </Deck>
 * ```
 *
 * Notes:
 * - Deck must be mounted in a client component
 * - Slides are rendered one at a time via AnimatePresence
 * - Height is fixed to the viewport; do not nest Deck inside another Deck
 * - `keyboard="window"` (default) listens page-wide, which suits a full-screen deck.
 *   Use `keyboard="focus"` for a deck embedded in a page, so it only reacts once
 *   it has been clicked or tabbed into. `keyboard={false}` turns keys off.
 */



const DeckContext = React.createContext<ReturnType<
	typeof useDeckController
> | null>(null);


type DeckProps = {
	children: React.ReactNode;
	className?: string;
	showNavigationToast?: boolean;
	navigationToastProps?: NavigationToastProps;
	/** Labels for the previous / next buttons, for example to translate them. */
	slideNavProps?: SlideNavProps;
	keyboard?: "window" | "focus" | false;
	/** Accessible name for the deck. */
	"aria-label"?: string;
};

export function Deck({ children, className, showNavigationToast = true, navigationToastProps, slideNavProps, keyboard = "window", "aria-label": label = "Slide deck" }: DeckProps) {
	const slides = React.Children.toArray(children);
	const deck = useDeckController(slides.length);
	const rootRef = React.useRef<HTMLDivElement>(null);

	// A focused control inside a slide (a jump button, a form) goes away when the slide
	// changes, and focus would fall back to <body>. Move it to the deck so an embedded
	// deck keeps answering the arrow keys.
	const hadFocusRef = React.useRef(false);
	React.useEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		const active = document.activeElement;
		const inOutgoingSlide = active instanceof Element && active.closest("[data-slide]") !== null;
		if (hadFocusRef.current && (inOutgoingSlide || !root.contains(active))) {
			root.focus({ preventScroll: true });
		}
	}, [deck.index]);
	useKeyboardNavigation({
		onNext: deck.next,
		onPrev: deck.prev,
		disabled: keyboard === false,
		scope: keyboard === "focus" ? "focus" : "window",
		containerRef: rootRef,
	});


	return (
		<DeckContext.Provider
			value={deck}
		>
			<div
				ref={rootRef}
				data-slot="deck"
				data-index={deck.index}
				data-step={Math.min(deck.step, deck.stepCount)}
				role="group"
				aria-roledescription="slide deck"
				aria-label={label}
				tabIndex={keyboard === "focus" ? 0 : -1}
				onFocusCapture={() => { hadFocusRef.current = true; }}
				onBlurCapture={(e) => {
					// A blur with nowhere to go is the focused element being removed, not the
					// user leaving the deck.
					if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) hadFocusRef.current = false;
				}}
				className={cn(
					"absolute inset-0 overflow-hidden touch-pan-y md:touch-none h-screen",
					"outline-none",
					keyboard === "focus" && "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50",
					className
				)}
			>

				<SlideNav {...slideNavProps} />
				<div className="absolute inset-0 overflow-y-auto md:overflow-hidden h-full">
					<AnimatePresence mode="wait">
						{slides[deck.index]}
					</AnimatePresence>
				</div>
				{showNavigationToast && <NavigationToast {...navigationToastProps} />}

			</div>

		</DeckContext.Provider>
	);
}

/** Like `useDeck`, but returns null outside a Deck instead of throwing. */
export function useOptionalDeck() {
	return React.useContext(DeckContext);
}

export function useDeck() {
	const ctx = React.useContext(DeckContext);
	if (!ctx) throw new Error("useDeck must be used inside Deck");
	return ctx;
}

