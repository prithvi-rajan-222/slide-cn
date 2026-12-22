"use client";

import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	Quote,
	QuoteAuthor,
	QuoteContent,
	QuoteMark,
	QuoteName,
	QuoteRole,
} from "@/components/ui/slide-cn/quote";
import { SlideImage, SlideImageCaption, SlideImageImage } from "@/components/ui/slide-cn/slide-image";

// Placeholder data: replace before presenting
const principle = {
	text: "If a build is slow, treat it as an outage.",
	name: "Jane Doe",
	role: "VP Engineering, Northwind",
};

export function VoiceSlide() {
	return (
		<HorizontalSplit ratio={0.5} className="gap-8 p-8 @3xl/slide:gap-12 @3xl/slide:p-12">
			<HorizontalSplitLeft className="flex min-h-0">
				<SlideImage className="h-full w-full">
					{/* Placeholder image: replace before presenting */}
					<SlideImageImage src="/Wallpaper.jpg" alt="Placeholder photo for the engineering offsite" fillContainer objectFit="cover" />
					<SlideImageCaption>Engineering offsite, September (placeholder photo)</SlideImageCaption>
				</SlideImage>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center">
				<Quote>
					<QuoteMark />
					<QuoteContent>{principle.text}</QuoteContent>
					<QuoteAuthor>
						<QuoteName>{principle.name}</QuoteName>
						<QuoteRole>{principle.role}</QuoteRole>
					</QuoteAuthor>
				</Quote>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
