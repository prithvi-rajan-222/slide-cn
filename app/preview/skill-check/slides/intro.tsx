"use client";

import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideMeta,
	TitleSlideSubHeading,
} from "@/components/ui/slide-cn/title-slide";

export function IntroSlide() {
	return (
		<TitleSlide>
			<TitleSlideHeading className="text-7xl">Northwind Build: Q3 update</TitleSlideHeading>
			<TitleSlideSubHeading>What shipped, what we learned, what is next</TitleSlideSubHeading>
			{/* Placeholder data: replace before presenting */}
			<TitleSlideMeta>Jane Doe · Product and engineering all-hands · October 2026</TitleSlideMeta>
		</TitleSlide>
	);
}
