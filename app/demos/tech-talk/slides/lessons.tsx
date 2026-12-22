import { Gauge, Layers, Timer } from "lucide-react";

import { Callout } from "@/components/ui/slide-cn/callout";
import { Step } from "@/components/ui/slide-cn/step";

import { Frame } from "../frame";

export function LessonsSlide() {
	return (
		<Frame heading="What we would tell ourselves in January" contentClassName="justify-center gap-4 @[88rem]/slide:gap-6">
			<Callout icon={<Layers />} title="A cache changes the shape of your load, not only the amount" className="max-w-[64rem]">
				We planned for two rebuilds a minute. We got 720 in the same instant, twice a minute.
			</Callout>
			<Step>
				<Callout icon={<Gauge />} title="A percentile can move without anything getting better" className="max-w-[64rem]">
					Count the slow requests as well. Sixty stalled carts is sixty stalled carts at any TTL.
				</Callout>
			</Step>
			<Step>
				<Callout icon={<Timer />} title="Decide what a miss does before you decide the TTL" className="max-w-[64rem]">
					Who rebuilds, who waits, and what everyone else is served in the meantime.
				</Callout>
			</Step>
		</Frame>
	);
}
