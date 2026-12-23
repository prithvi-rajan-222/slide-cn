"use client";

import * as React from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Database, RefreshCw, Server, Zap } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { LinearGradient } from "@/components/ui/slide-cn/backgrounds/gradients/linear";
import { BrowserFrame, BrowserFrameBar, BrowserFrameContent, BrowserFrameUrl } from "@/components/ui/slide-cn/browser-frame";
import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import { Deck } from "@/components/ui/slide-cn/deck";
import type { DiagramEdge, DiagramNode } from "@/components/ui/slide-cn/diagram";
import { HeaderWithContent, HeaderWithContentContent, HeaderWithContentHeader } from "@/components/ui/slide-cn/header-with-content";
import { HorizontalSplit, HorizontalSplitLeft, HorizontalSplitRight } from "@/components/ui/slide-cn/horizontal-split";
import { LogoCloud, LogoCloudItem, LogoCloudList, LogoCloudTitle } from "@/components/ui/slide-cn/logo-cloud";
import { Quote, QuoteAuthor, QuoteContent, QuoteName, QuoteRole } from "@/components/ui/slide-cn/quote";
import { Slide } from "@/components/ui/slide-cn/slide";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartDescription,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";
import { Stat, StatDelta, StatDescription, StatGroup, StatLabel, StatNumber, StatValue } from "@/components/ui/slide-cn/stat";
import { Step } from "@/components/ui/slide-cn/step";
import {
	Terminal,
	TerminalCommand,
	TerminalContent,
	TerminalHeader,
	TerminalOutput,
	TerminalReplay,
	TerminalTitle,
} from "@/components/ui/slide-cn/terminal";
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";
import { TitleSlide, TitleSlideHeading, TitleSlideMeta, TitleSlideSubHeading } from "@/components/ui/slide-cn/title-slide";

/**
 * Embedded decks for the guide pages at the root of `content/docs`. Each one is the deck
 * its guide builds, at the size of a docs embed. The code samples in the guides are the
 * full-slide versions of the same slides.
 *
 * `mdx-components.tsx` is shared by every docs page, so React Flow is loaded lazily here.
 */

const DECK_HEIGHT = "h-[28rem]";

// ---------------------------------------------------------------------------
// Pitch deck guide
// ---------------------------------------------------------------------------

const company = {
	name: "Fieldnote",
	tagline: "Site inspections that write their own reports",
	round: "Seed round, March 2026",
};

const problems = [
	"Inspectors lose two hours a day retyping notes into reports",
	"Photos, checklists and signatures live in three different places",
	"Clients wait four days for a report they need the same afternoon",
];

type Metric = {
	label: string;
	value: number;
	format?: Intl.NumberFormatOptions;
	delta: string;
	context: string;
};

const traction: Metric[] = [
	{
		label: "Monthly recurring revenue",
		value: 84000,
		format: { style: "currency", currency: "USD", notation: "compact" },
		delta: "22%",
		context: "month over month",
	},
	{ label: "Paying teams", value: 212, delta: "31", context: "added in February" },
	{
		label: "Net revenue retention",
		value: 1.18,
		format: { style: "percent" },
		delta: "6 pts",
		context: "since launch",
	},
];

const growth = [
	{ month: "Sep", mrr: 21 },
	{ month: "Oct", mrr: 29 },
	{ month: "Nov", mrr: 38 },
	{ month: "Dec", mrr: 52 },
	{ month: "Jan", mrr: 69 },
	{ month: "Feb", mrr: 84 },
];

const customers = ["Northwind", "Halcyon", "Quanta", "Harbor", "Orbit", "Meridian"];

const testimonial = {
	text: "Reports that took my team an afternoon now leave the site with the inspector.",
	name: "Elena Novak",
	role: "Operations Director, Harbor",
	initials: "EN",
};

const roadmap = [
	{ when: "Q2", what: "Offline mode for sites with no signal" },
	{ when: "Q3", what: "Client portal with live report status" },
	{ when: "Q4", what: "Integrations with the largest asset registers" },
];

const ask = {
	amount: 2.5,
	runway: "24 months",
	uses: ["Four engineers", "First two sales hires", "SOC 2"],
};

