"use client"

import * as React from "react"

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
 *
 * The flip and the reduced-motion fade are both plain CSS (`motion-reduce:`), so the
 * server render and the first client render always agree.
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
	// "x" flips top to bottom (wide content), "y" flips left to right (tall content).
	const [axis, setAxis] = React.useState<"x" | "y">("x")
	const contentRef = React.useRef<HTMLDivElement>(null)

	// Follow the content's shape while hidden. Once revealed the axis is locked, so a
	// later resize cannot send the open content tumbling.
	React.useEffect(() => {
		const node = contentRef.current
		if (!node || revealed) return
		const observer = new ResizeObserver(([entry]) => {
			const { width, height } = entry.contentRect
			setAxis(width >= height ? "x" : "y")
		})
		observer.observe(node)
		return () => observer.disconnect()
	}, [revealed])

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

	return (
		<div
			data-slot="reveal"
			data-state={revealed ? "revealed" : "hidden"}
			data-axis={axis}
			className={cn("group/reveal min-w-0", className)}
			style={{ perspective: "1200px", ...style }}
			{...props}
		>
			<div
				data-slot="reveal-flipper"
				className={cn(
					"relative h-full transition-transform duration-[600ms] ease-in-out [transform-style:preserve-3d]",
					"group-data-[state=revealed]/reveal:group-data-[axis=x]/reveal:[transform:rotateX(180deg)]",
					"group-data-[state=revealed]/reveal:group-data-[axis=y]/reveal:[transform:rotateY(180deg)]",
					"motion-reduce:[transform:none]! motion-reduce:transition-none"
				)}
			>
				{/* Cover: absolute against the flipper so the content sets the size */}
				<button
					type="button"
					data-slot="reveal-cover"
					onClick={reveal}
					inert={revealed}
					aria-expanded={revealed}
					className={cn(
						"absolute inset-0 flex cursor-pointer items-center justify-center rounded-md border border-dashed border-foreground/20 bg-muted/40 px-4 font-medium text-foreground/70 outline-none backdrop-blur-sm select-none [backface-visibility:hidden]",
						// The size steps through a CSS variable, so it can be overridden from a parent.
						"text-[length:var(--reveal-label-size)] [--reveal-label-size:0.875rem] @3xl/slide:[--reveal-label-size:1rem] @5xl/slide:[--reveal-label-size:1.25rem]",
						"focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
						"motion-reduce:transition-opacity motion-reduce:duration-300 motion-reduce:group-data-[state=revealed]/reveal:opacity-0"
					)}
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
						"h-full w-full outline-none [backface-visibility:hidden]",
						"group-data-[axis=x]/reveal:[transform:rotateX(180deg)] group-data-[axis=y]/reveal:[transform:rotateY(180deg)]",
						"motion-reduce:[transform:none]! motion-reduce:transition-opacity motion-reduce:duration-300",
						"motion-reduce:opacity-0 motion-reduce:group-data-[state=revealed]/reveal:opacity-100"
					)}
				>
					{children}
				</div>
			</div>
		</div>
	)
}

export { Reveal }
export type { RevealProps }
