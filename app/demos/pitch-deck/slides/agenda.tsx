import {
	Agenda,
	AgendaItem,
	AgendaItemDescription,
	AgendaItemMeta,
	AgendaItemTitle,
} from "@/components/ui/slide-cn/agenda";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { cn } from "@/lib/utils";

import { sections, slideIndex } from "../data";
import { bodySize, Headline, slidePadding } from "../parts/pitch-slide";

const totalMinutes = sections.reduce((sum, section) => sum + section.minutes, 0);

export function AgendaSlideContent() {
	return (
		<HorizontalSplit ratio={0.4} className={cn("gap-8 @5xl/slide:gap-16", slidePadding)}>
			<HorizontalSplitLeft className="flex h-auto flex-col gap-5 @xl/slide:h-full @xl/slide:justify-center">
				<Headline>{totalMinutes} minutes, then your questions.</Headline>
				<p className={cn(bodySize, "max-w-[34ch] text-pretty text-muted-foreground")}>
					Click any line to jump straight to it. This list comes back at the end, so we can return
					to whatever you want to press on.
				</p>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex h-auto flex-col @xl/slide:h-full @xl/slide:justify-center">
				<Agenda>
					{sections.map((section) => (
						<AgendaItem key={section.title} slide={slideIndex(section.slide)}>
							<AgendaItemTitle>{section.title}</AgendaItemTitle>
							<AgendaItemDescription>{section.description}</AgendaItemDescription>
							<AgendaItemMeta>{section.minutes} min</AgendaItemMeta>
						</AgendaItem>
					))}
				</Agenda>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
