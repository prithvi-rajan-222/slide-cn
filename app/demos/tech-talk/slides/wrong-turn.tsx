"use client";

import { Callout } from "@/components/ui/slide-cn/callout";
import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { Stat, StatGroup, StatLabel, StatValue } from "@/components/ui/slide-cn/stat";
import { Step } from "@/components/ui/slide-cn/step";
import { Whiteboard } from "@/components/ui/slide-cn/whiteboard";

import { LATENCY } from "../data";
import { CodeTitle, type } from "../frame";
import { stampedeSketch } from "../sketch";

const longerTtl = `const rules = await db.query(SQL, [region])
await redis.set(key, pack(rules), "EX", 300)
return rules`;

export function WrongTurnSlide() {
	return (
		<HorizontalSplit ratio={0.52} className={`gap-8 @[88rem]/slide:gap-12 ${type.padding}`}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-5 @[88rem]/slide:gap-7">
				<h1 className={type.heading}>The wrong turn: cache it for longer</h1>
				<CodeBlock title={<CodeTitle>cache.ts: 30 seconds became 300</CodeTitle>} language="typescript" code={longerTtl} highlightLines={[2]} />
				<StatGroup className="grid-cols-2">
					<Stat>
						<StatLabel>p99 the next morning</StatLabel>
						<StatValue>{LATENCY.p99LongTtl} ms</StatValue>
					</Stat>
					<Stat>
						<StatLabel>slowest second, unchanged</StatLabel>
						<StatValue className="text-primary">{(LATENCY.worstSecond / 1000).toFixed(1)} s</StatValue>
					</Stat>
				</StatGroup>
				<Step>
					<Callout variant="warning" title="We moved the percentile, not the problem" className="text-lg @[88rem]/slide:text-xl">
						The same 60 requests still stalled at every expiry. There were now ten times as many fast ones to
						hide them behind. And a price change took five minutes to reach checkout.
					</Callout>
				</Step>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex items-center justify-center @xl/slide:min-h-0">
				<Step className="flex size-full flex-col justify-center gap-3">
					<Whiteboard
						scene={stampedeSketch}
						theme="dark"
						aria-label="Sketch: when the key expires, 60 requests miss together. Each runs the same 450 ms query through a pool of 20 connections, so 40 wait in line."
					/>
					<p className="text-center text-lg text-muted-foreground">What we drew once we stopped looking at the p99</p>
				</Step>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