const growthConfig = {
	mrr: { label: "MRR ($k)", color: "var(--chart-1)" },
} satisfies ChartConfig;

const multiple = growth[growth.length - 1].mrr / growth[0].mrr;

function GrowthChart() {
	return (
		<SlideChart>
			<SlideChartHeader>
				<SlideChartTitle>
					Revenue grew {multiple.toFixed(0)}x in {growth.length - 1} months
				</SlideChartTitle>
			</SlideChartHeader>
			<SlideChartContent config={growthConfig}>
				<AreaChart accessibilityLayer data={growth} margin={{ left: 8, right: 16, top: 8 }}>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis tickLine={false} axisLine={false} width="auto" unit="k" />
					<ChartTooltip content={<ChartTooltipContent indicator="line" />} />
					<Area
						dataKey="mrr"
						type="monotone"
						stroke="var(--color-mrr)"
						strokeWidth={3}
						fill="var(--color-mrr)"
						fillOpacity={0.2}
					/>
				</AreaChart>
			</SlideChartContent>
			<SlideChartCaption>Source: billing data, monthly recurring revenue in $k</SlideChartCaption>
		</SlideChart>
	);
}

const checklist = ["Fire exits clear", "Extinguishers in date", "Scaffold tagged"];

function ProductDemo() {
	const [done, setDone] = React.useState<string[]>([]);

	return (
		<div className="flex h-full flex-col gap-3 p-4 text-left">
			<p className="text-base font-semibold text-foreground">
				Harbor Tower, level 4: {done.length} of {checklist.length} checked
			</p>
			{checklist.map((item) => (
				<Button
					key={item}
					variant={done.includes(item) ? "default" : "outline"}
					className="justify-start"
					onClick={() =>
						setDone((list) => (list.includes(item) ? list.filter((i) => i !== item) : [...list, item]))
					}
				>
					{item}
				</Button>
			))}
			{done.length === checklist.length && (
				<p className="text-sm text-muted-foreground">Report sent to the client.</p>
			)}
		</div>
	);
}

function TractionStats() {
	return (
		<StatGroup>
			{traction.map((metric, i) => (
				<Stat key={metric.label}>
					<StatLabel>{metric.label}</StatLabel>
					<StatValue>
						<StatNumber value={metric.value} format={metric.format} delay={i * 0.1} />
					</StatValue>
					<StatDescription>
						<StatDelta trend="up">{metric.delta}</StatDelta> {metric.context}
					</StatDescription>
				</Stat>
			))}
		</StatGroup>
	);
}

