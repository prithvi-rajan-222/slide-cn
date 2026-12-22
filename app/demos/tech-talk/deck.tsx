"use client";

import * as React from "react";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { SlideFooter } from "@/components/ui/slide-cn/slide-footer";
import { preloadWhiteboard } from "@/components/ui/slide-cn/whiteboard";

import { GraphPaper } from "./frame";
import { AgendaSlide } from "./slides/agenda";
import { ArchitectureSlide } from "./slides/architecture";
import { FixSlide } from "./slides/fix";
import { InvestigationSlide } from "./slides/investigation";
import { LessonsSlide } from "./slides/lessons";
import { LiveSimSlide } from "./slides/live-sim";
import { QuestionsSlide } from "./slides/questions";
import { ResultsSlide } from "./slides/results";
import { RolloutSlide } from "./slides/rollout";
import { SymptomSlide } from "./slides/symptom";
import { TitleSlideContent } from "./slides/title";
import { TraceSlide } from "./slides/trace";
import { WrongTurnSlide } from "./slides/wrong-turn";
import { deckTheme } from "./theme";

const background = <GraphPaper />;
const footer = <SlideFooter showBranding />;

/**
 * The talk. This file owns the deck and the order of the slides; each slide's content
 * is a component in `slides/`. If you move a slide, update `SLIDES` in `data.ts` so the
 * agenda still jumps to the right place.
 */
export function TechTalkDeck() {
	// Excalidraw is large. Fetch it while the title slide is up, not when the sketch is due.
	React.useEffect(() => preloadWhiteboard(), []);

	return (
		// `dark` plus a full token set: the deck keeps its own look in either site theme.
		<div className="dark fixed inset-0 bg-background text-foreground" style={deckTheme}>
			<Deck aria-label="The cache that made us slower">
				<Slide background={background} footer={footer}>
					<TitleSlideContent />
				</Slide>
				<Slide background={background} footer={footer}>
					<AgendaSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<ArchitectureSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<SymptomSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<AgendaSlide current="investigation" />
				</Slide>
				<Slide background={background} footer={footer}>
					<InvestigationSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<WrongTurnSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<TraceSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<AgendaSlide current="fix" />
				</Slide>
				<Slide background={background} footer={footer}>
					<FixSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<LiveSimSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<RolloutSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<ResultsSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<LessonsSlide />
				</Slide>
				<Slide background={background} footer={footer}>
					<QuestionsSlide />
				</Slide>
			</Deck>
		</div>
	);
}
