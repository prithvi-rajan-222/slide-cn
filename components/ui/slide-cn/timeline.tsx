import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Timeline
 *
 * Ordered steps joined by a line: a roadmap, a history, a process.
 *
 * - `orientation="horizontal"` (default) lays items in a row, and stacks them when the
 *   timeline itself is narrower than 36rem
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
 * from their parent and can be wrapped or mapped freely. In a row the items share
 * one grid (subgrid), so markers stay on one line even when a label wraps.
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
			className={cn(
				"group/timeline w-full min-w-0",
				// Type steps with the slide through a CSS variable, so "text-sm" on the root still wins.
				"text-[length:var(--timeline-size)] [--timeline-size:1rem] @3xl/slide:[--timeline-size:1.125rem] @5xl/slide:[--timeline-size:1.25rem]",
				className
			)}
			{...props}
		>
			{/*
			  The size container is this inner element, never the root: a size container has
			  no intrinsic width, so the min-width keeps the timeline from collapsing inside
			  w-fit, flex-row and auto-column parents.
			*/}
			<div data-slot="timeline-container" className="@container/timeline w-full min-w-56">
				<ol
					data-slot="timeline-list"
					className="flex flex-col group-data-[layout=horizontal]/timeline:@xl/timeline:grid group-data-[layout=horizontal]/timeline:@xl/timeline:grid-flow-col group-data-[layout=horizontal]/timeline:@xl/timeline:auto-cols-fr group-data-[layout=horizontal]/timeline:@xl/timeline:grid-rows-[auto_auto_auto]"
				>
					{children}
				</ol>
			</div>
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

	const hasLabel = label != null && label !== false && label !== ""

	return (
		<li
			data-slot="timeline-item"
			data-labeled={hasLabel}
			className={cn(
				"group/timeline-item grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-x-[1.25em]",
				"group-data-[layout=alternate]/timeline:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] group-data-[layout=alternate]/timeline:gap-x-[1.5em]",
				// In a row every item spans the list's three rows: label, marker, content.
				"group-data-[layout=horizontal]/timeline:@xl/timeline:row-span-3 group-data-[layout=horizontal]/timeline:@xl/timeline:grid-cols-1 group-data-[layout=horizontal]/timeline:@xl/timeline:grid-rows-subgrid group-data-[layout=horizontal]/timeline:@xl/timeline:justify-items-center group-data-[layout=horizontal]/timeline:@xl/timeline:gap-x-0 group-data-[layout=horizontal]/timeline:@xl/timeline:gap-y-[0.6em]",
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
					"group-data-[layout=horizontal]/timeline:@xl/timeline:row-span-1 group-data-[layout=horizontal]/timeline:@xl/timeline:row-start-2 group-data-[layout=horizontal]/timeline:@xl/timeline:w-full group-data-[layout=horizontal]/timeline:@xl/timeline:flex-row group-has-data-[marker=custom]/timeline:group-data-[layout=horizontal]/timeline:@xl/timeline:min-h-9"
				)}
			>
				<span className="hidden h-px flex-1 bg-border group-first/timeline-item:opacity-0 group-data-[layout=horizontal]/timeline:@xl/timeline:block" />
				{marker ? (
					<span
						data-slot="timeline-marker"
						data-marker="custom"
						className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-primary/30 bg-background text-base text-primary [&_svg]:size-4"
					>
						{marker}
					</span>
				) : (
					<span
						data-slot="timeline-marker"
						data-marker="dot"
						className="mt-[calc(0.625em-6px)] size-3 shrink-0 rounded-full bg-primary ring-4 ring-background group-has-data-[marker=custom]/timeline:mt-3 group-data-[labeled=false]/timeline-item:mt-[calc(0.8125em-6px)] group-data-[layout=horizontal]/timeline:@xl/timeline:mt-0"
					/>
				)}
				<span className="mt-1 w-px flex-1 bg-border group-last/timeline-item:opacity-0 group-data-[layout=horizontal]/timeline:@xl/timeline:mt-0 group-data-[layout=horizontal]/timeline:@xl/timeline:h-px group-data-[layout=horizontal]/timeline:@xl/timeline:w-auto" />
			</div>

			{hasLabel && (
				<div
					data-slot="timeline-label"
					className={cn(
						"col-start-2 row-start-1 pb-[0.3em] leading-tight font-semibold text-foreground",
						"group-data-[layout=alternate]/timeline:group-odd/timeline-item:col-start-1 group-data-[layout=alternate]/timeline:group-odd/timeline-item:text-right group-data-[layout=alternate]/timeline:group-even/timeline-item:col-start-3",
						"group-data-[layout=horizontal]/timeline:@xl/timeline:col-start-1 group-data-[layout=horizontal]/timeline:@xl/timeline:self-end group-data-[layout=horizontal]/timeline:@xl/timeline:px-[0.5em] group-data-[layout=horizontal]/timeline:@xl/timeline:pb-0 group-data-[layout=horizontal]/timeline:@xl/timeline:text-center group-data-[layout=horizontal]/timeline:@xl/timeline:leading-snug group-data-[layout=horizontal]/timeline:@xl/timeline:text-balance"
					)}
				>
					{label}
				</div>
			)}

			<div
				data-slot="timeline-content"
				className={cn(
					"col-start-2 row-start-2 pb-[2em] leading-relaxed text-muted-foreground group-last/timeline-item:pb-0",
					"group-data-[layout=alternate]/timeline:group-odd/timeline-item:col-start-1 group-data-[layout=alternate]/timeline:group-odd/timeline-item:text-right group-data-[layout=alternate]/timeline:group-even/timeline-item:col-start-3",
					"group-data-[layout=horizontal]/timeline:@xl/timeline:col-start-1 group-data-[layout=horizontal]/timeline:@xl/timeline:row-start-3 group-data-[layout=horizontal]/timeline:@xl/timeline:px-[0.5em] group-data-[layout=horizontal]/timeline:@xl/timeline:pb-0 group-data-[layout=horizontal]/timeline:@xl/timeline:text-center"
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
