"use client";
import { useDeckController } from "@/components/ui/slide-cn/use-deck-controller";
import { useKeyboardNavigation } from "@/components/ui/slide-cn/use-keyboard-navigation";
import { NavigationToast } from "@/components/ui/slide-cn/navigation-toast";
import React from "react";
import { AnimatePresence } from "motion/react";
import { SlideNav } from "@/components/ui/slide-cn/slide-nav";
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

type NavigationToastProps = {
	duration?: number;
	desktopMessage?: string;
	mobileMessage?: string;
	className?: string;
};

type DeckProps = {
	children: React.ReactNode;
	className?: string;
	showNavigationToast?: boolean;
	navigationToastProps?: NavigationToastProps;
	keyboard?: "window" | "focus" | false;
};

export function Deck({ children, className, showNavigationToast = true, navigationToastProps, keyboard = "window" }: DeckProps) {
	const slides = React.Children.toArray(children);
	const deck = useDeckController(slides.length);
	const rootRef = React.useRef<HTMLDivElement>(null);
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
				tabIndex={keyboard === "focus" ? 0 : undefined}
				className={cn(
					"absolute inset-0 overflow-hidden touch-pan-y md:touch-none h-screen",
					keyboard === "focus" && "outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
					className
				)}
			>

				<SlideNav />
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

export function useDeck() {
	const ctx = React.useContext(DeckContext);
	if (!ctx) throw new Error("useDeck must be used inside Deck");
	return ctx;
}

