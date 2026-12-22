"use client"

import * as React from "react"
import { motion, AnimatePresence } from "motion/react"

import { cn } from "@/lib/utils"
import { useDeck } from "@/components/ui/slide-cn/deck"

/**
 * NavigationToast
 *
 * A one-off hint shown when a deck opens, telling the viewer how to move between
 * slides. `Deck` renders it by default (`showNavigationToast`). It goes away after
 * `duration`, on the first slide change, or when clicked.
 */

type NavigationToastProps = {
	/** Milliseconds before the toast hides itself. */
	duration?: number
	/** Message on screens with a keyboard. */
	desktopMessage?: string
	/** Message on small touch screens. */
	mobileMessage?: string
	/** Tooltip on the toast, which dismisses on click. */
	dismissLabel?: string
	className?: string
}

function NavigationToast({
	duration = 3000,
	desktopMessage = "Use arrow keys to navigate",
	mobileMessage = "Swipe left or right to navigate",
	dismissLabel = "Dismiss navigation hint",
	className,
}: NavigationToastProps) {
	const [visible, setVisible] = React.useState(true)
	const deck = useDeck()
	const initialIndex = React.useRef(deck.index)

	// Dismiss on navigation
	React.useEffect(() => {
		if (deck.index !== initialIndex.current) {
			setVisible(false)
		}
	}, [deck.index])

	// Auto-dismiss after duration
	React.useEffect(() => {
		const timer = setTimeout(() => setVisible(false), duration)
		return () => clearTimeout(timer)
	}, [duration])

	return (
		<AnimatePresence>
			{visible && (
				// Deliberately not focusable: it unmounts on click, and taking focus with it
				// would leave a keyboard="focus" deck unable to hear the arrow keys.
				<motion.div
					data-slot="navigation-toast"
					title={dismissLabel}
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: 10 }}
					transition={{ duration: 0.3, ease: "easeOut" }}
					onClick={() => setVisible(false)}
					className={cn(
						"cursor-pointer",
						"absolute bottom-20 left-1/2 z-50 -translate-x-1/2",
						"flex items-center gap-3 rounded-full px-5 py-3 whitespace-nowrap",
						"border border-foreground/10 bg-foreground/10 backdrop-blur-xl",
						"text-sm font-medium text-foreground/80 shadow-lg",
						className
					)}
				>
					{/* Which hint to show depends on the device, so it follows the screen, not the slide */}
					<span className="flex items-center gap-3 md:hidden">
						<SwipeIcon />
						<span>{mobileMessage}</span>
					</span>
					<span className="hidden items-center gap-3 md:flex">
						<span>{desktopMessage}</span>
						<span aria-hidden className="flex items-center gap-1.5">
							<KeyCap>&#8592;</KeyCap>
							<KeyCap>&#8594;</KeyCap>
						</span>
					</span>
				</motion.div>
			)}
		</AnimatePresence>
	)
}

function KeyCap({ children }: { children: React.ReactNode }) {
	return (
		<span className="inline-flex size-7 items-center justify-center rounded-md border border-foreground/15 bg-foreground/10 font-mono text-xs shadow-sm">
			{children}
		</span>
	)
}

function SwipeIcon() {
	return (
		<svg
			aria-hidden
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			className="opacity-70"
		>
			<path d="M5 12h14" />
			<path d="M2 12l3-3M2 12l3 3" />
			<path d="M22 12l-3-3M22 12l-3 3" />
		</svg>
	)
}

export { NavigationToast }
export type { NavigationToastProps }
