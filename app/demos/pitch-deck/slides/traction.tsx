"use client";

import { Bar, BarChart, CartesianGrid, LabelList, ReferenceLine, XAxis, YAxis } from "recharts";

import { ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { useSlideSteps } from "@/components/ui/slide-cn/slide";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartDescription,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";
import {
	Stat,
	StatDelta,
	StatDescription,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";
import { cn } from "@/lib/utils";

import { arr, mrr, traction } from "../data";
import { slidePadding } from "../parts/pitch-slide";
import { display } from "../theme";

const config = {
	mrr: { label: "MRR, $k", color: "var(--chart-1)" },
} satisfies ChartConfig;

const launchIndex = mrr.findIndex((row) => row.month === traction.launchMonth);
const last = mrr[mrr.length - 1];

function GrowthChart() {
	// One step: the next key turns the chart from "here is the data" into the claim.
	const focused = useSlideSteps(1) > 0;

	// The emphasis pattern: bars you are talking about keep their colour, the rest go quiet.
	const rows = mrr.map((row, i) => ({
		...row,
		fill: focused && i < launchIndex ? "var(--chart-muted)" : "var(--color-mrr)",
	}));

	return (
		<SlideChart>
			<SlideChartHeader>
				<SlideChartTitle className={cn(display, "max-w-[26ch] @5xl/slide:text-4xl")}>
					{focused ? traction.titleAfter : traction.titleBefore}
				</SlideChartTitle>
				<SlideChartDescription>{traction.chartDescription}</SlideChartDescription>
			</SlideChartHeader>
			<SlideChartContent config={config}>
				<BarChart accessibilityLayer data={rows} margin={{ top: 36, right: 24 }} barCategoryGap="24%">
					<CartesianGrid vertical={false} />
					<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis tickLine={false} axisLine={false} width="auto" />
					<ChartTooltip cursor={false} content={<ChartTooltipContent />} />
					{focused && (
						<ReferenceLine
							x={traction.launchMonth}
							stroke="var(--foreground)"
							strokeOpacity={0.45}
							strokeDasharray="4 6"
							label={{
								value: traction.launchLabel,
								position: "insideTopRight",
								offset: 14,
								className: "fill-foreground font-semibold",
							}}
						/>
					)}
					<Bar dataKey="mrr" radius={4} isAnimationActive={false}>
						<LabelList
							dataKey="month"
							position="top"
							offset={12}
							className="fill-foreground font-semibold"
							formatter={(month: unknown) => (month === last.month ? `$${last.mrr}k` : "")}
						/>
					</Bar>
				</BarChart>
			</SlideChartContent>
			<SlideChartCaption>{traction.source}</SlideChartCaption>
		</SlideChart>
	);
}

export function TractionSlideContent() {
	return (
		<HorizontalSplit ratio={0.3} className={cn("gap-10 @5xl/slide:gap-16", slidePadding)}>
			<HorizontalSplitLeft className="flex h-auto flex-col justify-center gap-8 @xl/slide:h-full @5xl/slide:gap-10">
				<Stat size="lg">
					<StatLabel className="text-foreground">Annual run rate</StatLabel>
					<StatValue className={cn(display, "text-primary")}>
						<StatNumber
							value={arr}
							format={{ style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 0 }}
						/>
					</StatValue>
					<StatDescription>
						<StatDelta trend="up">16x</StatDelta> in twelve months
					</StatDescription>
				</Stat>
				<div className="grid grid-cols-2 gap-8 border-t border-foreground/25 pt-6 @5xl/slide:pt-8">
					<Stat>
						<StatLabel>Paying teams</StatLabel>
						<StatValue className={display}>
							<StatNumber value={traction.payingTeams} delay={0.2} />
						</StatValue>
						<StatDescription>{traction.churnedTeams} have left</StatDescription>
					</Stat>
					<Stat>
						<StatLabel>Net revenue retention</StatLabel>
						<StatValue className={display}>
							<StatNumber value={traction.netRevenueRetention} delay={0.4} />%
						</StatValue>
						<StatDescription>Teams add seats</StatDescription>
					</Stat>
				</div>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="h-80 min-h-0 @xl/slide:h-full">
				<GrowthChart />
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
