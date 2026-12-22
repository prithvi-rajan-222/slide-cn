"use client";

import { Flag, Rocket, Sparkles } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Slide } from "@/components/ui/slide-cn/slide";
import { SlideFooter } from "@/components/ui/slide-cn/slide-footer";
import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideMeta,
	TitleSlideSubHeading,
} from "@/components/ui/slide-cn/title-slide";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	VerticalSplit,
	VerticalSplitBottom,
	VerticalSplitTop,
} from "@/components/ui/slide-cn/vertical-split";
import { Callout, CalloutDescription, CalloutTitle } from "@/components/ui/slide-cn/callout";
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";
import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import { Reveal } from "@/components/ui/slide-cn/reveal";
import {
	SlideImage,
	SlideImageCaption,
	SlideImageImage,
} from "@/components/ui/slide-cn/slide-image";
import { MeshGradient } from "@/components/ui/slide-cn/backgrounds/gradients/mesh";
import { Noise } from "@/components/ui/slide-cn/backgrounds/noise";

const deckCode = `export function Talk() {
  return (
    <Deck>
      <Slide background={<MeshGradient />}>
        <TitleSlide>
          <TitleSlideHeading>Hello</TitleSlideHeading>
        </TitleSlide>
      </Slide>
    </Deck>
  )
}`;

