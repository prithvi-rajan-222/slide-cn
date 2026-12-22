import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import {
	Tabs,
	TabsList,
	TabsTrigger,
	TabsContent,
} from "fumadocs-ui/components/tabs";
import { TypeTable } from "fumadocs-ui/components/type-table";
import { InstallCommand } from "./components/docs/InstallCommand";
import { ThemePicker } from "./components/docs/ThemePicker";
import { ComponentDemo } from "./components/docs/ComponentDemo";
import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
} from "./components/ui/card";
import { Reveal } from "@/components/ui/slide-cn/reveal";
import { TitleSlide, TitleSlideHeading, TitleSlideSubHeading, TitleSlideMeta } from "@/components/ui/slide-cn/title-slide";
import { HorizontalSplit, HorizontalSplitLeft, HorizontalSplitRight } from "@/components/ui/slide-cn/horizontal-split";
import { VerticalSplit, VerticalSplitTop, VerticalSplitBottom } from "@/components/ui/slide-cn/vertical-split";
import { HeaderWithContent, HeaderWithContentHeader, HeaderWithContentContent } from "@/components/ui/slide-cn/header-with-content";
import { Callout, CalloutTitle, CalloutDescription } from "@/components/ui/slide-cn/callout";
import { CodeBlock as CodeBlockComponent } from "@/components/ui/slide-cn/code-block";
import { Slide } from "@/components/ui/slide-cn/slide";
import { SlideImage, SlideImageImage, SlideImageCaption } from "@/components/ui/slide-cn/slide-image";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Step } from "@/components/ui/slide-cn/step";
import PixelSnow from "@/components/PixelSnow";
import { SlideFooter } from "@/components/ui/slide-cn/slide-footer";
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";
import { LinearGradient } from "@/components/ui/slide-cn/backgrounds/gradients/linear";
import { RadialGradient } from "@/components/ui/slide-cn/backgrounds/gradients/radial";
import { MeshGradient } from "@/components/ui/slide-cn/backgrounds/gradients/mesh";
import { Aurora } from "@/components/ui/slide-cn/backgrounds/aurora";
import { GridPattern } from "@/components/ui/slide-cn/backgrounds/patterns/grid";
import { DotPattern } from "@/components/ui/slide-cn/backgrounds/patterns/dots";
import { Noise } from "@/components/ui/slide-cn/backgrounds/noise";
import {
	LogoCloud,
	LogoCloudTitle,
	LogoCloudList,
	LogoCloudMarquee,
	LogoCloudItem,
} from "@/components/ui/slide-cn/logo-cloud";
import {
	Agenda,
	AgendaItem,
	AgendaItemTitle,
	AgendaItemDescription,
	AgendaItemMeta,
} from "@/components/ui/slide-cn/agenda";
import {
	Terminal,
	TerminalHeader,
	TerminalTitle,
	TerminalReplay,
	TerminalContent,
	TerminalCommand,
	TerminalOutput,
} from "@/components/ui/slide-cn/terminal";
import {
	BrowserFrame,
	BrowserFrameBar,
	BrowserFrameUrl,
	BrowserFrameContent,
} from "@/components/ui/slide-cn/browser-frame";

import {
	ChartAreaDemo,
	ChartBarDemo,
	ChartEmphasisBarDemo,
	ChartEmphasisLineDemo,
	ChartLineDemo,
	ChartPieDemo,
	ChartPlainShadcnDemo,
} from "./components/docs/chart-demos";
import {
	Stat,
	StatDelta,
	StatDescription,
	StatGroup,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";
import {
	Quote,
	QuoteAuthor,
	QuoteContent,
	QuoteMark,
	QuoteName,
	QuoteRole,
} from "@/components/ui/slide-cn/quote";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
	DiagramArchitectureDemo,
	DiagramBuildDemo,
	DiagramSpotlightDemo,
	WhiteboardDemo,
} from "./components/docs/diagram-demos";
import {
	GuideAgentIterationDemo,
	GuidePitchDeckDemo,
	GuideShadcnDemo,
	GuideTechTalkDemo,
} from "./components/docs/guide-demos";

export function getMDXComponents(components?: MDXComponents): MDXComponents {
	return {
		...defaultMdxComponents,
		pre: (props) => (
			<CodeBlock>
				<Pre>{props.children}</Pre>
			</CodeBlock>
		),
		// Tabs
		Tabs,
		TabsList,
		TabsTrigger,
		TabsContent,
		TypeTable,
		InstallCommand,
		ThemePicker,
		ComponentDemo,
		Timeline,
		"Timeline.Item": Timeline.Item,
		TimelineItem,
		// Card components
		Card,
		CardHeader,
		CardTitle,
		CardDescription,
		CardContent,
		CardFooter,
		// Reveal component
		Reveal,
		// Layout components
		TitleSlide,
		TitleSlideHeading,
		TitleSlideSubHeading,
		TitleSlideMeta,
		HorizontalSplit,
		HorizontalSplitLeft,
		HorizontalSplitRight,
		VerticalSplit,
		VerticalSplitTop,
		VerticalSplitBottom,
		HeaderWithContent,
		HeaderWithContentHeader,
		HeaderWithContentContent,
		// Component components
		Callout,
		CalloutTitle,
		CalloutDescription,
		CodeBlockComponent,
		Slide,
		SlideImage,
		SlideImageImage,
		SlideImageCaption,
		Deck,
		Step,
		PixelSnow,
		SlideFooter,
		LinearGradient,
		RadialGradient,
		MeshGradient,
		Aurora,
		GridPattern,
		DotPattern,
		Noise,

		// LogoCloud and Agenda
		LogoCloud,
		LogoCloudTitle,
		LogoCloudList,
		LogoCloudMarquee,
		LogoCloudItem,
		Agenda,
		AgendaItem,
		AgendaItemTitle,
		AgendaItemDescription,
		AgendaItemMeta,
		// Terminal and BrowserFrame
		Terminal,
		TerminalHeader,
		TerminalTitle,
		TerminalReplay,
		TerminalContent,
		TerminalCommand,
		TerminalOutput,
		BrowserFrame,
		BrowserFrameBar,
		BrowserFrameUrl,
		BrowserFrameContent,
		// Chart demos
		ChartAreaDemo,
		ChartBarDemo,
		ChartEmphasisBarDemo,
		ChartEmphasisLineDemo,
		ChartLineDemo,
		ChartPieDemo,
		ChartPlainShadcnDemo,
		// Stat and Quote
		Stat,
		StatDelta,
		StatDescription,
		StatGroup,
		StatLabel,
		StatNumber,
		StatValue,
		Quote,
		QuoteAuthor,
		QuoteContent,
		QuoteMark,
		QuoteName,
		QuoteRole,
		Avatar,
		AvatarFallback,
		AvatarImage,
		// Diagram and Whiteboard demos (lazy, so their libraries stay off other pages)
		DiagramArchitectureDemo,
		DiagramBuildDemo,
		DiagramSpotlightDemo,
		WhiteboardDemo,
		// Embedded decks for the guide pages
		GuideAgentIterationDemo,
		GuidePitchDeckDemo,
		GuideShadcnDemo,
		GuideTechTalkDemo,

		...components,
	};
}
