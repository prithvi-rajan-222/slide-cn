"use client";

import * as React from "react";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { SlideFooter } from "@/components/ui/slide-cn/slide-footer";
import { preloadWhiteboard } from "@/components/ui/slide-cn/whiteboard";

import { DeckStateProvider, useDeckState } from "./deck-state";
import { ContentBackground, CoverBackground } from "./parts";
import { THEME_CSS } from "./themes";
import { AgendaSlideContent } from "./slides/agenda";
import { AgentSlideContent } from "./slides/agent";
import { AudienceSlideContent } from "./slides/audience";
import { ComponentSlideContent } from "./slides/component";
import { LiveDataSlideContent } from "./slides/live-data";
import { ProductSlideContent } from "./slides/product";
import { ReviewSlideContent } from "./slides/review";
import { SequenceSlideContent } from "./slides/sequence";
import { StartSlideContent } from "./slides/start";
import { ThemeSlideContent } from "./slides/theme";
import { TitleSlideContent } from "./slides/title";
import { WhiteboardSlideContent } from "./slides/whiteboard";

const footer = <SlideFooter showBranding />;
const cover = <CoverBackground />;
const content = <ContentBackground />;

function ThemedDeck() {
	const { theme } = useDeckState();

	// Excalidraw is large. Fetch it as the deck opens, not when the whiteboard slide does.
	React.useEffect(() => preloadWhiteboard(), []);

	return (
		// The theme is this one attribute. themes.ts turns it into CSS variables for
		// everything inside, in the light or dark set that matches the site.
		<div data-deck-theme={theme} className="fixed inset-0 bg-background text-foreground">
			<style href="presentations-as-code-themes" precedence="default">
				{THEME_CSS}
			</style>
			{/* The order here must match SLIDES in sections.ts */}
			<Deck hash aria-label="Presentations as code">
				<Slide background={cover} footer={footer}>
					<TitleSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<AgendaSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<ComponentSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<ThemeSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<AudienceSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<LiveDataSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<ProductSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<SequenceSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<ReviewSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<AgentSlideContent />
				</Slide>
				<Slide background={content} footer={footer}>
					<WhiteboardSlideContent />
				</Slide>
				<Slide background={cover} footer={footer}>
					<StartSlideContent />
				</Slide>
			</Deck>
		</div>
	);
}

export function PresentationsAsCodeDeck() {
	return (
		<DeckStateProvider>
			<ThemedDeck />
		</DeckStateProvider>
	);
}