export function GuidePitchDeckDemo() {
	return (
		<Deck keyboard="focus" className={DECK_HEIGHT} showNavigationToast={false} aria-label={`${company.name} pitch deck`}>
			<Slide background={<LinearGradient />}>
				<TitleSlide>
					<TitleSlideHeading>{company.name}</TitleSlideHeading>
					<TitleSlideSubHeading>{company.tagline}</TitleSlideSubHeading>
					<TitleSlideMeta>{company.round}</TitleSlideMeta>
				</TitleSlide>
			</Slide>

			<Slide>
				<HeaderWithContent>
					<HeaderWithContentHeader>Inspection reports are still typed up by hand</HeaderWithContentHeader>
					<HeaderWithContentContent>
						<ul className="grid list-disc gap-3 pl-6">
							{problems.map((problem) => (
								<Step asChild key={problem}>
									<li>{problem}</li>
								</Step>
							))}
						</ul>
					</HeaderWithContentContent>
				</HeaderWithContent>
			</Slide>

			<Slide>
				<HeaderWithContent>
					<HeaderWithContentHeader>Teams pay, stay and expand</HeaderWithContentHeader>
					<HeaderWithContentContent className="flex items-center">
						<TractionStats />
					</HeaderWithContentContent>
				</HeaderWithContent>
			</Slide>

			<Slide>
				<div className="h-full w-full p-6">
					<GrowthChart />
				</div>
			</Slide>

			<Slide>
				<HorizontalSplit className="gap-6 p-6">
					<HorizontalSplitLeft className="flex items-center">
						<LogoCloud tone="mono" size="sm">
							<LogoCloudTitle>Running inspections for</LogoCloudTitle>
							<LogoCloudList className="[--logo-cloud-columns:2]">
								{customers.map((name) => (
									<LogoCloudItem key={name}>{name}</LogoCloudItem>
								))}
							</LogoCloudList>
						</LogoCloud>
					</HorizontalSplitLeft>
					<HorizontalSplitRight className="flex items-center">
						<Quote size="sm">
							<QuoteContent>{testimonial.text}</QuoteContent>
							<QuoteAuthor>
								<Avatar>
									<AvatarFallback>{testimonial.initials}</AvatarFallback>
								</Avatar>
								<QuoteName>{testimonial.name}</QuoteName>
								<QuoteRole>{testimonial.role}</QuoteRole>
							</QuoteAuthor>
						</Quote>
					</HorizontalSplitRight>
				</HorizontalSplit>
			</Slide>

			<Slide>
				<HorizontalSplit ratio={0.4} className="gap-6 p-6">
					<HorizontalSplitLeft className="flex flex-col justify-center gap-3">
						<h2 className="text-2xl font-bold tracking-tight">This is the product, not a screenshot</h2>
						<p className="text-base text-muted-foreground">Tick the checklist. The report sends itself.</p>
					</HorizontalSplitLeft>
					<HorizontalSplitRight className="min-h-64">
						<BrowserFrame className="h-full">
							<BrowserFrameBar>
								<BrowserFrameUrl>app.fieldnote.example/inspections/412</BrowserFrameUrl>
							</BrowserFrameBar>
							<BrowserFrameContent>
								<ProductDemo />
							</BrowserFrameContent>
						</BrowserFrame>
					</HorizontalSplitRight>
				</HorizontalSplit>
			</Slide>

			<Slide>
				<HeaderWithContent>
					<HeaderWithContentHeader>What the round pays for</HeaderWithContentHeader>
					<HeaderWithContentContent className="flex items-center">
						<Timeline>
							{roadmap.map((item) => (
								<TimelineItem key={item.when} label={item.when}>
									{item.what}
								</TimelineItem>
							))}
						</Timeline>
					</HeaderWithContentContent>
				</HeaderWithContent>
			</Slide>

			<Slide background={<LinearGradient />}>
				<div className="flex h-full flex-col items-center justify-center p-8">
					<Stat size="xl" align="center">
						<StatLabel>Raising to reach {ask.runway} of runway</StatLabel>
						<StatValue>
							$<StatNumber value={ask.amount} />M
						</StatValue>
						<StatDescription>{ask.uses.join(" · ")}</StatDescription>
					</Stat>
				</div>
			</Slide>
		</Deck>
	);
}

// ---------------------------------------------------------------------------
// Technical talk guide
// ---------------------------------------------------------------------------

const LazyDiagram = React.lazy(() =>
	import("@/components/ui/slide-cn/diagram").then((mod) => ({ default: mod.Diagram })),
);

const systemNodes: DiagramNode[] = [
	{ id: "api", title: "API", icon: <Server />, variant: "primary", column: 0, row: 0 },
	{ id: "db", title: "Postgres", description: "140 ms", icon: <Database />, column: 1, row: 1 },
	{ id: "cache", title: "Redis", description: "2 ms", icon: <Zap />, column: 1, row: 0, step: 1 },
	{ id: "worker", title: "On write", icon: <RefreshCw />, column: 2, row: 1, step: 2 },
];

const systemEdges: DiagramEdge[] = [
	{ from: "api", to: "db", label: "on a miss" },
	{ from: "api", to: "cache", label: "read first" },
	{ from: "db", to: "worker", dashed: true },
	{ from: "worker", to: "cache", label: "delete key", animated: true },
];

const before = `export async function getUser(id: string) {
  return db.users.find(id)
}`;

const after = `export async function getUser(id: string) {
  const hit = await redis.get(id)
  if (hit) return JSON.parse(hit)

  const user = await db.users.find(id)
  await redis.setex(id, 60, JSON.stringify(user))
  return user
}`;

type CacheRequest = { id: number; hit: boolean };

