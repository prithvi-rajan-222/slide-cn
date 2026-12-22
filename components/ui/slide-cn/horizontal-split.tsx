import * as React from "react"

import { cn } from "@/lib/utils"

function clampRatio(ratio: number) {
	return Math.max(0.2, Math.min(0.8, ratio))
}

/**
 * HorizontalSplit
 *
 * Two panes side by side. `ratio` is the share of the width the left pane gets
 * (0.2 to 0.8). On a narrow slide the panes stack.
 *
 * ```tsx
 * <Slide>
 * 	<HorizontalSplit ratio={0.7}>
 * 		<HorizontalSplitLeft>Takes 70% of the width</HorizontalSplitLeft>
 * 		<HorizontalSplitRight>Takes the remaining 30%</HorizontalSplitRight>
 * 	</HorizontalSplit>
 * </Slide>
 * ```
 */
function HorizontalSplit({
	ratio = 0.5,
	className,
	style,
	...props
}: React.ComponentProps<"div"> & { ratio?: number }) {
	const left = clampRatio(ratio)
	return (
		<div
			data-slot="horizontal-split"
			className={cn(
				"grid h-full w-full min-w-0 grid-cols-1 items-center @2xl/slide:grid-cols-[minmax(0,var(--split-left))_minmax(0,var(--split-right))]",
				className
			)}
			style={
				{
					"--split-left": `${left}fr`,
					"--split-right": `${1 - left}fr`,
					...style,
				} as React.CSSProperties
			}
			{...props}
		/>
	)
}

function HorizontalSplitLeft({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="horizontal-split-left"
			className={cn("h-full w-full min-w-0", className)}
			{...props}
		/>
	)
}

function HorizontalSplitRight({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="horizontal-split-right"
			className={cn("h-full w-full min-w-0", className)}
			{...props}
		/>
	)
}

// Dot-notation aliases, kept so existing decks keep compiling. Prefer the flat exports.
HorizontalSplit.Left = HorizontalSplitLeft
HorizontalSplit.Right = HorizontalSplitRight

export { HorizontalSplit, HorizontalSplitLeft, HorizontalSplitRight }
