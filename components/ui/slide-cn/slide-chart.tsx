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
 * - `var(--chart-muted)`, a quiet colour for the series you are not talking about
 *
 * Usage:
 * ```tsx
 * <SlideChart>
 * 	<SlideChartTitle>Enterprise caught up in Q4</SlideChartTitle>
 * 	<SlideChartContent config={config}>
 * 		<BarChart accessibilityLayer data={data}>...</BarChart>
 * 	</SlideChartContent>
 * 	<SlideChartCaption>Source: billing data, FY25</SlideChartCaption>
 * </SlideChart>
 * ```
 */

function SlideChart({ className, ...props }: React.ComponentProps<"figure">) {
	return (
		<figure
			data-slot="slide-chart"
			className={cn(
				"flex h-full min-h-0 w-full min-w-0 flex-col gap-3 @3xl/slide:gap-5",
				className
			)}
			{...props}
		/>
	)
}

function SlideChartTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="slide-chart-title"
			className={cn(
				"text-balance text-lg leading-tight font-semibold text-foreground @3xl/slide:text-2xl @5xl/slide:text-3xl",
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
				"-mt-2 text-sm text-muted-foreground @3xl/slide:-mt-3 @3xl/slide:text-lg @5xl/slide:text-xl",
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
				// Type that reads from the back of a room; ticks and legend inherit it
				"text-sm @3xl/slide:text-base @5xl/slide:text-xl",
				// shadcn's tooltip and legend swatches are sized in px; scale them with the type
				"[&_.recharts-tooltip-wrapper>div]:min-w-[11em] [&_.recharts-tooltip-wrapper>div]:gap-[0.5em] [&_.recharts-tooltip-wrapper_.justify-between]:gap-[1em] [&_.recharts-tooltip-wrapper>div]:px-[0.75em] [&_.recharts-tooltip-wrapper>div]:py-[0.5em] [&_.recharts-tooltip-wrapper>div]:text-[0.85em]",
				"[&_.recharts-legend-wrapper>div]:flex-wrap [&_.recharts-legend-wrapper>div]:gap-x-[1.5em] [&_.recharts-legend-wrapper>div]:gap-y-[0.25em] [&_.recharts-legend-wrapper>div>div]:gap-[0.45em] [&_.recharts-legend-wrapper>div>div>div]:size-[0.65em]",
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
				"text-xs text-muted-foreground @3xl/slide:text-sm @5xl/slide:text-base",
				className
			)}
			{...props}
		/>
	)
}

export {
	SlideChart,
	SlideChartTitle,
	SlideChartDescription,
	SlideChartContent,
	SlideChartCaption,
}
