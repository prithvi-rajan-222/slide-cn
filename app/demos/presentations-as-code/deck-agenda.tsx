"use client";

import * as React from "react";

import {
	Agenda,
	AgendaItem,
	AgendaItemTitle,
} from "@/components/ui/slide-cn/agenda";

import { SLIDES } from "./sections";

const ITEMS = [
	{ slide: SLIDES.component, title: "A slide is a component" },
	{ slide: SLIDES.theme, title: "It wears your design system" },
	{ slide: SLIDES.audience, title: "It knows who is watching" },
	{ slide: SLIDES.liveData, title: "It reads live data" },
	{ slide: SLIDES.product, title: "It runs your product" },
	{ slide: SLIDES.sequence, title: "It ships like software" },
	{ slide: SLIDES.whiteboard, title: "It answers questions" },
];

/**
 * The outline of the deck. Shown once as the plan and once, ticked off, as the recap.
 * Each line jumps to its slide.
 */
export function DeckAgenda({
	done = false,
	...props
}: React.ComponentProps<typeof Agenda> & { done?: boolean }) {
	return (
		<Agenda {...props}>
			{ITEMS.map((item) => (
				<AgendaItem key={item.slide} slide={item.slide} state={done ? "done" : undefined}>
					<AgendaItemTitle>{item.title}</AgendaItemTitle>
				</AgendaItem>
			))}
		</Agenda>
	);
}