function CachePlayground() {
	const [warm, setWarm] = React.useState(false);
	const [log, setLog] = React.useState<CacheRequest[]>([]);

	function request() {
		setLog((list) => [{ id: list.length + 1, hit: warm }, ...list].slice(0, 3));
		setWarm(true);
	}

	return (
		<div className="flex w-full max-w-md flex-col gap-4">
			<div className="flex gap-3">
				<Button onClick={request}>GET /users/42</Button>
				<Button variant="outline" onClick={() => setWarm(false)}>
					Update the user
				</Button>
			</div>
			<ul className="grid gap-2 font-mono text-base">
				{log.map((entry) => (
					<li key={entry.id} className="flex justify-between rounded-lg border px-4 py-2">
						<span>#{entry.id}</span>
						<span className={entry.hit ? "text-foreground" : "text-muted-foreground"}>
							{entry.hit ? "hit, 2 ms" : "miss, 140 ms"}
						</span>
					</li>
				))}
			</ul>
		</div>
	);
}

export function GuideTechTalkDemo() {
	return (
		<Deck keyboard="focus" className={DECK_HEIGHT} showNavigationToast={false} aria-label="A cache in front of Postgres">
			<Slide>
				<TitleSlide>
					<TitleSlideHeading>A cache in front of Postgres</TitleSlideHeading>
					<TitleSlideSubHeading>What we gained, and the bug it gave us</TitleSlideSubHeading>
					<TitleSlideMeta>Ada Park, Platform team</TitleSlideMeta>
				</TitleSlide>
			</Slide>

			<Slide>
				<div className="flex h-full flex-col gap-4 p-6">
					<h2 className="text-3xl font-bold tracking-tight">Where the cache sits</h2>
					<div className="flex min-h-0 flex-1 items-center">
						<React.Suspense fallback={<div className="aspect-video w-full" />}>
							<LazyDiagram
								aria-label="The API reads Redis first and Postgres on a miss. A write to Postgres deletes the key."
								nodes={systemNodes}
								edges={systemEdges}
							/>
						</React.Suspense>
					</div>
				</div>
			</Slide>

			<Slide>
				<HorizontalSplit className="gap-4 p-4">
					<HorizontalSplitLeft className="flex flex-col justify-center gap-2">
						<p className="text-base text-muted-foreground">Before</p>
						<CodeBlock title="users.ts" language="typescript" code={before} className="text-[11px]" />
					</HorizontalSplitLeft>
					<HorizontalSplitRight className="flex flex-col justify-center">
						<Step className="flex flex-col gap-2">
							<p className="text-base text-muted-foreground">After</p>
							<CodeBlock
								title="users.ts"
								language="typescript"
								code={after}
								highlightLines={[[2, 3], 6]}
								className="text-[11px]"
							/>
						</Step>
					</HorizontalSplitRight>
				</HorizontalSplit>
			</Slide>

			<Slide>
				<HeaderWithContent>
					<HeaderWithContentHeader>The same request, twice</HeaderWithContentHeader>
					<HeaderWithContentContent className="min-h-0">
						<Terminal speed={30} className="h-full">
							<TerminalHeader>
								<TerminalTitle>zsh</TerminalTitle>
								<TerminalReplay />
							</TerminalHeader>
							<TerminalContent>
								<TerminalCommand>time curl -s -o /dev/null localhost:3000/users/42</TerminalCommand>
								<TerminalOutput delay={600}>0.143 total</TerminalOutput>
								<TerminalCommand delay={800}>time curl -s -o /dev/null localhost:3000/users/42</TerminalCommand>
								<TerminalOutput variant="success">0.002 total</TerminalOutput>
								<TerminalCommand />
							</TerminalContent>
						</Terminal>
					</HeaderWithContentContent>
				</HeaderWithContent>
			</Slide>

			<Slide>
				<HeaderWithContent>
					<HeaderWithContentHeader>Try to make it serve stale data</HeaderWithContentHeader>
					<HeaderWithContentContent className="flex items-center justify-center">
						<CachePlayground />
					</HeaderWithContentContent>
				</HeaderWithContent>
			</Slide>
		</Deck>
	);
}

// ---------------------------------------------------------------------------
// shadcn/ui guide
// ---------------------------------------------------------------------------

