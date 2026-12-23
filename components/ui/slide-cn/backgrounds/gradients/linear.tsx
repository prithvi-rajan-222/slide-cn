import * as React from "react"

import { cn } from "@/lib/utils"

// Themes define --background-2 and --background-3. Without a theme, fall back to
// tints of the base tokens so the background is never blank.
const BG_2 = "var(--background-2, color-mix(in oklab, var(--primary) 14%, var(--background)))"
const BG_3 = "var(--background-3, var(--muted))"

/**
 * LinearGradient
 *
 * Slide background: a diagonal gradient through the theme's three background tokens.
 * Children are layered on top, so patterns and noise can be nested inside.
 *
 * ```tsx
 * <Slide background={<LinearGradient />}>...</Slide>
 * ```
 */
function LinearGradient({ className, style, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="linear-gradient"
			aria-hidden
			className={cn(
				"relative isolate grid size-full overflow-hidden *:col-start-1 *:row-start-1",
				className
			)}
			style={{
				background: `linear-gradient(to bottom right, ${BG_2}, var(--background), ${BG_3})`,
				...style,
			}}
			{...props}
		/>
	)
}

export { LinearGradient }
