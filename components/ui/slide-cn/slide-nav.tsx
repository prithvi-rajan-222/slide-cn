"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { useDeck } from "@/components/ui/slide-cn/deck"
import { cn } from "@/lib/utils"

/**
 * SlideNav
 *
 * Previous and next buttons at the edges of the deck. `Deck` renders this for you.
 * A button appears while the mouse is within the edge zone on its side, or when it
 * has keyboard focus. Both are hidden on small screens, where swiping takes over.
 */

const EDGE = 96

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
	const anchorRef = React.useRef<HTMLDivElement>(null)
	const [edge, setEdge] = React.useState<"prev" | "next" | null>(null)

	// The zones never take pointer events, so they cannot block slide content. The
	// hover is worked out from the mouse position over the deck instead.
	React.useEffect(() => {
		const root = anchorRef.current?.closest<HTMLElement>("[data-slot='deck']")
		if (!root) return
		const onMove = (event: PointerEvent) => {
			if (event.pointerType !== "mouse") return
			const rect = root.getBoundingClientRect()
			const next =
				event.clientX - rect.left < EDGE
					? "prev"
					: rect.right - event.clientX < EDGE
						? "next"
						: null
			setEdge((current) => (current === next ? current : next))
		}
		const onLeave = () => setEdge(null)
		root.addEventListener("pointermove", onMove)
		root.addEventListener("pointerleave", onLeave)
		return () => {
			root.removeEventListener("pointermove", onMove)
			root.removeEventListener("pointerleave", onLeave)
		}
	}, [])

	const zone =
		"group pointer-events-none absolute inset-y-0 z-20 hidden w-24 items-center md:flex"
	// At either end the button is aria-disabled, not disabled: a disabled button
	// drops focus, and a keyboard="focus" deck would stop hearing the arrow keys.
	const button = cn(
		"pointer-events-none opacity-0 transition-opacity",
		"group-data-[active=true]:pointer-events-auto group-data-[active=true]:opacity-100",
		"focus-visible:pointer-events-auto focus-visible:opacity-100",
		"aria-disabled:cursor-not-allowed group-data-[active=true]:aria-disabled:opacity-40 focus-visible:aria-disabled:opacity-40"
	)

	return (
		<>
			<div
				ref={anchorRef}
				data-slot="slide-nav-prev"
				data-active={edge === "prev"}
				className={cn(zone, "left-0 justify-start pl-4")}
			>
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

			<div
				data-slot="slide-nav-next"
				data-active={edge === "next"}
				className={cn(zone, "right-0 justify-end pr-4")}
			>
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
