"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { Reveal } from "@/components/ui/slide-cn/reveal";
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

// Placeholder data: replace before presenting
const newTeams = { value: 312, change: "64%" };

// Placeholder data: replace before presenting
const regions = [
	{ region: "Americas", growth: 18 },
	{ region: "EMEA", growth: 22 },
	{ region: "APAC", growth: 61 },
	{ region: "LATAM", growth: 15 },
];

const growthConfig = {
	growth: { label: "Growth", color: "var(--chart-1)" },
} satisfies ChartConfig;

const rows = regions.map((row) => ({
	...row,
	fill: row.region === "APAC" ? "var(--color-growth)" : "var(--chart-muted)",
}));

export function GrowthSlide() {
	return (
		<HorizontalSplit ratio={0.35} className="gap-8 p-8 @3xl/slide:gap-12 @3xl/slide:p-12">
			<HorizontalSplitLeft className="flex flex-col justify-center">
				<Reveal label="Guess: new paying teams in Q3">
					<Stat size="lg">
						<StatLabel>New paying teams in Q3</StatLabel>
						<StatValue>
							<StatNumber value={newTeams.value} />
						</StatValue>
						<StatDescription>
							<StatDelta trend="up">{newTeams.change}</StatDelta> over Q2
						</StatDescription>
					</Stat>
				</Reveal>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="min-h-0">
				<SlideChart>
					<SlideChartHeader>
						<SlideChartTitle>APAC grew almost three times faster than any other region</SlideChartTitle>
						<SlideChartDescription>Growth in paying teams, Q3 over Q2, %</SlideChartDescription>
					</SlideChartHeader>
					<SlideChartContent config={growthConfig}>
						<BarChart accessibilityLayer data={rows}>
							<CartesianGrid vertical={false} />
							<XAxis dataKey="region" tickLine={false} axisLine={false} tickMargin={8} />
							<YAxis tickLine={false} axisLine={false} width="auto" />
							<ChartTooltip cursor={false} content={<ChartTooltipContent />} />
							<Bar dataKey="growth" radius={4} />
						</BarChart>
					</SlideChartContent>
					<SlideChartCaption>Source: placeholder billing data</SlideChartCaption>
				</SlideChart>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
