import * as React from "react"

import { cn } from "@/lib/utils"

// Themes define --background-2 and --background-3. Without a theme, fall back to
// tints of the base tokens so the background is never blank.
const BG_2 = "var(--background-2, color-mix(in oklab, var(--primary) 14%, var(--background)))"
const BG_3 = "var(--background-3, var(--muted))"
const GLOW =
	"color-mix(in oklab, var(--primary) calc(var(--slide-glow-opacity, 0.35) * 70%), transparent)"

// Transform-only keyframes, so the drift runs on the compositor. React hoists and
// de-duplicates the style tag, so many Aurora slides share one copy.
const KEYFRAMES = `
@keyframes slide-cn-aurora-a { 0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(30%, 20%, 0); } }
@keyframes slide-cn-aurora-b { 0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(-25%, -20%, 0); } }
@keyframes slide-cn-aurora-c { 0%, 100% { transform: translate3d(-20%, 10%, 0); } 50% { transform: translate3d(20%, -10%, 0); } }
`

const blobs = [
	{ color: BG_2, className: "-top-1/3 -left-1/4", animation: "slide-cn-aurora-a 18s ease-in-out infinite" },
	{ color: BG_3, className: "-right-1/4 -bottom-1/3", animation: "slide-cn-aurora-b 22s ease-in-out infinite" },
	{ color: GLOW, className: "top-0 left-0", animation: "slide-cn-aurora-c 26s ease-in-out infinite" },
]

/**
 * Aurora
 *
 * Slide background: slow drifting blurs of the theme's background tokens and primary
 * colour. Animates `transform` only, in CSS, and stands still under reduced motion.
 * Children are layered on top.
 *
 * ```tsx
 * <Slide background={<Aurora />}>...</Slide>
 * ```
 */
function Aurora({ className, style, children, ...props }: React.ComponentProps<"div">) {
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
			<style href="slide-cn-aurora" precedence="default">
				{KEYFRAMES}
			</style>
			<div className="absolute inset-0 -z-10">
				{blobs.map((blob, i) => (
					<div
						key={i}
						className={cn(
							"absolute size-full rounded-full will-change-transform motion-reduce:animate-none!",
							blob.className
						)}
						// A radial fade gives the soft edge without a blur filter.
						style={{
							background: `radial-gradient(closest-side, ${blob.color}, transparent)`,
							animation: blob.animation,
						}}
					/>
				))}
			</div>
			{children}
		</div>
	)
}

export { Aurora }
