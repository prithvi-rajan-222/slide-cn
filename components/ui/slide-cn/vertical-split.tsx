import * as React from "react"

import { cn } from "@/lib/utils"

function clampRatio(ratio: number) {
	return Math.max(0.2, Math.min(0.8, ratio))
}

/**
 * VerticalSplit
 *
 * Two panes stacked. `ratio` is the share of the height the top pane gets (0.2 to 0.8).
 *
 * ```tsx
 * <Slide>
 * 	<VerticalSplit ratio={0.7}>
 * 		<VerticalSplitTop>Takes 70% of the height</VerticalSplitTop>
 * 		<VerticalSplitBottom>Takes the remaining 30%</VerticalSplitBottom>
 * 	</VerticalSplit>
 * </Slide>
 * ```
 */
function VerticalSplit({
	ratio = 0.5,
	className,
	style,
	...props
}: React.ComponentProps<"div"> & { ratio?: number }) {
	const top = clampRatio(ratio)
	return (
		<div
			data-slot="vertical-split"
			className={cn("grid h-full w-full min-w-0", className)}
			style={{
				// Plain fr rows: the ratio holds while content fits, and a pane grows instead of
				// spilling over its neighbour when it does not.
				gridTemplateRows: `${top}fr ${1 - top}fr`,
				...style,
			}}
			{...props}
		/>
	)
}

function VerticalSplitTop({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="vertical-split-top"
			className={cn("h-full w-full min-h-0 min-w-0", className)}
			{...props}
		/>
	)
}

function VerticalSplitBottom({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="vertical-split-bottom"
			className={cn("h-full w-full min-h-0 min-w-0", className)}
			{...props}
		/>
	)
}

// Dot-notation aliases, kept so existing decks keep compiling. Prefer the flat exports.
VerticalSplit.Top = VerticalSplitTop
VerticalSplit.Bottom = VerticalSplitBottom

export { VerticalSplit, VerticalSplitTop, VerticalSplitBottom }