const plans = [
	{ name: "Starter", price: "$0", note: "Up to 3 seats", status: "Unchanged" },
	{ name: "Team", price: "$12", note: "Per seat, per month", status: "New in Q3" },
	{ name: "Enterprise", price: "Custom", note: "SSO and audit log", status: "New in Q3" },
];

export function GuideShadcnDemo() {
	return (
		<Deck keyboard="focus" className={DECK_HEIGHT} showNavigationToast={false} aria-label="Q3 product review">
			<Slide>
				<TitleSlide>
					<TitleSlideHeading>Q3 product review</TitleSlideHeading>
					<TitleSlideSubHeading>What shipped, what slipped, what is next</TitleSlideSubHeading>
					<TitleSlideMeta>Use the arrow keys</TitleSlideMeta>
				</TitleSlide>
			</Slide>
			<Slide>
				<HeaderWithContent>
					<HeaderWithContentHeader>What shipped</HeaderWithContentHeader>
					<HeaderWithContentContent>
						<ul className="grid list-disc gap-3 pl-6">
							<li>Team workspaces</li>
							<Step asChild>
								<li>Usage-based billing</li>
							</Step>
							<Step asChild>
								<li>Audit log export</li>
							</Step>
						</ul>
					</HeaderWithContentContent>
				</HeaderWithContent>
			</Slide>
			<Slide>
				<HeaderWithContent>
					<HeaderWithContentHeader>Pricing after the change</HeaderWithContentHeader>
					<HeaderWithContentContent className="grid content-center gap-6 @2xl/slide:grid-cols-3">
						{plans.map((plan) => (
							<Card key={plan.name}>
								<CardHeader>
									<CardTitle className="text-2xl">{plan.name}</CardTitle>
									<CardDescription className="text-lg">{plan.note}</CardDescription>
								</CardHeader>
								<CardContent>
									<p className="text-4xl font-bold text-foreground @5xl/slide:text-6xl">{plan.price}</p>
								</CardContent>
								<CardFooter>
									<Badge
										variant={plan.status === "Unchanged" ? "secondary" : "default"}
										className="text-sm @5xl/slide:text-lg"
									>
										{plan.status}
									</Badge>
								</CardFooter>
							</Card>
						))}
					</HeaderWithContentContent>
				</HeaderWithContent>
			</Slide>
		</Deck>
	);
}

// ---------------------------------------------------------------------------
// Coding agent guide: the traction slide before and after one follow-up prompt
// ---------------------------------------------------------------------------

const mrrConfig = {
	mrr: { label: "MRR ($k)", color: "var(--chart-1)" },
} satisfies ChartConfig;

export function GuideAgentIterationDemo() {
	return (
		<Deck keyboard="focus" className={DECK_HEIGHT} showNavigationToast={false} aria-label="One slide, before and after a follow-up prompt">
			<Slide>
				<HeaderWithContent>
					<HeaderWithContentHeader>Traction</HeaderWithContentHeader>
					<HeaderWithContentContent className="flex items-center">
						<StatGroup>
							<Stat>
								<StatLabel>Monthly recurring revenue</StatLabel>
								<StatValue>$84K</StatValue>
							</Stat>
							<Stat>
								<StatLabel>Paying teams</StatLabel>
								<StatValue>212</StatValue>
							</Stat>
						</StatGroup>
					</HeaderWithContentContent>
				</HeaderWithContent>
			</Slide>
			<Slide>
				<div className="h-full w-full p-6">
					<SlideChart>
						<SlideChartHeader>
							<SlideChartTitle>MRR grew every month since launch</SlideChartTitle>
							<SlideChartDescription>Monthly recurring revenue, $k</SlideChartDescription>
						</SlideChartHeader>
						<SlideChartContent config={mrrConfig}>
							<BarChart accessibilityLayer data={growth}>
								<CartesianGrid vertical={false} />
								<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
								<YAxis tickLine={false} axisLine={false} width="auto" />
								<ChartTooltip cursor={false} content={<ChartTooltipContent />} />
								<Bar dataKey="mrr" fill="var(--color-mrr)" radius={4} />
							</BarChart>
						</SlideChartContent>
					</SlideChart>
				</div>
			</Slide>
		</Deck>
	);
}
