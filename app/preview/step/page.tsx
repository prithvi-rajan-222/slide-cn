"use client";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { Step } from "@/components/ui/slide-cn/step";
import { TitleSlide, TitleSlideHeading, TitleSlideSubHeading } from "@/components/ui/slide-cn/title-slide";
import { HeaderWithContent, HeaderWithContentHeader, HeaderWithContentContent } from "@/components/ui/slide-cn/header-with-content";
import { HorizontalSplit, HorizontalSplitLeft, HorizontalSplitRight } from "@/components/ui/slide-cn/horizontal-split";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function StepPreview() {
	return (
		<div className="fixed inset-0">
			<Deck>
				<Slide>
					<TitleSlide>
						<TitleSlideHeading>Step</TitleSlideHeading>
						<TitleSlideSubHeading>Press the right arrow. The next slides build up one piece at a time.</TitleSlideSubHeading>
					</TitleSlide>
				</Slide>

				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Bullets, one at a time</HeaderWithContentHeader>
						<HeaderWithContentContent>
							<ul className="grid list-disc gap-4 pl-6">
								<li>This point is here from the start</li>
								<Step asChild><li>The next key reveals this one</li></Step>
								<Step asChild><li>Then this one</li></Step>
								<Step asChild><li>And the left key takes them away again</li></Step>
							</ul>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				<Slide>
					<HorizontalSplit>
						<HorizontalSplitLeft className="flex flex-col justify-center gap-4 p-8">
							<h2 className="text-4xl font-semibold">Anything can be a step</h2>
							<p className="text-xl text-muted-foreground">Cards, images, charts. A hidden step keeps its space, so nothing jumps.</p>
						</HorizontalSplitLeft>
						<HorizontalSplitRight className="grid content-center gap-4 p-8">
							{["Plan", "Build", "Ship"].map((title) => (
								<Step key={title}>
									<Card>
										<CardHeader><CardTitle className="text-2xl">{title}</CardTitle></CardHeader>
										<CardContent className="text-lg text-muted-foreground">Revealed on its own key press.</CardContent>
									</Card>
								</Step>
							))}
						</HorizontalSplitRight>
					</HorizontalSplit>
				</Slide>

				<Slide>
					<TitleSlide>
						<TitleSlideHeading>Go back</TitleSlideHeading>
						<TitleSlideSubHeading>Arriving from here, the previous slide shows every step.</TitleSlideSubHeading>
					</TitleSlide>
				</Slide>
			</Deck>
		</div>
	);
}
