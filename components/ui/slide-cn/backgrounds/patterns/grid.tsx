import * as React from "react"

import { cn } from "@/lib/utils"

const FADE = "radial-gradient(ellipse at center, black 35%, transparent 90%)"

/**
 * GridPattern
 *
 * Slide background: thin grid lines in the foreground colour. Transparent between
 * the lines, so it can sit on its own or inside a gradient.
 *
 * ```tsx
 * <Slide background={<GridPattern />}>...</Slide>
 * <Slide background={<LinearGradient><GridPattern size={64} /></LinearGradient>}>...</Slide>
 * ```
 */
function GridPattern({
	size = 48,
	fade = true,
	className,
	style,
	...props
}: React.ComponentProps<"div"> & {
	/** Cell size in pixels. */
	size?: number
	/** Fade the pattern out towards the edges. */
	fade?: boolean
}) {
	const line = "color-mix(in oklab, var(--foreground) 14%, transparent)"
	return (
		<div
			data-slot="grid-pattern"
			aria-hidden
			className={cn(
				"relative isolate grid size-full overflow-hidden *:col-start-1 *:row-start-1",
				className
			)}
			style={{
				backgroundImage: `linear-gradient(to right, ${line} 1px, transparent 1px), linear-gradient(to bottom, ${line} 1px, transparent 1px)`,
				backgroundSize: `${size}px ${size}px`,
				backgroundPosition: "center",
				maskImage: fade ? FADE : undefined,
				WebkitMaskImage: fade ? FADE : undefined,
				...style,
			}}
			{...props}
		/>
	)
}

export { GridPattern }
