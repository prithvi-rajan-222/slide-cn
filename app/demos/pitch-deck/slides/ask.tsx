import {
	Agenda,
	AgendaItem,
	AgendaItemTitle,
} from "@/components/ui/slide-cn/agenda";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	Stat,
	StatDescription,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";
import { cn } from "@/lib/utils";

import { ask, company, sections, slideIndex } from "../data";
import { bodySize, slidePadding } from "../parts/pitch-slide";
import { display } from "../theme";

export function AskSlideContent() {
	return (
		<HorizontalSplit ratio={0.6} className={cn("gap-10 @5xl/slide:gap-20", slidePadding)}>
			<HorizontalSplitLeft className={cn(bodySize, "flex h-auto flex-col justify-center gap-8 @xl/slide:h-full @5xl/slide:gap-12")}>
				<Stat size="xl">
					<StatLabel className="text-foreground">{ask.label}</StatLabel>
					<StatValue className={cn(display, "text-primary")}>
						$<StatNumber value={ask.amount} />M
					</StatValue>
					<StatDescription className="max-w-[34ch] text-foreground/80">{ask.outcome}</StatDescription>
				</Stat>

				{/* Use of funds: three shares of one bar. */}
				<div className="flex flex-col gap-3">
					<div aria-hidden className="flex h-3 gap-1">
						{ask.useOfFunds.map((item, i) => (
							<div
								key={item.label}
								className={cn("rounded-full", i === 0 ? "bg-primary" : "bg-foreground/30")}
								style={{ flexGrow: item.share }}
							/>
						))}
					</div>
					<dl className="flex flex-col gap-1 @xl/slide:flex-row">
						{ask.useOfFunds.map((item) => (
							<div
								key={item.label}
								className="flex min-w-0 flex-row-reverse justify-end gap-3 @xl/slide:basis-0 @xl/slide:flex-col-reverse @xl/slide:gap-0"
								style={{ flexGrow: item.share }}
							>
								<dt className="text-pretty text-muted-foreground">{item.label}</dt>
								<dd className="w-[4ch] font-semibold tabular-nums @xl/slide:w-auto">{item.share}%</dd>
							</div>
						))}
					</dl>
				</div>
			</HorizontalSplitLeft>

			<HorizontalSplitRight className="flex h-auto flex-col justify-center gap-5 @xl/slide:h-full">
				<p className={cn(bodySize, "px-[0.7em] font-medium")}>{ask.agendaTitle}</p>
				{/* The same list as slide two. Everything before this slide is done. */}
				<Agenda className={cn(bodySize, "[--agenda-secondary:0.85em]")}>
					{sections.map((section, i) => (
						<AgendaItem
							key={section.title}
							state={i === sections.length - 1 ? "current" : "done"}
							slide={slideIndex(section.slide)}
						>
							<AgendaItemTitle>{section.title}</AgendaItemTitle>
						</AgendaItem>
					))}
				</Agenda>
				<p className={cn(bodySize, "px-[0.7em] text-muted-foreground")}>{company.contact}</p>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
