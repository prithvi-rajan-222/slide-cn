import * as React from "react"

import { cn } from "@/lib/utils"

// Themes define --background-2 and --background-3. Without a theme, fall back to
// tints of the base tokens so the background is never blank.
const BG_2 = "var(--background-2, color-mix(in oklab, var(--primary) 14%, var(--background)))"
const BG_3 = "var(--background-3, var(--muted))"
const GLOW =
	"color-mix(in oklab, var(--primary) calc(var(--slide-glow-opacity, 0.35) * 60%), transparent)"

/**
 * MeshGradient
 *
 * Slide background: soft pools of the theme's background tokens with a glow of the
 * primary colour. Static, pure CSS. Children are layered on top.
 *
 * ```tsx
 * <Slide background={<MeshGradient />}>...</Slide>
 * ```
 */
function MeshGradient({ className, style, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="mesh-gradient"
			aria-hidden
			className={cn(
				"relative isolate grid size-full overflow-hidden *:col-start-1 *:row-start-1",
				className
			)}
			style={{
				backgroundColor: "var(--background)",
				backgroundImage: [
					`radial-gradient(at 12% 18%, ${BG_2} 0, transparent 55%)`,
					`radial-gradient(at 88% 12%, ${BG_3} 0, transparent 50%)`,
					`radial-gradient(at 78% 88%, ${BG_2} 0, transparent 55%)`,
					`radial-gradient(at 15% 92%, ${BG_3} 0, transparent 50%)`,
					`radial-gradient(at 55% 45%, ${GLOW} 0, transparent 60%)`,
				].join(", "),
				...style,
			}}
			{...props}
		/>
	)
}

export { MeshGradient }
