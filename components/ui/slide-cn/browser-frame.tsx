import * as React from "react"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * BrowserFrame
 *
 * Browser chrome around anything: a screenshot, a live React component or an
 * `<iframe>`. The content is ordinary children, so a real, working component
 * can run inside the frame during a talk.
 *
 * - The frame is as wide as its parent and never taller than it
 *   (`max-h-full`). Add `className="h-full"` to make it fill the space.
 * - `BrowserFrameContent` takes the height that is left and scrolls when its
 *   children are taller. Pass `ratio` to lock the page area to an aspect ratio.
 *
 * Usage:
 * ```tsx
 * <BrowserFrame>
 * 	<BrowserFrameBar>
 * 		<BrowserFrameUrl>slide-cn.com</BrowserFrameUrl>
 * 	</BrowserFrameBar>
 * 	<BrowserFrameContent ratio={16 / 9}>
 * 		<img src="/screenshot.png" alt="The dashboard" />
 * 	</BrowserFrameContent>
 * </BrowserFrame>
 * ```
 */

function BrowserFrame({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="browser-frame"
			className={cn(
				"isolate flex max-h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-left text-card-foreground shadow-xl",
				className
			)}
			{...props}
		/>
	)
}

const browserFrameDotVariants = cva("size-2.5 rounded-full @5xl/slide:size-3", {
	variants: {
		tone: {
			close: "bg-red-400",
			minimize: "bg-yellow-400",
			zoom: "bg-green-400",
		},
	},
})

function BrowserFrameBar({ className, children, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="browser-frame-bar"
			className={cn(
				"grid shrink-0 grid-cols-[1fr_minmax(0,3fr)_1fr] items-center gap-3 border-b bg-muted/50 px-4 py-2 @5xl/slide:py-2.5",
				className
			)}
			{...props}
		>
			<div aria-hidden className="col-start-1 flex items-center gap-1.5 @5xl/slide:gap-2">
				<span className={browserFrameDotVariants({ tone: "close" })} />
				<span className={browserFrameDotVariants({ tone: "minimize" })} />
				<span className={browserFrameDotVariants({ tone: "zoom" })} />
			</div>
			{children}
		</div>
	)
}

function BrowserFrameUrl({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="browser-frame-url"
			className={cn(
				"col-start-2 flex w-full max-w-xl items-center justify-center gap-2 justify-self-center truncate rounded-md border bg-background px-3 py-1 text-xs text-muted-foreground @3xl/slide:text-sm @6xl/slide:py-1.5 @6xl/slide:text-base [&_svg]:size-[1em] [&_svg]:shrink-0",
				className
			)}
			{...props}
		/>
	)
}

type BrowserFrameContentProps = React.ComponentProps<"div"> & {
	/** Width divided by height of the page area, for example `16 / 9`. Without it the content takes the height that is left. */
	ratio?: number
}

function BrowserFrameContent({ className, ratio, style, ...props }: BrowserFrameContentProps) {
	return (
		<div
			data-slot="browser-frame-content"
			data-ratio={ratio ? "" : undefined}
			className={cn(
				"relative min-h-0 flex-1 overflow-auto bg-background text-foreground",
				// Direct media children fill the page area without extra classes.
				"[&>iframe]:block [&>iframe]:size-full [&>iframe]:border-0 [&>img]:block [&>img]:w-full [&>video]:block [&>video]:w-full",
				"data-ratio:flex-initial data-ratio:[&>img]:h-full data-ratio:[&>img]:object-cover data-ratio:[&>img]:object-top data-ratio:[&>video]:h-full data-ratio:[&>video]:object-cover",
				className
			)}
			style={ratio ? { aspectRatio: ratio, ...style } : style}
			{...props}
		/>
	)
}

export { BrowserFrame, BrowserFrameBar, BrowserFrameUrl, BrowserFrameContent }
