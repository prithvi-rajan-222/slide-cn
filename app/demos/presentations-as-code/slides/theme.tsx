"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

import { type ChartConfig } from "@/components/ui/chart";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartDescription,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";
import { cn } from "@/lib/utils";

import { useDeckState } from "../deck-state";
import { Heading, Hint, Lede, frame } from "../parts";
import { THEMES } from "../themes";

const data = [
	{ quarter: "Q1", selfServe: 120, teams: 60, enterprise: 30 },
	{ quarter: "Q2", selfServe: 170, teams: 110, enterprise: 70 },
	{ quarter: "Q3", selfServe: 210, teams: 180, enterprise: 140 },
	{ quarter: "Q4", selfServe: 260, teams: 250, enterprise: 230 },
];

const config = {
	selfServe: { label: "Self-serve", color: "var(--chart-1)" },
	teams: { label: "Teams", color: "var(--chart-2)" },
	enterprise: { label: "Enterprise", color: "var(--chart-3)" },
} satisfies ChartConfig;

export function ThemeSlideContent() {
	const { theme, setTheme } = useDeckState();
	const current = THEMES.find((item) => item.id === theme) ?? THEMES[0];

	return (
		<HorizontalSplit ratio={0.48} className={frame}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-5 @5xl/slide:gap-6">
				<Heading>Rebrand the deck in one click.</Heading>
				<Lede>
					A theme is a handful of CSS variables. Swap them and every slide follows: type, cards,
					charts, backgrounds.
				</Lede>
				<div data-no-swipe className="grid grid-cols-2 gap-3 @5xl/slide:max-w-xl">
					{THEMES.map((item) => (
						<button
							key={item.id}
							type="button"
							aria-pressed={item.id === theme}
							onClick={() => setTheme(item.id)}
							// Each button carries its own theme scope, so it previews its own colours.
							data-deck-theme={item.id}
							className={cn(
								"flex min-h-14 items-center gap-3 rounded-xl border bg-background px-4 py-3 text-left text-lg font-medium text-foreground outline-none transition-shadow @5xl/slide:text-xl",
								"focus-visible:ring-[3px] focus-visible:ring-ring/50",
								"aria-pressed:ring-2 aria-pressed:ring-primary aria-pressed:ring-offset-2 aria-pressed:ring-offset-transparent"
							)}
						>
							<span aria-hidden className="flex shrink-0">
								<span className="size-5 rounded-full bg-primary" />
								<span className="-ml-1.5 size-5 rounded-full bg-[var(--chart-2)]" />
								<span className="-ml-1.5 size-5 rounded-full bg-[var(--chart-3)]" />
							</span>
							{item.title}
						</button>
					))}
				</div>
				<Hint>Pick one, then keep going. The rest of the deck stays in it.</Hint>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex min-h-72 flex-col justify-center">
				<div className="flex h-full max-h-[30rem] min-h-72 flex-col rounded-xl border bg-card p-5 @5xl/slide:p-8">
					<SlideChart>
						<SlideChartHeader>
							<SlideChartTitle>Same chart, {current.title} tokens</SlideChartTitle>
							<SlideChartDescription>New revenue by quarter, $k</SlideChartDescription>
						</SlideChartHeader>
						<SlideChartContent config={config}>
							<BarChart accessibilityLayer data={data}>
								<CartesianGrid vertical={false} />
								<XAxis dataKey="quarter" tickLine={false} axisLine={false} tickMargin={8} />
								<Bar dataKey="selfServe" fill="var(--color-selfServe)" radius={4} isAnimationActive={false} />
								<Bar dataKey="teams" fill="var(--color-teams)" radius={4} isAnimationActive={false} />
								<Bar dataKey="enterprise" fill="var(--color-enterprise)" radius={4} isAnimationActive={false} />
							</BarChart>
						</SlideChartContent>
						<SlideChartCaption>
							{current.registryName
								? `shadcn add @slide-cn/${current.registryName}`
								: "This deck's own theme, defined in themes.ts"}
						</SlideChartCaption>
					</SlideChart>
				</div>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
