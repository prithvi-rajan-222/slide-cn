import { Callout, CalloutDescription, CalloutTitle } from "@/components/ui/slide-cn/callout";
import {
	Stat,
	StatDescription,
	StatGroup,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";
import { Step } from "@/components/ui/slide-cn/step";
import { cn } from "@/lib/utils";

import { problem } from "../data";
import { PitchSlide } from "../parts/pitch-slide";
import { display } from "../theme";

export function ProblemSlideContent() {
	return (
		<PitchSlide headline={problem.headline} contentClassName="flex flex-col justify-between gap-8">
			{/* Each press of the next key adds one number, then the consequence. */}
			<StatGroup className="@3xl/slide:grid-cols-3">
				{problem.stats.map((stat, i) => {
					const body = (
						<Stat size="lg" className="border-t border-foreground/25 pt-5 @5xl/slide:pt-6">
							<StatLabel className="text-foreground">{stat.label}</StatLabel>
							<StatValue className={cn(display, "text-primary")}>
								{stat.prefix}
								<StatNumber value={stat.value} format={stat.format} />
								{stat.suffix}
							</StatValue>
							<StatDescription className="max-w-[30ch]">{stat.description}</StatDescription>
						</Stat>
					);
					// The first number is on the slide when it opens.
					return i === 0 ? <div key={stat.label}>{body}</div> : <Step key={stat.label}>{body}</Step>;
				})}
			</StatGroup>

			<div className="flex flex-col gap-4">
				<Step>
					<Callout icon={null} className="max-w-[58rem] border-primary/35 bg-primary/10">
						<CalloutTitle>{problem.consequence.title}</CalloutTitle>
						<CalloutDescription>{problem.consequence.body}</CalloutDescription>
					</Callout>
				</Step>
				<p className="text-base text-muted-foreground @5xl/slide:text-lg">{problem.source}</p>
			</div>
		</PitchSlide>
	);
}
