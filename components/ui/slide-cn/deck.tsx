"use client";
import { useDeckController } from "@/components/ui/slide-cn/use-deck-controller";
import { useKeyboardNavigation } from "@/components/ui/slide-cn/use-keyboard-navigation";
import { NavigationToast, type NavigationToastProps } from "@/components/ui/slide-cn/navigation-toast";
import React from "react";
import { flushSync } from "react-dom";
import { DeckContext, useDeck, useOptionalDeck } from "@/components/ui/slide-cn/deck-context";
import { PresenterView, PrintView } from "@/components/ui/slide-cn/deck-views";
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
 *
 * A full-screen deck (`keyboard="window"`) also gets:
 * - Presenter view: press P. A second window opens with the current slide, the next
 *   one, the notes you gave `<Slide notes>` and a timer. The two windows stay in step.
 * - Full screen: press F.
 * - PDF: open the page with `?print`, or print it. Every slide becomes one page.
 * - `hash`: keeps the slide in the URL (`#/3`, or `#/3/2` for a step) so a slide can
 *   be linked to and survives a reload.
 */



type Mode = "deck" | "presenter" | "print";

const subscribeToUrl = (onChange: () => void) => {
	window.addEventListener("popstate", onChange);
	return () => window.removeEventListener("popstate", onChange);
};
const modeFromUrl = (): Mode => {
	const params = new URLSearchParams(window.location.search);
	return params.has("presenter") ? "presenter" : params.has("print") ? "print" : "deck";
};
const serverMode = (): Mode => "deck";

// Typing, or keys held with a modifier, are not deck shortcuts.
const isShortcut = (e: KeyboardEvent) =>
	!e.defaultPrevented &&
	!e.metaKey && !e.ctrlKey && !e.altKey &&
	!(e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])"));

type DeckProps = {
	children: React.ReactNode;
	className?: string;
	showNavigationToast?: boolean;
	navigationToastProps?: NavigationToastProps;
	/** Labels for the previous / next buttons, for example to translate them. */
	slideNavProps?: SlideNavProps;
	keyboard?: "window" | "focus" | false;
	/** Keep the current slide in the URL hash, so it can be linked to and survives a reload. */
	hash?: boolean;
	/** Accessible name for the deck. */
	"aria-label"?: string;
};

export function Deck({ children, className, showNavigationToast = true, navigationToastProps, slideNavProps, keyboard = "window", hash = false, "aria-label": label = "Slide deck" }: DeckProps) {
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
	// Presenter view, printing and shortcuts belong to the deck that owns the page.
	const primary = keyboard === "window";
	const urlMode = React.useSyncExternalStore(subscribeToUrl, modeFromUrl, serverMode);
	const [printing, setPrinting] = React.useState(false);
	const mode: Mode = !primary ? "deck" : printing ? "print" : urlMode;

	React.useEffect(() => {
		if (!primary) return;
		// The print dialog takes its snapshot as soon as this handler returns.
		const before = () => flushSync(() => setPrinting(true));
		const after = () => setPrinting(false);
		window.addEventListener("beforeprint", before);
		window.addEventListener("afterprint", after);
		return () => {
			window.removeEventListener("beforeprint", before);
			window.removeEventListener("afterprint", after);
		};
	}, [primary]);

	// Slide in the URL hash: "#/3" is the third slide, "#/3/2" its second step.
	const { goTo, index, step: rawStep, stepCount } = deck;
	const shownStep = Math.min(rawStep, stepCount);
	React.useEffect(() => {
		if (!hash) return;
		const read = () => {
			const match = window.location.hash.match(/^#\/(\d+)(?:\/(\d+))?$/);
			if (match) goTo(Number(match[1]) - 1, match[2] ? Number(match[2]) : 0);
		};
		read();
		window.addEventListener("hashchange", read);
		return () => window.removeEventListener("hashchange", read);
	}, [hash, goTo]);
	const hashReadyRef = React.useRef(false);
	React.useEffect(() => {
		if (!hash) return;
		// Skip the first run: the hash that was in the URL has not been applied yet.
		if (!hashReadyRef.current) {
			hashReadyRef.current = true;
			return;
		}
		const next = `#/${index + 1}${shownStep > 0 ? `/${shownStep}` : ""}`;
		if (window.location.hash !== next) window.history.replaceState(window.history.state, "", next);
	}, [hash, index, shownStep]);

	// Keep the audience window and the presenter window on the same slide and step.
	const channelRef = React.useRef<BroadcastChannel | null>(null);
	const remoteRef = React.useRef<string | null>(null);
	const positionRef = React.useRef({ index, step: rawStep });
	React.useEffect(() => {
		positionRef.current = { index, step: rawStep };
	}, [index, rawStep]);
	React.useEffect(() => {
		if (!primary || typeof BroadcastChannel === "undefined") return;
		const channel = new BroadcastChannel(`slide-cn:${window.location.pathname}`);
		channelRef.current = channel;
		const send = () => {
			const { index: i, step: s } = positionRef.current;
			channel.postMessage({ type: "position", index: i, step: s >= Number.MAX_SAFE_INTEGER ? "all" : s });
		};
		channel.onmessage = (event) => {
			const message = event.data;
			if (message?.type === "hello") send();
			if (message?.type === "position" && typeof message.index === "number") {
				const step = message.step === "all" ? Infinity : Number(message.step) || 0;
				remoteRef.current = `${message.index}:${message.step}`;
				goTo(message.index, step);
			}
		};
		// A window that has just opened asks the others where they are.
		channel.postMessage({ type: "hello" });
		return () => {
			channel.close();
			channelRef.current = null;
		};
	}, [primary, goTo]);
	React.useEffect(() => {
		const step = rawStep >= Number.MAX_SAFE_INTEGER ? "all" : rawStep;
		// A position that came from the other window is not sent back to it.
		if (remoteRef.current === `${index}:${step}`) return;
		remoteRef.current = null;
		channelRef.current?.postMessage({ type: "position", index, step });
	}, [index, rawStep]);

	React.useEffect(() => {
		if (!primary || mode !== "deck") return;
		const onKey = (e: KeyboardEvent) => {
			if (!isShortcut(e) || e.repeat) return;
			if (e.key === "p" || e.key === "P") {
				const url = new URL(window.location.href);
				url.searchParams.set("presenter", "");
				url.hash = "";
				window.open(url, "slide-cn-presenter", "popup,width=1280,height=800");
			} else if (e.key === "f" || e.key === "F") {
				if (document.fullscreenElement) void document.exitFullscreen();
				else void rootRef.current?.requestFullscreen?.().catch(() => {});
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [primary, mode]);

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
				data-mode={mode === "deck" ? undefined : mode}
				className={cn(
					mode === "print"
						? "relative"
						: "absolute inset-0 overflow-hidden touch-pan-y md:touch-none h-screen",
					"outline-none",
					keyboard === "focus" && "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50",
					className
				)}
			>

				{mode === "print" ? (
					<PrintView slides={slides} deck={deck} rootRef={rootRef} />
				) : mode === "presenter" ? (
					<PresenterView slides={slides} deck={deck} />
				) : (
					<>
						<SlideNav {...slideNavProps} />
						<div className="absolute inset-0 overflow-y-auto md:overflow-hidden h-full">
							<AnimatePresence mode="wait">
								{slides[deck.index]}
							</AnimatePresence>
						</div>
						{showNavigationToast && <NavigationToast {...navigationToastProps} />}
					</>
				)}

			</div>

		</DeckContext.Provider>
	);
}

export { useDeck, useOptionalDeck };
