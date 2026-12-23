"use client";

import { CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";

import { ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";
import { Stat, StatDelta, StatDescription, StatLabel, StatNumber, StatValue } from "@/components/ui/slide-cn/stat";

import { LATENCY } from "../data";
import { type } from "../frame";

// Fleet-wide p99 per day. A percentile does not improve in proportion: with a quarter
// of the pods fixed, more than 1% of requests were still slow, so the p99 barely moved.
const days = [
	{ day: "1 Mar", p99: 905, median: 38 },
	{ day: "2 Mar", p99: 893, median: 38 },
	{ day: "3 Mar", p99: 911, median: 39 },
	{ day: "4 Mar", p99: 898, median: 38 },
	{ day: "5 Mar", p99: 884, median: 38 },
	{ day: "6 Mar", p99: 879, median: 37 },
	{ day: "7 Mar", p99: 871, median: 38 },
	{ day: "8 Mar", p99: 876, median: 38 },
	{ day: "9 Mar", p99: 882, median: 38 },
	{ day: "10 Mar", p99: 742, median: 38 },
	{ day: "11 Mar", p99: 735, median: 38 },
	{ day: "12 Mar", p99: 84, median: 38 },
	{ day: "13 Mar", p99: 80, median: 37 },
	{ day: "14 Mar", p99: 79, median: 38 },
	{ day: "15 Mar", p99: 81, median: 38 },
	{ day: "16 Mar", p99: LATENCY.p99After, median: 38 },
];

const config = {
	p99: { label: "p99", color: "var(--chart-1)" },
	median: { label: "Median", color: "var(--chart-muted)" },
} satisfies ChartConfig;

export function ResultsSlide() {
	return (
		<HorizontalSplit ratio={0.36} className={`gap-8 ${type.padding}`}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-7 @[88rem]/slide:gap-10">
				<h1 className={type.heading}>The tail is gone</h1>
				<Stat size="lg">
					<StatLabel>p99, from {LATENCY.p99Before} ms</StatLabel>
					<StatValue className="text-primary">
						<StatNumber value={LATENCY.p99After} /> ms
					</StatValue>
					<StatDescription>
						<StatDelta trend="down" tone="positive">
							91%
						</StatDelta>{" "}
						with the TTL back at 30 s
					</StatDescription>
				</Stat>
				<div className="grid grid-cols-2 gap-6">
					<Stat>
						<StatLabel>p99.9, from {(LATENCY.p999Before / 1000).toFixed(1)} s</StatLabel>
						<StatValue>
							<StatNumber value={LATENCY.p999After} delay={0.2} /> ms
						</StatValue>
					</Stat>
					<Stat>
						<StatLabel>rebuild per expiry, from {LATENCY.missesPerExpiry}</StatLabel>
						<StatValue>
							<StatNumber value={1} delay={0.4} />
						</StatValue>
					</Stat>
				</div>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="h-80 @xl/slide:h-full @xl/slide:min-h-0">
				<SlideChart>
					<SlideChartHeader>
						<SlideChartTitle>Nothing moved until the last pod changed over</SlideChartTitle>
					</SlideChartHeader>
					<SlideChartContent config={config}>
						<LineChart accessibilityLayer data={days} margin={{ left: 8, right: 48, top: 36 }}>
							<CartesianGrid vertical={false} />
							<XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} interval={2} />
							<YAxis tickLine={false} axisLine={false} width="auto" domain={[0, 1000]} ticks={[0, 250, 500, 750, 1000]} unit=" ms" />
							<ChartTooltip content={<ChartTooltipContent />} />
							<ReferenceLine x="5 Mar" stroke="var(--border)" strokeDasharray="4 6" label={{ value: "1 pod", position: "top", className: "fill-muted-foreground" }} />
							<ReferenceLine x="10 Mar" stroke="var(--border)" strokeDasharray="4 6" label={{ value: "25%", position: "top", className: "fill-muted-foreground" }} />
							<ReferenceLine x="12 Mar" stroke="var(--border)" strokeDasharray="4 6" label={{ value: "all", position: "top", className: "fill-muted-foreground" }} />
							<Line dataKey="median" type="linear" stroke="var(--color-median)" strokeWidth={3} dot={false} />
							<Line dataKey="p99" type="stepAfter" stroke="var(--color-p99)" strokeWidth={4} dot={false} />
						</LineChart>
					</SlideChartContent>
					<SlideChartCaption>
						Fleet-wide p99 per day. With a quarter of the pods fixed, more than 1% of requests were still slow.
					</SlideChartCaption>
				</SlideChart>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
