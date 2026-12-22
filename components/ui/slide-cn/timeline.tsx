import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline
 *
 * Ordered steps joined by a line: a roadmap, a history, a process.
 *
 * - `orientation="horizontal"` (default) lays items in a row, and stacks them when the
 *   timeline itself is narrower than 42rem
 * - `orientation="vertical"` always stacks; `align="center"` alternates sides
 *
 * ```tsx
 * <Timeline>
 * 	<TimelineItem label="Q1">Shipped v1</TimelineItem>
 * 	<TimelineItem label="Q2" marker={<Rocket />}>Shipped v2</TimelineItem>
 * </Timeline>
 * ```
 *
 * Layout is plain CSS driven by `data-layout` on the root, so items need no props
 * from their parent and can be wrapped or mapped freely.
 */

type TimelineProps = React.ComponentProps<"div"> & {
	/** Layout direction. "horizontal" stacks when the timeline is narrow. */
	orientation?: "horizontal" | "vertical"
	/** Vertical only. "left" keeps content on one side, "center" alternates sides. */
	align?: "left" | "center"
}

function Timeline({
	orientation = "horizontal",
	align = "left",
	className,
	children,
	...props
}: TimelineProps) {
	const layout =
		orientation === "horizontal"
			? "horizontal"
			: align === "center"
				? "alternate"
				: "vertical"

	return (
		<div
			data-slot="timeline"
			data-orientation={orientation}
			data-align={align}
			data-layout={layout}
			className={cn("group/timeline @container/timeline w-full min-w-0", className)}
			{...props}
		>
			<ol
				data-slot="timeline-list"
				className="flex flex-col group-data-[layout=horizontal]/timeline:@2xl/timeline:flex-row"
			>
				{children}
			</ol>
		</div>
	)
}

type TimelineItemProps = Omit<React.ComponentProps<"li">, "children"> & {
	/** Date, step name, or any node shown next to the marker */
	label?: React.ReactNode
	/** Custom marker content (icon, number). Defaults to a filled dot. */
	marker?: React.ReactNode
	children?: React.ReactNode
	/** @deprecated No longer needed. Layout comes from the parent Timeline through CSS. */
	orientation?: "horizontal" | "vertical"
	/** @deprecated No longer needed. */
	align?: "left" | "center"
	/** @deprecated No longer needed. */
	index?: number
	/** @deprecated No longer needed. */
	isFirst?: boolean
	/** @deprecated No longer needed. */
	isLast?: boolean
}

function TimelineItem({
	label,
	marker,
	className,
	children,
	...rest
}: TimelineItemProps) {
	// The old parent-injected props are accepted and dropped, so decks written
	// against the previous API keep compiling and nothing leaks to the DOM.
	const props = { ...rest }
	delete props.orientation
	delete props.align
	delete props.index
	delete props.isFirst
	delete props.isLast

	return (
		<li
			data-slot="timeline-item"
			className={cn(
				"group/timeline-item grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1.5",
				"group-data-[layout=alternate]/timeline:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] group-data-[layout=alternate]/timeline:gap-x-6",
				"group-data-[layout=horizontal]/timeline:@2xl/timeline:flex-1 group-data-[layout=horizontal]/timeline:@2xl/timeline:content-start group-data-[layout=horizontal]/timeline:@2xl/timeline:grid-cols-1 group-data-[layout=horizontal]/timeline:@2xl/timeline:justify-items-center group-data-[layout=horizontal]/timeline:@2xl/timeline:gap-x-0 group-data-[layout=horizontal]/timeline:@2xl/timeline:gap-y-3",
				className
			)}
			{...props}
		>
			<div
				data-slot="timeline-indicator"
				aria-hidden
				className={cn(
					"col-start-1 row-span-2 row-start-1 flex flex-col items-center",
					// One custom marker widens every indicator, so dots and icons share an axis.
					"group-has-data-[marker=custom]/timeline:min-w-9",
					"group-data-[layout=alternate]/timeline:col-start-2",
					"group-data-[layout=horizontal]/timeline:@2xl/timeline:row-span-1 group-has-data-[marker=custom]/timeline:group-data-[layout=horizontal]/timeline:@2xl/timeline:min-h-9 group-data-[layout=horizontal]/timeline:@2xl/timeline:row-start-2 group-data-[layout=horizontal]/timeline:@2xl/timeline:w-full group-data-[layout=horizontal]/timeline:@2xl/timeline:flex-row"
				)}
			>
				<span className="hidden h-px flex-1 bg-border group-first/timeline-item:opacity-0 group-data-[layout=horizontal]/timeline:@2xl/timeline:block" />
				{marker ? (
					<span
						data-slot="timeline-marker"
						data-marker="custom"
						className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-primary/30 bg-background text-primary [&_svg]:size-4"
					>
						{marker}
					</span>
				) : (
					<span
						data-slot="timeline-marker"
						data-marker="dot"
						className="mt-1 size-3 shrink-0 rounded-full bg-primary ring-4 ring-background group-has-data-[marker=custom]/timeline:mt-3 group-data-[layout=horizontal]/timeline:@2xl/timeline:mt-0"
					/>
				)}
				<span className="mt-1 w-px flex-1 bg-border group-last/timeline-item:opacity-0 group-data-[layout=horizontal]/timeline:@2xl/timeline:mt-0 group-data-[layout=horizontal]/timeline:@2xl/timeline:h-px group-data-[layout=horizontal]/timeline:@2xl/timeline:w-auto" />
			</div>

			<div
				data-slot="timeline-label"
				className={cn(
					"col-start-2 row-start-1 text-base leading-none font-semibold text-foreground @3xl/slide:text-lg",
					"group-data-[layout=alternate]/timeline:group-odd/timeline-item:col-start-1 group-data-[layout=alternate]/timeline:group-odd/timeline-item:text-right group-data-[layout=alternate]/timeline:group-even/timeline-item:col-start-3",
					"group-data-[layout=horizontal]/timeline:@2xl/timeline:col-start-1 group-data-[layout=horizontal]/timeline:@2xl/timeline:flex group-data-[layout=horizontal]/timeline:@2xl/timeline:min-h-8 group-data-[layout=horizontal]/timeline:@2xl/timeline:items-end group-data-[layout=horizontal]/timeline:@2xl/timeline:pb-1 group-data-[layout=horizontal]/timeline:@2xl/timeline:text-center group-data-[layout=horizontal]/timeline:@2xl/timeline:leading-snug"
				)}
			>
				{label}
			</div>

			<div
				data-slot="timeline-content"
				className={cn(
					"col-start-2 row-start-2 pb-10 text-base leading-relaxed text-muted-foreground group-last/timeline-item:pb-0 @3xl/slide:text-lg",
					"group-data-[layout=alternate]/timeline:group-odd/timeline-item:col-start-1 group-data-[layout=alternate]/timeline:group-odd/timeline-item:text-right group-data-[layout=alternate]/timeline:group-even/timeline-item:col-start-3",
					"group-data-[layout=horizontal]/timeline:@2xl/timeline:col-start-1 group-data-[layout=horizontal]/timeline:@2xl/timeline:row-start-3 group-data-[layout=horizontal]/timeline:@2xl/timeline:max-w-[90%] group-data-[layout=horizontal]/timeline:@2xl/timeline:pb-0 group-data-[layout=horizontal]/timeline:@2xl/timeline:text-center"
				)}
			>
				{children}
			</div>
		</li>
	)
}

// Dot-notation alias, kept so existing decks keep compiling. Prefer the flat export.
Timeline.Item = TimelineItem

export { Timeline, TimelineItem }
export type { TimelineProps, TimelineItemProps }
