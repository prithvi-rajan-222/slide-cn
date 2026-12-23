"use client";

import { CartesianGrid, LabelList, Line, LineChart, XAxis, YAxis } from "recharts";

import { ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	SlideChart,
	SlideChartContent,
	SlideChartDescription,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";
import { Stat, StatLabel, StatNumber, StatValue } from "@/components/ui/slide-cn/stat";

import { LATENCY, SYSTEM } from "../data";
import { type } from "../frame";

// Three minutes of one pod, one point a second. The key expires every 30 s, and the
// rebuild queue takes about 1.4 s to drain, so each stampede spills into a second point.
const FIRST_EXPIRY = 14;
const seconds = Array.from({ length: 180 }, (_, second) => {
	const sinceExpiry = (second - FIRST_EXPIRY + SYSTEM.ttlSeconds) % SYSTEM.ttlSeconds;
	const wobble = Math.sin(second * 1.7) * 4 + Math.sin(second * 0.31) * 3;
	const tail =
		sinceExpiry === 0
			? LATENCY.worstSecond + Math.sin(second) * 45
			: sinceExpiry === 1
				? 610 + Math.sin(second) * 60
				: 78 + wobble;
	return {
		second,
		median: Math.round(LATENCY.p50 + wobble / 2),
		tail: Math.round(tail),
	};
});

const config = {
	tail: { label: "Slowest 1%", color: "var(--chart-1)" },
	median: { label: "Median", color: "var(--chart-muted)" },
} satisfies ChartConfig;

const clock = (second: number) => `${Math.floor(second / 60)}:${String(second % 60).padStart(2, "0")}`;

export function SymptomSlide() {
	return (
		<HorizontalSplit ratio={0.32} className={`gap-8 ${type.padding}`}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-8 @[88rem]/slide:gap-12">
				<h1 className={type.heading}>Most requests were fast. One in a hundred was not.</h1>
				<div className="flex flex-col gap-6 @[88rem]/slide:gap-8">
					<Stat size="lg">
						<StatLabel>median</StatLabel>
						<StatValue>
							<StatNumber value={LATENCY.p50} /> ms
						</StatValue>
					</Stat>
					<Stat size="lg">
						<StatLabel>p99 over a day</StatLabel>
						<StatValue className="text-primary">
							<StatNumber value={LATENCY.p99Before} /> ms
						</StatValue>
					</Stat>
				</div>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="h-80 @xl/slide:h-full @xl/slide:min-h-0">
				<SlideChart>
					<SlideChartHeader>
						<SlideChartTitle>Every 30 seconds, one second goes wrong</SlideChartTitle>
						<SlideChartDescription>quote-api latency on one pod, a point per second</SlideChartDescription>
					</SlideChartHeader>
					<SlideChartContent config={config}>
						<LineChart accessibilityLayer data={seconds} margin={{ left: 8, right: 60, top: 12 }}>
							<CartesianGrid vertical={false} />
							<XAxis
								dataKey="second"
								type="number"
								domain={[0, 179]}
								ticks={[0, 30, 60, 90, 120, 150]}
								tickFormatter={clock}
								tickLine={false}
								axisLine={false}
								tickMargin={8}
							/>
							<YAxis
								tickLine={false}
								axisLine={false}
								width="auto"
								domain={[0, 1500]}
								ticks={[0, 500, 1000, 1500]}
								unit=" ms"
							/>
							<ChartTooltip content={<ChartTooltipContent labelFormatter={() => "One second"} />} />
							<Line dataKey="median" type="linear" stroke="var(--color-median)" strokeWidth={3} dot={false} />
							<Line dataKey="tail" type="linear" stroke="var(--color-tail)" strokeWidth={3} dot={false}>
								<LabelList
									dataKey="second"
									position="right"
									offset={12}
									className="fill-foreground font-semibold"
									formatter={(second: unknown) => (second === 179 ? "p99" : "")}
								/>
							</Line>
						</LineChart>
					</SlideChartContent>
				</SlideChart>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
