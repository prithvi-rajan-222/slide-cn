"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ChartContainer } from "@/components/ui/chart"

/**
 * SlideChart
 *
 * A frame that puts a shadcn chart on a slide. It does not draw anything itself:
 * you write Recharts inside `SlideChartContent`, exactly as you would inside
 * shadcn's `ChartContainer`.
 *
 * What it adds:
 * - The plot fills the room its parent gives it, instead of forcing 16:9
 * - Ticks, legend and tooltip scale with the slide (`@container/slide`)
 * - A headline above the plot and a source line below it, as a `figure`
 *   named by its title
 * - `var(--chart-muted)`, a quiet colour for the series you are not talking about
 *
 * Usage:
 * ```tsx
 * <SlideChart>
 * 	<SlideChartHeader>
 * 		<SlideChartTitle>Enterprise caught up in Q4</SlideChartTitle>
 * 		<SlideChartDescription>New revenue by quarter, $k</SlideChartDescription>
 * 	</SlideChartHeader>
 * 	<SlideChartContent config={config}>
 * 		<BarChart accessibilityLayer data={data}>...</BarChart>
 * 	</SlideChartContent>
 * 	<SlideChartCaption>Source: billing data, FY25</SlideChartCaption>
 * </SlideChart>
 * ```
 */

const SlideChartContext = React.createContext<{
	titleId: string
	setHasTitle: (hasTitle: boolean) => void
} | null>(null)

function SlideChart({
	className,
	"aria-label": ariaLabel,
	"aria-labelledby": ariaLabelledBy,
	...props
}: React.ComponentProps<"figure">) {
	const titleId = React.useId()
	const [hasTitle, setHasTitle] = React.useState(false)
	const context = React.useMemo(() => ({ titleId, setHasTitle }), [titleId])

	return (
		<SlideChartContext.Provider value={context}>
			<figure
				data-slot="slide-chart"
				// The title names the figure. With no title, pass aria-label yourself.
				aria-label={ariaLabel}
				aria-labelledby={ariaLabelledBy ?? (hasTitle && !ariaLabel ? titleId : undefined)}
				className={cn(
					// h-full on purpose: a chart has no intrinsic height, so it takes its parent's.
					// When the parent has no definite height this resolves to auto and the plot is 16:9.
					"flex h-full min-h-0 w-full min-w-0 flex-col gap-3 @3xl/slide:gap-5",
					className
				)}
				{...props}
			/>
		</SlideChartContext.Provider>
	)
}

function SlideChartHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="slide-chart-header"
			className={cn("flex flex-col gap-1 @3xl/slide:gap-2", className)}
			{...props}
		/>
	)
}

function SlideChartTitle({ className, id, ...props }: React.ComponentProps<"div">) {
	const context = React.useContext(SlideChartContext)
	const setHasTitle = context?.setHasTitle

	React.useEffect(() => {
		if (!setHasTitle || id) return
		setHasTitle(true)
		return () => setHasTitle(false)
	}, [setHasTitle, id])

	return (
		<div
			data-slot="slide-chart-title"
			id={id ?? context?.titleId}
			className={cn(
				"text-balance text-[length:var(--slide-chart-title-size)] leading-tight font-semibold text-foreground [--slide-chart-title-size:1.125rem] @3xl/slide:[--slide-chart-title-size:1.5rem] @5xl/slide:[--slide-chart-title-size:1.875rem]",
				className
			)}
			{...props}
		/>
	)
}

function SlideChartDescription({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="slide-chart-description"
			className={cn(
				"text-[length:var(--slide-chart-description-size)] leading-snug text-muted-foreground [--slide-chart-description-size:0.875rem] @3xl/slide:[--slide-chart-description-size:1.125rem] @5xl/slide:[--slide-chart-description-size:1.25rem]",
				className
			)}
			{...props}
		/>
	)
}

function SlideChartContent({
	className,
	...props
}: React.ComponentProps<typeof ChartContainer>) {
	return (
		<ChartContainer
			data-slot="slide-chart-content"
			className={cn(
				// Fill the parent when it has a height, fall back to 16:9 when it does not
				"aspect-video min-h-0 w-full min-w-0 flex-1",
				// Type that reads from the back of a room; ticks and legend inherit it.
				// Sized through a variable so a plain className size (text-base) overrides every step.
				"text-[length:var(--slide-chart-size)] [--slide-chart-size:0.875rem] @3xl/slide:[--slide-chart-size:1rem] @5xl/slide:[--slide-chart-size:1.25rem]",
				// shadcn's tooltip and legend are sized with text-xs and the spacing scale.
				// Re-point those two theme variables at the chart's font size, scoped to the
				// two Recharts wrappers, so its own utilities scale. If shadcn changes its markup the worst
				// case is its default sizes.
				"[&_.recharts-legend-wrapper]:[--spacing:0.3em] [&_.recharts-tooltip-wrapper]:[--spacing:0.3em] [&_.recharts-tooltip-wrapper]:[--text-xs:0.9em]",
				// Keep the tooltip's value clear of its label once the type is larger
				"[&_.recharts-tooltip-wrapper_.tabular-nums]:pl-[1em]",
				// Recharts 3 renamed the tick markup, so shadcn's tick colour no longer applies
				// and ticks fall back to a fixed #666. Point the new class at the theme.
				"[&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground",
				// A quiet colour for the series you are not talking about: fill="var(--chart-muted)"
				"[--chart-muted:color-mix(in_oklab,var(--foreground)_22%,transparent)]",
				className
			)}
			{...props}
		/>
	)
}

function SlideChartCaption({ className, ...props }: React.ComponentProps<"figcaption">) {
	return (
		<figcaption
			data-slot="slide-chart-caption"
			className={cn(
				"text-[length:var(--slide-chart-caption-size)] leading-snug text-muted-foreground [--slide-chart-caption-size:0.875rem] @3xl/slide:[--slide-chart-caption-size:1rem] @5xl/slide:[--slide-chart-caption-size:1.25rem]",
				className
			)}
			{...props}
		/>
	)
}

export {
	SlideChart,
	SlideChartHeader,
	SlideChartTitle,
	SlideChartDescription,
	SlideChartContent,
	SlideChartCaption,
}
