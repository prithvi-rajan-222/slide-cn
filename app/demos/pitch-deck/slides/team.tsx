import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

import { team } from "../data";
import { PitchSlide } from "../parts/pitch-slide";
import { display } from "../theme";

export function TeamSlideContent() {
	return (
		<PitchSlide headline={team.headline} contentClassName="flex flex-col justify-between gap-8">
			<ul className="grid grid-cols-1 gap-8 @3xl/slide:grid-cols-3 @5xl/slide:gap-12">
				{team.people.map((person) => (
					<li key={person.name} className="flex flex-col gap-4 border-t border-foreground/25 pt-5 @5xl/slide:gap-5 @5xl/slide:pt-6">
						<Avatar className="size-14 @5xl/slide:size-20">
							<AvatarFallback className={cn(display, "bg-primary text-xl text-primary-foreground @5xl/slide:text-3xl")}>
								{person.initials}
							</AvatarFallback>
						</Avatar>
						<div className="flex flex-col gap-1">
							<h2 className={cn(display, "text-2xl @5xl/slide:text-4xl")}>{person.name}</h2>
							<div className="font-medium text-primary">{person.role}</div>
						</div>
						<p className="max-w-[34ch] text-pretty text-foreground/80">{person.past}</p>
					</li>
				))}
			</ul>
			<p className="text-muted-foreground">{team.note}</p>
		</PitchSlide>
	);
}
