"use client";

import { useSlideSteps } from "@/components/ui/slide-cn/slide";
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";
import {
	VerticalSplit,
	VerticalSplitBottom,
	VerticalSplitTop,
} from "@/components/ui/slide-cn/vertical-split";

// Placeholder data: replace before presenting
const stages = [
	{ date: "Oct 6", share: "1%", audience: "Internal builds" },
	{ date: "Oct 20", share: "10%", audience: "Design partners" },
	{ date: "Nov 3", share: "50%", audience: "All Pro teams" },
	{ date: "Nov 17", share: "100%", audience: "Everyone" },
];

function RolloutStage() {
	const revealed = useSlideSteps(stages.length - 1); // 0 to 3
	const stage = stages[revealed];

	return (
		<p className="text-xl text-muted-foreground @3xl/slide:text-2xl @5xl/slide:text-3xl" aria-live="polite">
			<span className="mr-4 text-5xl font-bold text-primary tabular-nums @5xl/slide:text-7xl">{stage.share}</span>
			of builds from {stage.date}
		</p>
	);
}

export function RolloutSlide() {
	return (
		<VerticalSplit ratio={0.5} className="gap-8 p-8 @3xl/slide:p-12">
			<VerticalSplitTop className="flex flex-col justify-center gap-6">
				<h2 className="text-3xl font-bold @3xl/slide:text-4xl @5xl/slide:text-6xl">The new scheduler rolls out in four stages</h2>
				<RolloutStage />
			</VerticalSplitTop>
			<VerticalSplitBottom className="flex items-center">
				<Timeline>
					{stages.map((stage) => (
						<TimelineItem key={stage.date} label={stage.date}>
							{stage.audience}
						</TimelineItem>
					))}
				</Timeline>
			</VerticalSplitBottom>
		</VerticalSplit>
	);
}
