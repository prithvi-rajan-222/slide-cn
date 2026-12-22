"use client";

import * as React from "react";
import { Database, FileText, Search, Sparkles, User } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { HorizontalSplit } from "@/components/ui/slide-cn/horizontal-split";
import { Diagram, type DiagramEdge, type DiagramNode } from "@/components/ui/slide-cn/diagram";
import {
	architectureEdges,
	architectureNodes,
	buildEdges,
	buildNodes,
	requestEdges,
	requestNodes,
} from "@/components/docs/diagram-demos";

function Heading({ children }: { children: React.ReactNode }) {
	return (
		<h2 className="text-2xl font-bold tracking-tight @3xl/slide:text-5xl">{children}</h2>
	);
}

function Lede({ children }: { children: React.ReactNode }) {
	return (
		<p className="text-base text-muted-foreground @3xl/slide:text-xl">{children}</p>
	);
}

const ragNodes: DiagramNode[] = [
	{ id: "user", title: "Question", icon: <User />, column: 0, row: 0 },
	{ id: "docs", title: "Documents", description: "Chunked, embedded", icon: <FileText />, column: 0, row: 1, variant: "muted" },
	{ id: "retriever", title: "Retriever", description: "Hybrid search", icon: <Search />, column: 1, row: 0 },
	{ id: "store", title: "Vector store", description: "pgvector", icon: <Database />, column: 1, row: 1 },
	{ id: "llm", title: "Model", description: "Cites its sources", icon: <Sparkles />, column: 2, row: 0, variant: "primary" },
];

const ragEdges: DiagramEdge[] = [
	{ from: "user", to: "retriever" },
	{ from: "retriever", to: "llm", label: "top 5", animated: true },
	{ from: "docs", to: "store", dashed: true, label: "nightly" },
	{ from: "retriever", to: "store", bidirectional: true },
];

function ControlledSteps() {
	const [step, setStep] = React.useState(0);
	const notes = [
		"Everything is visible until you start.",
		"The browser sends the request to the edge.",
		"The edge checks the session and forwards it.",
		"The API looks in the cache first. It misses.",
		"So it asks Postgres, then fills the cache.",
	];
	return (
		<div className="flex h-full flex-col gap-6 p-6 @3xl/slide:gap-8 @3xl/slide:p-12">
			<Heading>Driven from outside</Heading>
			<div className="flex flex-wrap items-center gap-3">
				<Button variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))}>
					Back
				</Button>
				<Button onClick={() => setStep((s) => Math.min(4, s + 1))}>Next hop</Button>
				<Lede>{notes[step]}</Lede>
			</div>
			<div className="flex min-h-0 flex-1 items-center">
				<Diagram
					aria-label="A request traced from the web app to Postgres"
					nodes={requestNodes}
					edges={requestEdges}
					stepMode="spotlight"
					step={step}
					onStepChange={setStep}
				/>
			</div>
		</div>
	);
}

export default function DiagramPreview() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. The smallest diagram: no positions, no icons */}
				<Slide>
					<div className="flex h-full flex-col justify-center gap-10 p-6 @3xl/slide:gap-16 @3xl/slide:p-12">
						<Heading>Three boxes, two arrows</Heading>
						<Diagram
							aria-label="Web app calls the API, which reads from Postgres"
							nodes={[
								{ id: "web", title: "Web app" },
								{ id: "api", title: "API" },
								{ id: "db", title: "Postgres" },
							]}
							edges={[
								{ from: "web", to: "api" },
								{ from: "api", to: "db" },
							]}
						/>
					</div>
				</Slide>

				{/* 2. A real architecture: columns come from the edges */}
				<Slide>
					<div className="flex h-full flex-col gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<Heading>Architecture</Heading>
						<div className="flex min-h-0 flex-1 items-center">
							<Diagram
								aria-label="Web app to edge to API, which talks to a cache, Postgres and a queue"
								nodes={architectureNodes}
								edges={architectureEdges}
							/>
						</div>
					</div>
				</Slide>

				{/* 3. Build it up: click or press the right arrow */}
				<Slide>
					<div className="flex h-full flex-col gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<div className="flex flex-col gap-2">
							<Heading>Build it up</Heading>
							<Lede>Arrow keys reveal one layer at a time, then move to the next slide.</Lede>
						</div>
						<div className="flex min-h-0 flex-1 items-center">
							<Diagram
								autoFocus
								aria-label="The system, built up one layer at a time"
								nodes={buildNodes}
								edges={buildEdges}
							/>
						</div>
					</div>
				</Slide>

				{/* 4. Spotlight: trace a request */}
				<Slide>
					<div className="flex h-full flex-col gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<div className="flex flex-col gap-2">
							<Heading>Trace a request</Heading>
							<Lede>Spotlight mode keeps everything on screen and lights up one hop per step.</Lede>
						</div>
						<div className="flex min-h-0 flex-1 items-center">
							<Diagram
								autoFocus
								aria-label="A request traced from the web app to Postgres"
								nodes={requestNodes}
								edges={requestEdges}
								stepMode="spotlight"
							/>
						</div>
					</div>
				</Slide>

				{/* 5. Controlled step, driven by other content on the slide */}
				<Slide>
					<ControlledSteps />
				</Slide>

				{/* 6. Next to text in a split */}
				<Slide>
					<HorizontalSplit ratio={0.4} className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<HorizontalSplit.Left className="flex flex-col justify-center gap-4">
							<Heading>Retrieval, then generation</Heading>
							<Lede>
								Explicit rows and columns place the indexing pipeline under the request path.
								Dashed, labelled and two-way edges are one prop each.
							</Lede>
						</HorizontalSplit.Left>
						<HorizontalSplit.Right className="flex items-center">
							<Diagram
								aria-label="Retrieval augmented generation pipeline"
								nodes={ragNodes}
								edges={ragEdges}
							/>
						</HorizontalSplit.Right>
					</HorizontalSplit>
				</Slide>

				{/* 7. Inside a card, and interactive */}
				<Slide>
					<div className="flex h-full items-center justify-center p-6 @3xl/slide:p-12">
						<Card className="w-full max-w-6xl [--diagram-surface:var(--card)]">
							<CardHeader>
								<CardTitle>Pan and zoom</CardTitle>
								<CardDescription>
									With <code>interactive</code> the audience can drag the canvas and scroll to zoom.
								</CardDescription>
							</CardHeader>
							<CardContent>
								<Diagram
									interactive
									aria-label="Web app to edge to API, which talks to a cache, Postgres and a queue"
									nodes={architectureNodes}
									edges={architectureEdges}
								/>
							</CardContent>
						</Card>
					</div>
				</Slide>

				{/* 8. Forced top to bottom */}
				<Slide>
					<HorizontalSplit ratio={0.6} className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<HorizontalSplit.Left className="flex flex-col justify-center gap-4">
							<Heading>Top to bottom</Heading>
							<Lede>
								Set <code>orientation</code> to turn the flow. Narrow slides do it on their own.
							</Lede>
						</HorizontalSplit.Left>
						<HorizontalSplit.Right className="flex items-center justify-center">
							<Diagram
								orientation="vertical"
								className="h-full"
								aria-label="A request traced from the web app to Postgres"
								nodes={requestNodes}
								edges={requestEdges}
								stepMode="spotlight"
							/>
						</HorizontalSplit.Right>
					</HorizontalSplit>
				</Slide>
			</Deck>
		</div>
	);
}
