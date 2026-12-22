"use client";

// Shared by the agenda slide and the section divider.
import {
	Agenda,
	AgendaItem,
	AgendaItemDescription,
	AgendaItemMeta,
	AgendaItemTitle,
} from "@/components/ui/slide-cn/agenda";

// Placeholder data: replace before presenting.
// `slide` is the zero-based index in page.tsx. Update it when slides move.
const sections = [
	{ title: "The numbers", description: "Usage, speed and revenue", slide: 2, time: "5 min" },
	{ title: "Product", description: "What shipped this quarter", slide: 7, time: "8 min" },
	{ title: "Under the hood", description: "How a build is served", slide: 11, time: "7 min" },
	{ title: "What is next", description: "The scheduler rollout", slide: 14, time: "5 min" },
];

export function TalkAgenda({ current }: { current?: number }) {
	return (
		<Agenda size="lg" className="mx-auto w-full max-w-4xl">
			{sections.map((section, i) => (
				<AgendaItem
					key={section.title}
					slide={current === undefined ? undefined : section.slide}
					state={
						current === undefined
							? undefined
							: i < current
								? "done"
								: i === current
									? "current"
									: "upcoming"
					}
				>
					<AgendaItemTitle>{section.title}</AgendaItemTitle>
					<AgendaItemDescription>{section.description}</AgendaItemDescription>
					<AgendaItemMeta>{section.time}</AgendaItemMeta>
				</AgendaItem>
			))}
		</Agenda>
	);
}
