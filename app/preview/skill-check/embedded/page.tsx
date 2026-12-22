"use client";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { LinearGradient } from "@/components/ui/slide-cn/backgrounds/gradients/linear";

import { CodeSlide } from "../slides/code";
import { IntroSlide } from "../slides/intro";
import { KpisSlide } from "../slides/kpis";

// The embedded form from the skill: a positioned box with a height, and keyboard="focus"
// so the page around the deck keeps Space and the arrow keys until the deck is clicked.
export default function EmbeddedSkillCheckPage() {
	return (
		<main className="mx-auto flex max-w-4xl flex-col gap-8 p-8">
			<h1 className="text-3xl font-bold">A deck embedded in a page</h1>
			<p className="text-lg text-muted-foreground">
				Space scrolls this page. Click the deck, and the arrow keys change its slides.
			</p>
			<div className="relative h-96 w-full overflow-hidden rounded-xl border">
				<Deck keyboard="focus" className="h-96" showNavigationToast={false} aria-label="Embedded sample">
					<Slide background={<LinearGradient />}>
						<IntroSlide />
					</Slide>
					<Slide>
						<KpisSlide />
					</Slide>
					<Slide>
						<CodeSlide />
					</Slide>
				</Deck>
			</div>
			<div className="h-[120vh] rounded-xl border border-dashed p-8 text-lg text-muted-foreground">
				More page below the deck.
			</div>
		</main>
	);
}
