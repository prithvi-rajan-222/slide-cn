import { CheckIcon } from "lucide-react";

import { Callout, CalloutDescription, CalloutTitle } from "@/components/ui/slide-cn/callout";
import { Step } from "@/components/ui/slide-cn/step";
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";
import { cn } from "@/lib/utils";

import { roadmap } from "../data";
import { PitchSlide } from "../parts/pitch-slide";
import { display } from "../theme";

export function RoadmapSlideContent() {
	return (
		<PitchSlide headline={roadmap.headline} contentClassName="flex flex-col justify-between gap-10">
			<div className="flex flex-1 items-center">
				<Timeline className="@5xl/slide:text-[1.375rem]">
					{roadmap.milestones.map((milestone) => (
						<TimelineItem
							key={milestone.title}
							label={<span className={milestone.now ? "text-primary" : undefined}>{milestone.when}</span>}
							marker={milestone.now ? <CheckIcon aria-hidden /> : undefined}
						>
							<div className="flex flex-col items-start gap-1.5 @xl/timeline:items-center @xl/timeline:pt-2">
								<div className={cn(display, "text-[1.5em] leading-tight text-foreground")}>
									{milestone.title}
								</div>
								<p className="max-w-[22ch] text-pretty">{milestone.body}</p>
							</div>
						</TimelineItem>
					))}
				</Timeline>
			</div>
			<Step>
				<Callout icon={null} className="max-w-[58rem] border-primary/35 bg-primary/10">
					<CalloutTitle>{roadmap.thread.title}</CalloutTitle>
					<CalloutDescription>{roadmap.thread.body}</CalloutDescription>
				</Callout>
			</Step>
		</PitchSlide>
	);
}
