"use client";
import * as React from "react";
import type { useDeckController } from "@/components/ui/slide-cn/use-deck-controller";

export type DeckState = ReturnType<typeof useDeckController>;

export const DeckContext = React.createContext<DeckState | null>(null);

/** Like `useDeck`, but returns null outside a Deck instead of throwing. */
export function useOptionalDeck() {
	return React.useContext(DeckContext);
}

export function useDeck() {
	const ctx = React.useContext(DeckContext);
	if (!ctx) throw new Error("useDeck must be used inside Deck");
	return ctx;
}

const noop = () => {};

/**
 * A deck state that shows one slide at one step and ignores navigation. Used to draw a
 * slide that is not the live one: the "next slide" preview and the pages of a printout.
 */
export function frozenDeck(deck: DeckState, index: number, step: number): DeckState {
	return {
		...deck,
		index,
		step,
		stepCount: 0,
		static: true,
		next: noop,
		prev: noop,
		goTo: noop,
		setStep: noop,
		setStepCount: noop,
	};
}
