import * as React from "react"

import { cn } from "@/lib/utils"

const FADE = "radial-gradient(ellipse at center, black 35%, transparent 90%)"

/**
 * DotPattern
 *
 * Slide background: a field of small dots in the foreground colour. Transparent
 * between the dots, so it can sit on its own or inside a gradient.
 *
 * ```tsx
 * <Slide background={<DotPattern />}>...</Slide>
 * <Slide background={<RadialGradient><DotPattern size={32} /></RadialGradient>}>...</Slide>
 * ```
 */
function DotPattern({
	size = 24,
	fade = true,
	className,
	style,
	...props
}: React.ComponentProps<"div"> & {
	/** Distance between dots in pixels. */
	size?: number
	/** Fade the pattern out towards the edges. */
	fade?: boolean
}) {
	const dot = "color-mix(in oklab, var(--foreground) 32%, transparent)"
	return (
		<div
			data-slot="dot-pattern"
			aria-hidden
			className={cn(
				"relative isolate grid size-full overflow-hidden *:col-start-1 *:row-start-1",
				className
			)}
			style={{
				backgroundImage: `radial-gradient(circle at center, ${dot} 1.25px, transparent 1.75px)`,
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

export { DotPattern }
