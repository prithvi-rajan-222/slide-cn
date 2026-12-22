"use client";

import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideMeta,
	TitleSlideSubHeading,
} from "@/components/ui/slide-cn/title-slide";

import { useDeckState } from "../deck-state";

export function TitleSlideContent() {
	const { audience } = useDeckState();

	return (
		<TitleSlide className="min-h-full gap-6 @5xl/slide:gap-8">
			<TitleSlideHeading className="text-5xl @xl/slide:text-6xl @4xl/slide:text-8xl">
				This deck is an app.
			</TitleSlideHeading>
			<TitleSlideSubHeading className="max-w-[30em]">
				Slide-CN is a presentation framework for React. Every slide is a component, so it can do
				what your app can do.
			</TitleSlideSubHeading>
			<TitleSlideMeta className="max-w-full break-words">
				{audience ? (
					<>
						Prepared for <span className="font-semibold text-foreground">{audience}</span>
					</>
				) : (
					"Twelve slides. Each one does something a slide tool cannot."
				)}
			</TitleSlideMeta>
		</TitleSlide>
	);
}
