import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideMeta,
	TitleSlideSubHeading,
} from "@/components/ui/slide-cn/title-slide";
import { cn } from "@/lib/utils";

import { company } from "../data";
import { BrindleMark } from "../parts/logos";
import { slidePadding } from "../parts/pitch-slide";
import { RunField } from "../parts/test-dots";
import { display } from "../theme";

export function TitleSlideContent() {
	return (
		<TitleSlide className={cn("items-stretch justify-between gap-10 p-0 text-left", slidePadding)}>
			<div className="flex items-center gap-3 text-xl font-semibold tracking-tight @5xl/slide:text-2xl">
				<BrindleMark className="size-7 @5xl/slide:size-8" />
				{company.name}
			</div>

			<div className="flex flex-col gap-5 @5xl/slide:gap-7">
				<TitleSlideHeading
					className={cn(
						display,
						"text-[length:var(--pitch-title)] leading-[0.98] [--pitch-title:3.25rem] @3xl/slide:[--pitch-title:5rem] @5xl/slide:[--pitch-title:7rem] @[88rem]/slide:[--pitch-title:8.5rem]"
					)}
				>
					{company.tagline}
				</TitleSlideHeading>
				<TitleSlideSubHeading className="max-w-[46ch] text-pretty text-foreground/80">
					{company.pitch}
				</TitleSlideSubHeading>
			</div>

			<div className="flex flex-col gap-4 @5xl/slide:gap-5">
				{/* Two rows of runs. A phone shows fewer, larger dots. */}
				<RunField
					count={120}
					className="[--run-columns:20] [--run-gap:0.35rem] *:nth-[n+41]:hidden @3xl/slide:[--run-columns:40] @3xl/slide:*:nth-[n+41]:block @3xl/slide:*:nth-[n+81]:hidden @5xl/slide:[--run-columns:60] @5xl/slide:[--run-gap:0.5rem] @5xl/slide:*:nth-[n+81]:block"
				/>
				<div className="flex flex-col justify-between gap-2 @3xl/slide:flex-row @3xl/slide:items-baseline @3xl/slide:gap-8">
					<TitleSlideMeta className="text-foreground/75">
						Every dot is a CI run on one team&apos;s main branch. The ones that blink failed, then
						passed on retry.
					</TitleSlideMeta>
					<TitleSlideMeta className="shrink-0 text-foreground/75">
						{company.round}. {company.presenters}.
					</TitleSlideMeta>
				</div>
			</div>
		</TitleSlide>
	);
}
