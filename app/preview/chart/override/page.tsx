"use client";

import { Bar, BarChart, XAxis } from "recharts";

import { type ChartConfig } from "@/components/ui/chart";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartDescription,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";

const data = [
	{ name: "A", value: 3 },
	{ name: "B", value: 5 },
];
const config = { value: { label: "Value", color: "var(--chart-1)" } } satisfies ChartConfig;

/** Checks that a plain className text size wins over the responsive defaults. */
export default function ChartOverridePreviewPage() {
	return (
		<div className="fixed inset-0">
			<Deck>
				<Slide>
					<div className="h-full w-full p-12">
						<SlideChart>
							<SlideChartHeader>
								<SlideChartTitle className="text-5xl">Title at text-5xl</SlideChartTitle>
								<SlideChartDescription className="text-sm">Description at text-sm</SlideChartDescription>
							</SlideChartHeader>
							<SlideChartContent config={config} className="text-xs">
								<BarChart accessibilityLayer data={data}>
									<XAxis dataKey="name" tickLine={false} axisLine={false} />
									<Bar dataKey="value" fill="var(--color-value)" radius={4} />
								</BarChart>
							</SlideChartContent>
							<SlideChartCaption className="text-3xl">Caption at text-3xl</SlideChartCaption>
						</SlideChart>
					</div>
				</Slide>
			</Deck>
		</div>
	);
}
