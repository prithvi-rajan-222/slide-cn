"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

/**
 * Reveal
 *
 * Hides its children behind a cover until the presenter activates it, then flips
 * the cover away. One way: once revealed it stays revealed.
 *
 * ```tsx
 * <Reveal label="Show the answer">
 * 	<p>42</p>
 * </Reveal>
 * ```
 *
 * - The cover is a real button: reachable with Tab, activated with Enter or Space
 * - While hidden, the children are `inert` and out of the accessibility tree
 * - Flips about the longer axis of the content; fades instead under reduced motion
 * - Not a security feature: the hidden content is in the DOM
 */

type RevealProps = Omit<React.ComponentProps<"div">, "onClick"> & {
	/** Text on the cover. */
	label?: React.ReactNode
	/** Start revealed. */
	defaultRevealed?: boolean
	/** Called once, when the content is revealed. */
	onReveal?: () => void
}

function Reveal({
	children,
	className,
	style,
	label = "Click to reveal",
	defaultRevealed = false,
	onReveal,
	...props
}: RevealProps) {
	const [revealed, setRevealed] = React.useState(defaultRevealed)
	// "X" flips top to bottom (wide content), "Y" flips left to right (tall content).
	const [axis, setAxis] = React.useState<"X" | "Y">("X")
	const contentRef = React.useRef<HTMLDivElement>(null)
	const reduceMotion = useReducedMotion()

	React.useEffect(() => {
		const node = contentRef.current
		if (!node) return
		const observer = new ResizeObserver(([entry]) => {
			const { width, height } = entry.contentRect
			setAxis(width >= height ? "X" : "Y")
		})
		observer.observe(node)
		return () => observer.disconnect()
	}, [])

	// The cover becomes inert once revealed. If it had focus, hand focus to the
	// content so it stays inside the slide and the deck keeps receiving arrow keys.
	const moveFocus = React.useRef(false)
	React.useEffect(() => {
		if (revealed && moveFocus.current) {
			moveFocus.current = false
			contentRef.current?.focus({ preventScroll: true })
		}
	}, [revealed])

	const reveal = (event: React.MouseEvent<HTMLButtonElement>) => {
		if (revealed) return
		moveFocus.current = document.activeElement === event.currentTarget
		setRevealed(true)
		onReveal?.()
	}

	const turn = revealed ? 180 : 0
	const faceTransform = reduceMotion
		? undefined
		: axis === "X"
			? "rotateX(180deg)"
			: "rotateY(180deg)"

	return (
		<div
			data-slot="reveal"
			data-state={revealed ? "revealed" : "hidden"}
			className={cn("min-w-0", className)}
			style={{ perspective: "1200px", ...style }}
			{...props}
		>
			<motion.div
				className="relative h-full"
				style={{ transformStyle: "preserve-3d" }}
				initial={false}
				animate={
					reduceMotion
						? { rotateX: 0, rotateY: 0 }
						: axis === "X"
							? { rotateX: turn, rotateY: 0 }
							: { rotateY: turn, rotateX: 0 }
				}
				transition={{ duration: 0.6, ease: "easeInOut" }}
			>
				{/* Cover: absolute against the wrapper so the content sets the size */}
				<button
					type="button"
					data-slot="reveal-cover"
					onClick={reveal}
					inert={revealed}
					aria-expanded={revealed}
					className={cn(
						"absolute inset-0 flex cursor-pointer items-center justify-center rounded-md border border-dashed border-foreground/20 bg-muted/40 px-4 text-sm font-medium text-foreground/70 outline-none backdrop-blur-sm select-none @3xl/slide:text-base",
						"focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
						reduceMotion && "transition-opacity duration-300",
						reduceMotion && revealed && "opacity-0"
					)}
					style={{ backfaceVisibility: "hidden" }}
				>
					{label}
				</button>

				{/* Content: in normal flow, starts facing away */}
				<div
					ref={contentRef}
					data-slot="reveal-content"
					tabIndex={-1}
					inert={!revealed}
					className={cn(
						"h-full w-full outline-none",
						reduceMotion && "transition-opacity duration-300",
						reduceMotion && !revealed && "opacity-0"
					)}
					style={{ backfaceVisibility: "hidden", transform: faceTransform }}
				>
					{children}
				</div>
			</motion.div>
		</div>
	)
}

export { Reveal }
export type { RevealProps }
