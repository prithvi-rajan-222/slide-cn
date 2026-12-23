"use client";

import { motion, useReducedMotion } from "motion/react";

import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideMeta,
	TitleSlideSubHeading,
} from "@/components/ui/slide-cn/title-slide";

import { TALK } from "../data";

// The talk in one line: a tail that spikes on a schedule, then stops.
// 1200 x 200 units. Five stampedes, then the fix at x = 800.
const SPIKES = [70, 220, 370, 520, 670];
const TRACE = (() => {
	const points: string[] = [];
	for (let x = 0; x <= 1200; x += 10) {
		const ripple = 168 + 5 * Math.sin(x * 0.07) + 3 * Math.sin(x * 0.19);
		const spike = SPIKES.find((at) => x === at || x === at + 10);
		const y = spike === undefined ? ripple : x === spike ? 18 + (spike % 3) * 9 : 96;
		points.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
	}
	return points.join(" ");
})();

export function TitleSlideContent() {
	const reducedMotion = useReducedMotion();

	return (
		<TitleSlide className="items-start gap-8 p-6 text-left @3xl/slide:gap-10 @3xl/slide:p-12 @[88rem]/slide:p-20">
			<div className="flex max-w-[58rem] flex-col gap-5">
				<TitleSlideHeading className="text-5xl font-semibold @3xl/slide:text-7xl @[88rem]/slide:text-[5.5rem]">
					{TALK.title}
				</TitleSlideHeading>
				<TitleSlideSubHeading className="max-w-[46rem] text-xl @3xl/slide:text-2xl @[88rem]/slide:text-3xl">
					{TALK.subtitle}
				</TitleSlideSubHeading>
			</div>

			<figure className="flex w-full flex-col gap-2">
				<svg
					viewBox="0 0 1200 200"
					preserveAspectRatio="none"
					className="h-24 w-full overflow-visible @3xl/slide:h-36 @[88rem]/slide:h-44"
					role="img"
					aria-label="A latency trace that spikes five times at even intervals, then stays flat"
				>
					<line x1="800" x2="800" y1="0" y2="200" stroke="var(--border)" strokeDasharray="5 7" vectorEffect="non-scaling-stroke" />
					<motion.path
						d={TRACE}
						fill="none"
						stroke="var(--primary)"
						strokeWidth={3}
						strokeLinejoin="round"
						vectorEffect="non-scaling-stroke"
						// The same first frame on the server and the client; reduced motion only
						// changes how long the draw takes.
						initial={{ pathLength: 0 }}
						animate={{ pathLength: 1 }}
						transition={reducedMotion ? { duration: 0 } : { duration: 2.2, ease: "linear", delay: 0.3 }}
					/>
				</svg>
				<figcaption className="grid grid-cols-[2fr_1fr] text-lg text-muted-foreground @[88rem]/slide:text-xl">
					<span>Slowest 1% of requests, January</span>
					<span>April</span>
				</figcaption>
			</figure>

			<TitleSlideMeta className="text-lg @[88rem]/slide:text-xl">
				{TALK.speaker}
				<br />
				{TALK.event}
			</TitleSlideMeta>
		</TitleSlide>
	);
}
