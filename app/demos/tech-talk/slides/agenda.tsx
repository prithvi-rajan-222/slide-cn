import {
	Agenda,
	AgendaItem,
	AgendaItemDescription,
	AgendaItemMeta,
	AgendaItemTitle,
} from "@/components/ui/slide-cn/agenda";

import { SECTIONS, type SectionId } from "../data";
import { Frame } from "../frame";

/**
 * The outline. With no `current` it is the plan for the talk; with one it is a section
 * divider, and the same list shows what is done and what is next. Each row jumps to
 * its section.
 */
export function AgendaSlide({ current }: { current?: SectionId }) {
	const currentIndex = SECTIONS.findIndex((section) => section.id === current);
	const heading = current ? `Part ${currentIndex + 1} of ${SECTIONS.length}` : "Twenty minutes, four parts";

	return (
		<Frame heading={heading} contentClassName="justify-center">
			<Agenda size="lg" className="max-w-[62rem]">
				{SECTIONS.map((section, index) => (
					<AgendaItem
						key={section.id}
						slide={section.slide}
						state={
							current === undefined
								? undefined
								: index < currentIndex
									? "done"
									: index === currentIndex
										? "current"
										: "upcoming"
						}
					>
						<AgendaItemTitle>{section.title}</AgendaItemTitle>
						<AgendaItemDescription>{section.description}</AgendaItemDescription>
						<AgendaItemMeta>{section.minutes}</AgendaItemMeta>
					</AgendaItem>
				))}
			</Agenda>
		</Frame>
	);
}
