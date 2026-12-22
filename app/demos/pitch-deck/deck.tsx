"use client";

import * as React from "react";

import { Aurora } from "@/components/ui/slide-cn/backgrounds/aurora";
import { LinearGradient } from "@/components/ui/slide-cn/backgrounds/gradients/linear";
import { MeshGradient } from "@/components/ui/slide-cn/backgrounds/gradients/mesh";
import { RadialGradient } from "@/components/ui/slide-cn/backgrounds/gradients/radial";
import { Noise } from "@/components/ui/slide-cn/backgrounds/noise";
import { DotPattern } from "@/components/ui/slide-cn/backgrounds/patterns/dots";
import { GridPattern } from "@/components/ui/slide-cn/backgrounds/patterns/grid";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { SlideFooter } from "@/components/ui/slide-cn/slide-footer";
import { cn } from "@/lib/utils";

import { slideOrder, type SlideId } from "./data";
import { AgendaSlideContent } from "./slides/agenda";
import { AskSlideContent } from "./slides/ask";
import { BusinessModelSlideContent } from "./slides/business-model";
import { CustomersSlideContent } from "./slides/customers";
import { MarketSlideContent } from "./slides/market";
import { ProblemSlideContent } from "./slides/problem";
import { ProductSlideContent } from "./slides/product";
import { RoadmapSlideContent } from "./slides/roadmap";
import { SolutionSlideContent } from "./slides/solution";
import { TeamSlideContent } from "./slides/team";
import { TitleSlideContent } from "./slides/title";
import { TractionSlideContent } from "./slides/traction";
import { brindleTheme } from "./theme";

/* Three backgrounds, each for one kind of slide. All of them read the deck's tokens. */

/** Opening and closing: slow drifting colour. */
const statement = (
	<Aurora>
		<Noise />
	</Aurora>
);

/** Slides that argue a point: a quiet diagonal wash with grain. */
const argument = (
	<LinearGradient>
		<Noise />
	</LinearGradient>
);

/** Slides you work with (the product, the model): a drafting surface. */
const workbench = (
	<RadialGradient>
		<GridPattern size={56} className="opacity-60" />
		<Noise />
	</RadialGradient>
);

/** The quote gets the softest one. */
const voice = (
	<MeshGradient>
		<DotPattern size={28} className="opacity-50" />
		<Noise />
	</MeshGradient>
);

const slides: Record<SlideId, { content: React.ReactNode; background: React.ReactNode }> = {
	title: { content: <TitleSlideContent />, background: statement },
	agenda: { content: <AgendaSlideContent />, background: argument },
	problem: { content: <ProblemSlideContent />, background: argument },
	solution: { content: <SolutionSlideContent />, background: argument },
	product: { content: <ProductSlideContent />, background: workbench },
	traction: { content: <TractionSlideContent />, background: argument },
	customers: { content: <CustomersSlideContent />, background: voice },
	market: { content: <MarketSlideContent />, background: workbench },
	"business-model": { content: <BusinessModelSlideContent />, background: argument },
	roadmap: { content: <RoadmapSlideContent />, background: argument },
	team: { content: <TeamSlideContent />, background: argument },
	ask: { content: <AskSlideContent />, background: statement },
};

export function PitchDeck({ className }: { className?: string }) {
	return (
		// The theme is a set of CSS variables on the wrapper. `dark` keeps the deck's
		// scheme its own, whatever the site around it is set to.
		<div className={cn("dark fixed inset-0 bg-background font-sans text-foreground", className)} style={brindleTheme}>
			<Deck hash aria-label="Brindle seed pitch">
				{slideOrder.map((id) => (
					<Slide key={id} background={slides[id].background} footer={<SlideFooter showBranding />}>
						{slides[id].content}
					</Slide>
				))}
			</Deck>
		</div>
	);
}
