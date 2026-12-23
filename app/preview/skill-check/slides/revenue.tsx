"use client";

import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import {
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from "@/components/ui/chart";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartDescription,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";

// Placeholder data: replace before presenting
const revenue = [
	{ month: "Apr", selfServe: 210, enterprise: 90 },
	{ month: "May", selfServe: 225, enterprise: 120 },
	{ month: "Jun", selfServe: 240, enterprise: 160 },
	{ month: "Jul", selfServe: 250, enterprise: 215 },
	{ month: "Aug", selfServe: 262, enterprise: 270 },
	{ month: "Sep", selfServe: 275, enterprise: 340 },
];

const revenueConfig = {
	selfServe: { label: "Self-serve", color: "var(--chart-1)" },
	enterprise: { label: "Enterprise", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function RevenueSlide() {
	return (
		<div className="h-full w-full p-8 @3xl/slide:p-12">
			<SlideChart>
				<SlideChartHeader>
					<SlideChartTitle>Enterprise revenue passed self-serve in August</SlideChartTitle>
					<SlideChartDescription>Monthly recurring revenue, $k</SlideChartDescription>
				</SlideChartHeader>
				<SlideChartContent config={revenueConfig}>
					<LineChart accessibilityLayer data={revenue}>
						<CartesianGrid vertical={false} />
						<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
						<YAxis tickLine={false} axisLine={false} width="auto" />
						<ChartTooltip cursor={false} content={<ChartTooltipContent />} />
						<ChartLegend itemSorter={null} content={<ChartLegendContent />} />
						<Line dataKey="selfServe" type="monotone" stroke="var(--color-selfServe)" strokeWidth={4} dot={false} />
						<Line dataKey="enterprise" type="monotone" stroke="var(--color-enterprise)" strokeWidth={4} dot={false} />
					</LineChart>
				</SlideChartContent>
				<SlideChartCaption>Source: placeholder billing data, FY26</SlideChartCaption>
			</SlideChart>
		</div>
	);
}
