"use client";

import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";

import { DeckAgenda } from "../deck-agenda";
import { Heading, Hint, Lede, frame } from "../parts";

export function AgendaSlideContent() {
	return (
		<HorizontalSplit ratio={0.45} className={frame}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-5">
				<Heading>What a slide can do once it is a component</Heading>
				<Lede>Seven things, each shown on the slide itself.</Lede>
				<Hint>Click a line to jump there. This list is a component too.</Hint>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center">
				<DeckAgenda aria-label="What this deck covers" />
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
