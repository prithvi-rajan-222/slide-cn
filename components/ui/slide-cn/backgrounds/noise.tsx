import * as React from "react"

import { cn } from "@/lib/utils"

const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
	'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>'
)}")`

/**
 * Noise
 *
 * A film-grain layer. Nest it inside another background to take the flatness off a
 * gradient. Strength follows the theme's `--slide-noise-opacity`; override it with
 * an opacity class.
 *
 * ```tsx
 * <Slide background={<MeshGradient><Noise /></MeshGradient>}>...</Slide>
 * ```
 */
function Noise({ className, style, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="noise"
			aria-hidden
			className={cn(
				"relative size-full opacity-[calc(var(--slide-noise-opacity,0.04)*4)] mix-blend-overlay",
				className
			)}
			style={{ backgroundImage: GRAIN, backgroundSize: "200px 200px", ...style }}
			{...props}
		/>
	)
}

export { Noise }
