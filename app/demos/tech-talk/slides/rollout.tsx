import { Callout } from "@/components/ui/slide-cn/callout";
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";

import { SYSTEM } from "../data";
import { Frame } from "../frame";

export function RolloutSlide() {
	return (
		<Frame
			heading="Three weeks behind a flag"
			lede="The old read path stayed in place until the new one had been boring for a fortnight."
			contentClassName="justify-center gap-8 @[88rem]/slide:gap-12"
		>
			<Timeline className="text-lg @[88rem]/slide:text-xl">
				<TimelineItem label="3 March">Shadow mode: both paths run, results compared, old one answers</TimelineItem>
				<TimelineItem label="5 March">One pod of {SYSTEM.pods} serves from the new path</TimelineItem>
				<TimelineItem label="10 March">A quarter of the pods</TimelineItem>
				<TimelineItem label="12 March">Every pod</TimelineItem>
				<TimelineItem label="26 March">Old path and the flag deleted</TimelineItem>
			</Timeline>
			<Callout title="The way back" className="max-w-[56rem] text-lg @[88rem]/slide:text-xl">
				One config push set <code className="font-mono">QUOTE_CACHE=legacy</code> and restored the old behaviour in
				under a minute. We rehearsed it twice and never needed it.
			</Callout>
		</Frame>
	);
}
