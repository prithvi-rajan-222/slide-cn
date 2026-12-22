"use client"

import { Button } from "@/components/ui/button"
import { useDeck } from "@/components/ui/slide-cn/deck"
import { cn } from "@/lib/utils"

/**
 * SlideNav
 *
 * Previous and next buttons at the edges of the deck. `Deck` renders this for you.
 * Each button appears when hovered or focused with the keyboard, and both are
 * hidden on small screens, where swiping takes over.
 */

type SlideNavProps = {
	/** Visible text of the previous button. */
	prevLabel?: React.ReactNode
	/** Visible text of the next button. */
	nextLabel?: React.ReactNode
	/** Accessible name of the previous button. */
	prevAriaLabel?: string
	/** Accessible name of the next button. */
	nextAriaLabel?: string
}

function SlideNav({
	prevLabel = "Prev",
	nextLabel = "Next",
	prevAriaLabel = "Previous slide",
	nextAriaLabel = "Next slide",
}: SlideNavProps) {
	const deck = useDeck()
	const atStart = deck.index === 0
	const atEnd = deck.index >= deck.total - 1

	// At either end the button is only aria-disabled: a truly disabled button would
	// drop focus, and a keyboard="focus" deck would stop hearing the arrow keys.
	// The zones sit above the slide but let clicks through. Only the buttons take
	// pointer events, so slide content near the edges stays usable.
	const zone =
		"pointer-events-none absolute inset-y-0 z-20 hidden w-24 items-center md:flex"
	const button =
		"pointer-events-auto opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100"

	return (
		<>
			<div data-slot="slide-nav-prev" className={cn(zone, "left-0 justify-start pl-4")}>
				<Button
					type="button"
					onClick={deck.prev}
					aria-disabled={atStart}
					aria-label={prevAriaLabel}
					className={button}
				>
					{prevLabel}
				</Button>
			</div>

			<div data-slot="slide-nav-next" className={cn(zone, "right-0 justify-end pr-4")}>
				<Button
					type="button"
					onClick={deck.next}
					aria-disabled={atEnd}
					aria-label={nextAriaLabel}
					className={button}
				>
					{nextLabel}
				</Button>
			</div>
		</>
	)
}

export { SlideNav }
export type { SlideNavProps }
