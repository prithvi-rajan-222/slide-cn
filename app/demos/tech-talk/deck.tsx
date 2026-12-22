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

// Shown in the presenter view only: press P.
const speakerNotes = [
	"Open with the chart, not the title. Ask who has shipped a cache that made things worse. Wait for hands.",
	"Twenty minutes. The wrong turn is the part people remember, so do not rush it.",
	"Build the picture one layer at a time. Stress the 20-connection pool: it matters later.",
	"Median 38 ms, p99 900 ms. Point at the spikes: exactly 30 seconds apart. Let someone say TTL.",
	"Part two. We reproduce it, then we fool ourselves.",
	"Let the terminal type. Read the p99 aloud. The conclusion in the callout is the mistake.",
	"We shipped a longer TTL and the dashboard went green. The slowest second did not move. Then show the sketch.",
	"Walk one request through, one hop per press. Pause on the pool: 20 of 20 busy.",
	"Part three: the fix is two small changes to one function.",
	"First press shows single-flight. Second press moves the highlight to serve-stale. Read line 4 aloud.",
	"Live. Press next to apply each fix. If the stampede does not show within 10 seconds, raise the load to 200.",
	"Three weeks, behind a flag. Mention the rollback rehearsal: it is why nobody was nervous.",
	"80 ms. Say that the TTL went back to 30 seconds: we did not buy this with staleness.",
	"One lesson per press. End on: a cache changes the shape of your load.",
	"Questions. Draw on the board if someone asks about the pool. Esc returns to the slides."
];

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
			<Deck hash aria-label="The cache that made us slower">
				<Slide background={background} footer={footer} notes={speakerNotes[0]}>
					<TitleSlideContent />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[1]}>
					<AgendaSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[2]}>
					<ArchitectureSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[3]}>
					<SymptomSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[4]}>
					<AgendaSlide current="investigation" />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[5]}>
					<InvestigationSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[6]}>
					<WrongTurnSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[7]}>
					<TraceSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[8]}>
					<AgendaSlide current="fix" />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[9]}>
					<FixSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[10]}>
					<LiveSimSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[11]}>
					<RolloutSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[12]}>
					<ResultsSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[13]}>
					<LessonsSlide />
				</Slide>
				<Slide background={background} footer={footer} notes={speakerNotes[14]}>
					<QuestionsSlide />
				</Slide>
			</Deck>
		</div>
	);
}
