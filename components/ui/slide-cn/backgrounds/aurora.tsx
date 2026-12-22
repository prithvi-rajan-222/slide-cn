"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

// Themes define --background-2 and --background-3. Without a theme, fall back to
// tints of the base tokens so the background is never blank.
const BG_2 = "var(--background-2, color-mix(in oklab, var(--primary) 14%, var(--background)))"
const BG_3 = "var(--background-3, var(--muted))"
const GLOW =
	"color-mix(in oklab, var(--primary) calc(var(--slide-glow-opacity, 0.35) * 70%), transparent)"

const blobs = [
	{ color: BG_2, className: "-top-1/3 -left-1/4", x: ["0%", "30%", "0%"], y: ["0%", "20%", "0%"], duration: 18 },
	{ color: BG_3, className: "-right-1/4 -bottom-1/3", x: ["0%", "-25%", "0%"], y: ["0%", "-20%", "0%"], duration: 22 },
	{ color: GLOW, className: "top-0 left-0", x: ["-20%", "20%", "-20%"], y: ["10%", "-10%", "10%"], duration: 26 },
]

/**
 * Aurora
 *
 * Slide background: slow drifting blurs of the theme's background tokens and primary
 * colour. Animates `transform` only and stands still under reduced motion.
 * Children are layered on top.
 *
 * ```tsx
 * <Slide background={<Aurora />}>...</Slide>
 * ```
 */
function Aurora({ className, style, children, ...props }: React.ComponentProps<"div">) {
	const reduceMotion = useReducedMotion()

	return (
		<div
			data-slot="aurora"
			aria-hidden
			className={cn(
				"relative isolate grid size-full overflow-hidden *:col-start-1 *:row-start-1",
				className
			)}
			style={{ backgroundColor: "var(--background)", ...style }}
			{...props}
		>
			<div className="absolute inset-0 -z-10">
				{blobs.map((blob, i) => (
					<motion.div
						key={i}
						className={cn("absolute size-full rounded-full", blob.className)}
						// A radial fade gives the soft edge without a blur filter.
						style={{ background: `radial-gradient(closest-side, ${blob.color}, transparent)` }}
						initial={false}
						animate={reduceMotion ? undefined : { x: blob.x, y: blob.y }}
						transition={{ duration: blob.duration, repeat: Infinity, ease: "easeInOut" }}
					/>
				))}
			</div>
			{children}
		</div>
	)
}

export { Aurora }