/** Every refactored component, as slides. Shared by the full-screen and embedded previews. */
export const existingSlides = [
	// 1. TitleSlide
	<Slide key="title" background={<MeshGradient><Noise /></MeshGradient>}>
		<TitleSlide>
			<TitleSlideHeading>Existing components, refactored</TitleSlideHeading>
			<TitleSlideSubHeading>Flat exports, container sizing, theme tokens</TitleSlideSubHeading>
			<TitleSlideMeta>TitleSlide on a MeshGradient with Noise</TitleSlideMeta>
		</TitleSlide>
	</Slide>,

	// 2. HeaderWithContent + Callout, all variants
	<Slide key="callout">
		<HeaderWithContent>
			<HeaderWithContentHeader>Callout</HeaderWithContentHeader>
			<HeaderWithContentContent className="grid content-center gap-4 @3xl/slide:grid-cols-2">
				<Callout>
					<CalloutTitle>Info, built from parts</CalloutTitle>
					<CalloutDescription>Uses the primary token, so it follows the theme.</CalloutDescription>
				</Callout>
				<Callout variant="success" title="Success, title prop">
					The shorthand still works.
				</Callout>
				<Callout variant="warning" title="Warning">
					Rehearse with the projector you will actually use.
				</Callout>
				<Callout variant="error" title="Error">
					Uses the destructive token.
				</Callout>
				<Callout icon={<Sparkles />} title="Custom icon" />
				<Callout icon={null}>
					Mixed inline content flows as one sentence: <strong>bold</strong>, <code>code</code>{" "}
					and a <a className="underline" href="#inline">link</a>.
				</Callout>
			</HeaderWithContentContent>
		</HeaderWithContent>
	</Slide>,

	// 3. HorizontalSplit + CodeBlock with title and highlighted lines
	<Slide key="split-code">
		<HorizontalSplit ratio={0.4} className="gap-6 p-6 @3xl/slide:p-10">
			<HorizontalSplitLeft className="flex flex-col justify-center gap-4">
				<h2 className="text-3xl font-bold tracking-tight @3xl/slide:text-5xl">CodeBlock</h2>
				<p className="text-lg text-muted-foreground @3xl/slide:text-xl">
					Token colours, a file name header and highlighted lines. The split is 40 / 60 and
					stacks on a narrow slide.
				</p>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex items-center">
				<CodeBlock title="talk.tsx" language="tsx" code={deckCode} highlightLines={[[4, 8]]} />
			</HorizontalSplitRight>
		</HorizontalSplit>
	</Slide>,

	// 4. VerticalSplit + horizontal Timeline
	<Slide key="vsplit-timeline">
		<VerticalSplit ratio={0.35} className="p-4 @5xl/slide:p-10">
			<VerticalSplitTop className="flex flex-col justify-center gap-2">
				<h2 className="text-3xl font-bold tracking-tight @3xl/slide:text-5xl">Timeline</h2>
				<p className="text-lg text-muted-foreground">
					Horizontal in a VerticalSplit. Stacks when the timeline is narrow.
				</p>
			</VerticalSplitTop>
			<VerticalSplitBottom className="flex items-center">
				<Timeline>
					<TimelineItem label="Q1">Research and prototype</TimelineItem>
					<TimelineItem label="Q2" marker={<Rocket />}>Private beta</TimelineItem>
					<TimelineItem label="Q3">Public launch</TimelineItem>
					<TimelineItem label="Q4" marker={<Flag />}>1.0 and a registry of themes</TimelineItem>
				</Timeline>
			</VerticalSplitBottom>
		</VerticalSplit>
	</Slide>,

	// 5. Vertical and alternating timelines side by side
	<Slide key="timeline-vertical">
		<HorizontalSplit className="gap-8 p-6 @3xl/slide:p-10">
			<HorizontalSplitLeft className="flex flex-col justify-center">
				<Timeline orientation="vertical">
					<TimelineItem label="Install" marker={<span className="text-sm font-bold">1</span>}>
						Add the components with the shadcn CLI.
					</TimelineItem>
					<TimelineItem label="Write" marker={<span className="text-sm font-bold">2</span>}>
						Each slide is a React component.
					</TimelineItem>
					<TimelineItem label="Present" marker={<span className="text-sm font-bold">3</span>}>
						Deploy it like any other page.
					</TimelineItem>
				</Timeline>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center">
				<Timeline orientation="vertical" align="center">
					<TimelineItem label="2023">Idea</TimelineItem>
					<TimelineItem label="2024">First release</TimelineItem>
					<TimelineItem label="2025">Themes</TimelineItem>
					<TimelineItem label="2026">More components</TimelineItem>
				</Timeline>
			</HorizontalSplitRight>
		</HorizontalSplit>
	</Slide>,

	// 6. Timeline inside a Card, long content, no labels on some
	<Slide key="timeline-card">
		<div className="flex h-full items-center justify-center p-6 @3xl/slide:p-10">
			<Card className="w-full max-w-5xl">
				<CardHeader>
					<CardTitle>Timeline inside a Card</CardTitle>
					<CardDescription>It sizes to the card, not the slide or the window</CardDescription>
				</CardHeader>
				<CardContent>
					<Timeline>
						<TimelineItem label="Discovery">
							Interviews with twelve teams about how they build and review slides today.
						</TimelineItem>
						<TimelineItem>An item with no label still lines up.</TimelineItem>
						<TimelineItem label="Launch" />
					</Timeline>
				</CardContent>
			</Card>
		</div>
	</Slide>,

	// 7. Reveal
	<Slide key="reveal">
		<HeaderWithContent>
			<HeaderWithContentHeader>Reveal</HeaderWithContentHeader>
			<HeaderWithContentContent className="grid content-center gap-4 @3xl/slide:grid-cols-3">
				<Reveal>
					<Card>
						<CardHeader>
							<CardTitle>Default label</CardTitle>
							<CardDescription>Tab to it, press Enter</CardDescription>
						</CardHeader>
					</Card>
				</Reveal>
				<Reveal label="What did it cost?">
					<Card>
						<CardHeader>
							<CardTitle>Custom label</CardTitle>
							<CardDescription>Any node can be the cover text</CardDescription>
						</CardHeader>
					</Card>
				</Reveal>
				<Reveal defaultRevealed>
					<Card>
						<CardHeader>
							<CardTitle>defaultRevealed</CardTitle>
							<CardDescription>Starts open</CardDescription>
						</CardHeader>
					</Card>
				</Reveal>
			</HeaderWithContentContent>
		</HeaderWithContent>
	</Slide>,

	// 8. SlideImage
	<Slide key="image" footer={<SlideFooter showBranding progressLabel="" />}>
		<HorizontalSplit ratio={0.6} className="gap-6 p-6 @3xl/slide:p-10">
			<HorizontalSplitLeft className="flex items-center">
				<SlideImage>
					<SlideImageImage src="/Wallpaper.jpg" alt="Abstract wallpaper" />
					<SlideImageCaption>16 / 9 frame with a caption, plain img</SlideImageCaption>
				</SlideImage>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center gap-4">
				<SlideImage>
					<SlideImageImage
						src="/spinning-cat.gif"
						alt="A spinning cat"
						aspectRatio={1}
						objectFit="contain"
						className="max-w-48"
					/>
					<SlideImageCaption>Square, contain</SlideImageCaption>
				</SlideImage>
				<p className="text-center text-sm text-muted-foreground">
					This slide&apos;s footer uses showBranding and an empty progressLabel.
				</p>
			</HorizontalSplitRight>
		</HorizontalSplit>
	</Slide>,

	// 9. Class overrides win at every slide size
	<Slide key="overrides">
		<HeaderWithContent className="p-16">
			<HeaderWithContentHeader className="text-7xl">text-7xl heading, p-16 padding</HeaderWithContentHeader>
			<HeaderWithContentContent className="flex flex-col gap-4 text-sm">
				<p>Content with text-sm. Each size below is a plain className on the component.</p>
				<TitleSlideSubHeading className="text-sm">TitleSlideSubHeading with text-sm</TitleSlideSubHeading>
				<Callout className="text-sm" title="Callout with text-sm">
					Padding and icon scale with it.
				</Callout>
				<CodeBlock className="text-xs" language="tsx" code={`const size = "text-xs"`} />
			</HeaderWithContentContent>
		</HeaderWithContent>
	</Slide>,

	// 10. Long code scrolls inside the block; a long line scrolls sideways with the highlight
	<Slide key="code-long">
		<div className="grid h-full grid-cols-1 gap-6 p-6 @3xl/slide:grid-cols-2 @3xl/slide:p-10">
			<div className="flex min-h-0 items-center">
				<CodeBlock
					title="forty-lines.ts"
					language="typescript"
					code={Array.from({ length: 40 }, (_, i) => `export const step${i + 1} = run(${i + 1})`).join("\n")}
				/>
			</div>
			<div className="flex min-h-0 items-center">
				<CodeBlock
					title="long-line.ts"
					language="typescript"
					highlightLines={[2]}
					code={`const short = 1\nconst long = [${Array.from({ length: 40 }, (_, i) => `"value-${i}"`).join(", ")}]\nconst after = 2`}
				/>
			</div>
		</div>
	</Slide>,

	// 11. Timeline edge cases: wrapping labels, missing labels, a w-fit parent
	<Slide key="timeline-edge">
		<div className="flex min-h-full flex-col justify-center gap-10 p-6 @3xl/slide:p-10">
			<Timeline>
				<TimelineItem label="A label long enough to wrap onto a second line here">
					Markers stay on one line.
				</TimelineItem>
				<TimelineItem label="Short">Next to a wrapping label.</TimelineItem>
				<TimelineItem>No label at all.</TimelineItem>
				<TimelineItem label="Last" />
			</Timeline>
			<div className="flex items-start gap-10">
				<div data-test="fit" className="w-fit rounded-lg border p-4">
					<Timeline orientation="vertical">
						<TimelineItem label="In a w-fit parent">Does not collapse.</TimelineItem>
						<TimelineItem>No label: content lines up with the dot.</TimelineItem>
						<TimelineItem label="Done" />
					</Timeline>
				</div>
				<p className="text-muted-foreground">The box on the left is w-fit.</p>
			</div>
		</div>
	</Slide>,

	// 12. CodeBlock, minimal
	<Slide key="code-min">
		<div className="flex h-full flex-col items-center justify-center gap-6 p-6 @3xl/slide:p-10">
			<CodeBlock language="bash" showLineNumbers={false} code="pnpm dlx shadcn@latest add @slide-cn/slide-cn-default" className="max-w-3xl" />
			<CodeBlock
				language="json"
				title="components.json"
				className="max-w-3xl"
				code={`{\n  "registries": {\n    "@slide-cn": "https://slide-cn.com/r/{name}.json"\n  },\n  "enabled": true,\n  "retries": 3\n}`}
			/>
		</div>
	</Slide>,
];
