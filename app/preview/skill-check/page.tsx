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
import { preloadWhiteboard } from "@/components/ui/slide-cn/whiteboard";

import { AgendaSlide } from "./slides/agenda";
import { ArchitectureSlide } from "./slides/architecture";
import { BoardSlide } from "./slides/board";
import { BrowserLiveSlide } from "./slides/browser-live";
import { BrowserShotSlide } from "./slides/browser-shot";
import { ClosingSlide } from "./slides/closing";
import { CodeSlide } from "./slides/code";
import { CustomersSlide } from "./slides/customers";
import { GrowthSlide } from "./slides/growth";
import { IntroSlide } from "./slides/intro";
import { KpisSlide } from "./slides/kpis";
import { RevenueSlide } from "./slides/revenue";
import { RolloutSlide } from "./slides/rollout";
import { SectionProductSlide } from "./slides/section-product";
import { SketchSlide } from "./slides/sketch";
import { TerminalSlide } from "./slides/terminal";
import { TraceSlide } from "./slides/trace";
import { VoiceSlide } from "./slides/voice";

// Regression check for the Slide-CN agent skill (.claude/skills/slide-cn). Written by an agent
// from the skill files alone. If a change to the library breaks this deck, update the skill too.
// An embedded deck (keyboard="focus") is at ./embedded.
//
// Slide order (zero-based). The `slide` numbers in components/talk-agenda.tsx point at these.
//  0 intro          6 section-product  12 trace
//  1 agenda         7 code             13 sketch
//  2 kpis           8 terminal         14 rollout
//  3 growth         9 browser-shot     15 voice
//  4 revenue       10 browser-live     16 board
//  5 customers     11 architecture     17 closing

export default function SkillCheckPage() {
	React.useEffect(() => preloadWhiteboard(), []);

	return (
		<div className="fixed inset-0">
			<Deck aria-label="Northwind Build: Q3 product and engineering update">
				<Slide
					background={
						<MeshGradient>
							<Noise />
						</MeshGradient>
					}
				>
					<IntroSlide />
				</Slide>
				<Slide>
					<AgendaSlide />
				</Slide>
				<Slide
					background={<LinearGradient />}
					footer={<SlideFooter showHint={false} progressLabel="" showBranding />}
				>
					<KpisSlide />
				</Slide>
				<Slide>
					<GrowthSlide />
				</Slide>
				<Slide>
					<RevenueSlide />
				</Slide>
				<Slide
					background={
						<LinearGradient>
							<DotPattern />
							<Noise />
						</LinearGradient>
					}
					footer={<SlideFooter progressLabel="Northwind Q3" swipeLabel="Swipe for more" />}
				>
					<CustomersSlide />
				</Slide>
				<Slide background={<Aurora />}>
					<SectionProductSlide />
				</Slide>
				<Slide>
					<CodeSlide />
				</Slide>
				<Slide>
					<TerminalSlide />
				</Slide>
				<Slide>
					<BrowserShotSlide />
				</Slide>
				<Slide>
					<BrowserLiveSlide />
				</Slide>
				<Slide background={<GridPattern size={64} />}>
					<ArchitectureSlide />
				</Slide>
				<Slide background={<GridPattern size={64} />}>
					<TraceSlide />
				</Slide>
				<Slide background={<DotPattern size={32} fade={false} />}>
					<SketchSlide />
				</Slide>
				<Slide>
					<RolloutSlide />
				</Slide>
				<Slide>
					<VoiceSlide />
				</Slide>
				<Slide footer={null}>
					<BoardSlide />
				</Slide>
				<Slide
					background={
						<RadialGradient>
							<Noise />
						</RadialGradient>
					}
				>
					<ClosingSlide />
				</Slide>
			</Deck>
		</div>
	);
}
