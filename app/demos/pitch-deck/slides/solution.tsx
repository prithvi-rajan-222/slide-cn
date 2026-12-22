import { Callout, CalloutDescription, CalloutTitle } from "@/components/ui/slide-cn/callout";
import { Step } from "@/components/ui/slide-cn/step";
import {
	VerticalSplit,
	VerticalSplitBottom,
	VerticalSplitTop,
} from "@/components/ui/slide-cn/vertical-split";
import { cn } from "@/lib/utils";

import { solution } from "../data";
import { PitchSlide } from "../parts/pitch-slide";
import { RunDot, RunDotStyles } from "../parts/test-dots";
import { display } from "../theme";

/** What happens to one flaky run at each stage. */
const pictures = [
	// Detect: one run in the row cannot make up its mind.
	(["pass", "pass", "flaky", "pass", "pass"] as const).map((status, i) => (
		<RunDot key={i} status={status} delay={3} className="w-5" />
	)),
	// Quarantine: it is set aside, and the row is clean.
	[
		...(["pass", "pass", "pass", "pass"] as const).map((status, i) => (
			<RunDot key={i} status={status} className="w-5" />
		)),
		<span key="gap" className="mx-2 h-6 w-px bg-foreground/30" />,
		<RunDot key="q" status="flaky" delay={6} className="w-5 opacity-60 ring-2 ring-foreground/40 ring-offset-2 ring-offset-background" />,
	],
	// Fix: it comes back passing.
	(["pass", "pass", "pass", "pass", "pass"] as const).map((status, i) => (
		<RunDot key={i} status={status} className={cn("w-5", i === 2 && "ring-2 ring-primary ring-offset-2 ring-offset-background")} />
	)),
];

export function SolutionSlideContent() {
	return (
		<PitchSlide headline={solution.headline}>
			<RunDotStyles />
			<VerticalSplit ratio={0.66} className="gap-8">
				<VerticalSplitTop>
					{/* A real sequence, so it is a numbered list. */}
					<ol className="grid h-full grid-cols-1 gap-8 @3xl/slide:grid-cols-3 @5xl/slide:gap-12">
						{solution.steps.map((step, i) => {
							const body = (
								<li className="flex h-full flex-col gap-4 border-t border-foreground/25 pt-5 @5xl/slide:gap-5 @5xl/slide:pt-6">
									<div aria-hidden className="flex h-8 items-center gap-2.5">
										{pictures[i]}
									</div>
									<h2 className={cn(display, "text-3xl @5xl/slide:text-[2.5rem]")}>
										<span className="text-muted-foreground">{i + 1}. </span>
										{step.title}
									</h2>
									<p className="max-w-[32ch] text-pretty text-foreground/80">{step.body}</p>
								</li>
							);
							return i === 0 ? (
								<div key={step.title} className="contents">{body}</div>
							) : (
								<Step key={step.title} asChild>
									{body}
								</Step>
							);
						})}
					</ol>
				</VerticalSplitTop>
				<VerticalSplitBottom className="flex items-end">
					<Step className="w-full">
						<Callout icon={null} className="max-w-[58rem] border-primary/35 bg-primary/10">
							<CalloutTitle>{solution.setup.title}</CalloutTitle>
							<CalloutDescription>{solution.setup.body}</CalloutDescription>
						</Callout>
					</Step>
				</VerticalSplitBottom>
			</VerticalSplit>
		</PitchSlide>
	);
}
