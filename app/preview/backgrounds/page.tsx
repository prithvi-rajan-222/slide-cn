"use client";

import * as React from "react";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideMeta,
	TitleSlideSubHeading,
} from "@/components/ui/slide-cn/title-slide";
import { LinearGradient } from "@/components/ui/slide-cn/backgrounds/gradients/linear";
import { RadialGradient } from "@/components/ui/slide-cn/backgrounds/gradients/radial";
import { MeshGradient } from "@/components/ui/slide-cn/backgrounds/gradients/mesh";
import { Aurora } from "@/components/ui/slide-cn/backgrounds/aurora";
import { GridPattern } from "@/components/ui/slide-cn/backgrounds/patterns/grid";
import { DotPattern } from "@/components/ui/slide-cn/backgrounds/patterns/dots";
import { Noise } from "@/components/ui/slide-cn/backgrounds/noise";

// The site's default theme does not define --background-2 / --background-3, so the
// "themed" slides set the midnight-bloom dark palette inline.
const themed = {
	"--background": "oklch(0.3763 0.08125 290)",
	"--background-2": "oklch(0.3684 0.08125 250)",
	"--background-3": "oklch(0.3578 0.08125 210)",
	"--primary": "oklch(0.8892 0.05781 250)",
} as React.CSSProperties;

function Title({ name, note }: { name: string; note: string }) {
	return (
		<TitleSlide>
			<TitleSlideHeading>{name}</TitleSlideHeading>
			<TitleSlideSubHeading>{note}</TitleSlideSubHeading>
			<TitleSlideMeta>Use the arrow keys</TitleSlideMeta>
		</TitleSlide>
	);
}

export default function BackgroundsPreviewPage() {
	return (
		<div className="fixed inset-0">
			<Deck>
				<Slide background={<LinearGradient />}>
					<Title name="LinearGradient" note="No theme installed: token fallbacks" />
				</Slide>
				<Slide background={<LinearGradient style={themed} />}>
					<div className="dark h-full text-foreground" style={themed}>
						<Title name="LinearGradient" note="With a theme's three background tokens" />
					</div>
				</Slide>
				<Slide background={<RadialGradient style={themed} />}>
					<div className="dark h-full text-foreground" style={themed}>
						<Title name="RadialGradient" note="Themed" />
					</div>
				</Slide>
				<Slide background={<MeshGradient />}>
					<Title name="MeshGradient" note="No theme installed" />
				</Slide>
				<Slide background={<MeshGradient style={themed} />}>
					<div className="dark h-full text-foreground" style={themed}>
						<Title name="MeshGradient" note="Themed" />
					</div>
				</Slide>
				<Slide background={<Aurora />}>
					<Title name="Aurora" note="No theme installed. Drifts slowly, still under reduced motion" />
				</Slide>
				<Slide background={<Aurora style={themed} />}>
					<div className="dark h-full text-foreground" style={themed}>
						<Title name="Aurora" note="Themed" />
					</div>
				</Slide>
				<Slide background={<GridPattern />}>
					<Title name="GridPattern" note="On its own, faded at the edges" />
				</Slide>
				<Slide background={<DotPattern />}>
					<Title name="DotPattern" note="On its own" />
				</Slide>
				<Slide
					background={
						<MeshGradient style={themed}>
							<GridPattern size={64} />
							<Noise />
						</MeshGradient>
					}
				>
					<div className="dark h-full text-foreground" style={themed}>
						<Title name="Composed" note="MeshGradient + GridPattern + Noise, nested" />
					</div>
				</Slide>
				<Slide
					background={
						<RadialGradient>
							<DotPattern fade={false} size={32} />
						</RadialGradient>
					}
				>
					<Title name="Composed" note="RadialGradient + DotPattern, no fade" />
				</Slide>
			</Deck>
		</div>
	);
}
