"use client";

import * as React from "react";
import { Database, FileText, Search, Sparkles, User } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Step } from "@/components/ui/slide-cn/step";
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

// Explicit rows and columns: the indexing pipeline sits beside the request path.
const ragNodes: DiagramNode[] = [
	{ id: "user", title: "Question", icon: <User />, column: 0, row: 0 },
	{ id: "retriever", title: "Retriever", description: "Hybrid search", icon: <Search />, column: 1, row: 0 },
	{ id: "llm", title: "Model", description: "Cites sources", icon: <Sparkles />, column: 2, row: 0, variant: "primary" },
	{ id: "store", title: "Vector store", description: "pgvector", icon: <Database />, column: 1, row: 1 },
	{ id: "docs", title: "Documents", description: "Embedded", icon: <FileText />, column: 2, row: 1, variant: "muted" },
];

const ragEdges: DiagramEdge[] = [
	{ from: "user", to: "retriever" },
	{ from: "retriever", to: "llm", label: "top 5", animated: true },
	{ from: "docs", to: "store", dashed: true, label: "nightly" },
	{ from: "retriever", to: "store", bidirectional: true },
];

// Routing: an edge that would run through a node goes round it instead.
const skipNodes: DiagramNode[] = [
	{ id: "a", title: "Client" },
	{ id: "b", title: "Gateway" },
	{ id: "c", title: "Service" },
];
const skipEdges: DiagramEdge[] = [
	{ from: "a", to: "b" },
	{ from: "b", to: "c" },
	{ from: "a", to: "c", label: "direct", dashed: true },
];

const backNodes: DiagramNode[] = [
	{ id: "a", title: "Plan" },
	{ id: "b", title: "Build" },
	{ id: "c", title: "Test" },
	{ id: "d", title: "Ship", variant: "primary" },
];
const backEdges: DiagramEdge[] = [
	{ from: "a", to: "b" },
	{ from: "b", to: "c" },
	{ from: "c", to: "d" },
	{ from: "d", to: "a", label: "feedback", animated: true },
];

const cycleNodes: DiagramNode[] = [
	{ id: "a", title: "Observe" },
	{ id: "b", title: "Decide" },
	{ id: "c", title: "Act" },
	{ id: "x", title: "Logs", variant: "muted" },
	{ id: "y", title: "Metrics", variant: "muted" },
	{ id: "z", title: "Traces", variant: "muted" },
];
const cycleEdges: DiagramEdge[] = [
	{ from: "a", to: "b" },
	{ from: "b", to: "c" },
	{ from: "c", to: "a" },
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
				/>
			</div>
		</div>
	);
}

function Frame({ title, lede, children }: { title: string; lede?: string; children: React.ReactNode }) {
	return (
		<div className="flex h-full flex-col gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
			<div className="flex flex-col gap-2">
				<Heading>{title}</Heading>
				{lede ? <Lede>{lede}</Lede> : null}
			</div>
			<div className="flex min-h-0 flex-1 items-center">{children}</div>
		</div>
	);
}

export default function DiagramPreview() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. The smallest diagram: no positions, no icons */}
				<Slide>
					<Frame title="Three boxes, two arrows">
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
					</Frame>
				</Slide>

				{/* 2. A real architecture: columns come from the edges */}
				<Slide>
					<Frame title="Architecture">
						<Diagram
							aria-label="Web app to edge to API, which talks to a cache, Postgres and a queue"
							nodes={architectureNodes}
							edges={architectureEdges}
						/>
					</Frame>
				</Slide>

				{/* 3. Build it up with the deck's own keys */}
				<Slide>
					<Frame title="Build it up" lede="Press the right arrow. Each press adds a layer, then the deck moves on.">
						<Diagram
							aria-label="The system, built up one layer at a time"
							nodes={buildNodes}
							edges={buildEdges}
						/>
					</Frame>
				</Slide>

				{/* 4. Spotlight: trace a request */}
				<Slide>
					<Frame title="Trace a request" lede="Spotlight mode keeps everything on screen and lights up one hop per press.">
						<Diagram
							aria-label="A request traced from the web app to Postgres"
							nodes={requestNodes}
							edges={requestEdges}
							stepMode="spotlight"
						/>
					</Frame>
				</Slide>

				{/* 5. Steps share the slide with other stepped content */}
				<Slide>
					<Frame title="Steps take turns">
						<div className="flex w-full flex-col gap-8">
							<Step>
								<Lede>First this line appears. Then the diagram builds. Then the last line.</Lede>
							</Step>
							<Diagram
								aria-label="Web app calls the API, which reads from Postgres"
								nodes={[
									{ id: "web", title: "Web app" },
									{ id: "api", title: "API", step: 1 },
									{ id: "db", title: "Postgres", step: 3 },
								]}
								edges={[
									{ from: "web", to: "api" },
									{ from: "api", to: "db" },
								]}
							/>
							<Step>
								<Lede>Steps 1 and 3 were two presses, not three.</Lede>
							</Step>
						</div>
					</Frame>
				</Slide>

				{/* 6. Controlled step, driven by other content on the slide */}
				<Slide>
					<ControlledSteps />
				</Slide>

				{/* 7. Next to text in a split: it turns top to bottom to stay large */}
				<Slide>
					<HorizontalSplit className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<HorizontalSplit.Left className="flex flex-col justify-center gap-4">
							<Heading>In a split</Heading>
							<Lede>
								Half a slide is too narrow for four columns, so the flow turns top to bottom on
								its own and the text stays large.
							</Lede>
						</HorizontalSplit.Left>
						<HorizontalSplit.Right className="flex items-center justify-center">
							<Diagram
								className="h-full"
								aria-label="A request traced from the web app to Postgres"
								nodes={requestNodes}
								edges={requestEdges}
							/>
						</HorizontalSplit.Right>
					</HorizontalSplit>
				</Slide>

				{/* 8. Explicit rows and columns, and every edge style */}
				<Slide>
					<Frame title="Place nodes yourself" lede="Grid positions, not pixels. Dashed, labelled, animated and two-way edges are one prop each.">
						<Diagram
							aria-label="Retrieval augmented generation pipeline"
							nodes={ragNodes}
							edges={ragEdges}
						/>
					</Frame>
				</Slide>

				{/* 9. A skip edge goes over the node in its way */}
				<Slide>
					<Frame title="Skip edge" lede="Client to Service would run behind Gateway, so it travels in a lane above.">
						<Diagram aria-label="Client, gateway and service, with a direct edge" nodes={skipNodes} edges={skipEdges} />
					</Frame>
				</Slide>

				{/* 10. A back edge returns underneath */}
				<Slide>
					<Frame title="Back edge" lede="The return path runs under the row instead of through it.">
						<Diagram aria-label="Plan, build, test, ship, and back to plan" nodes={backNodes} edges={backEdges} />
					</Frame>
				</Slide>

				{/* 11. A cycle lays out as a line, and loose nodes stay in the first column */}
				<Slide>
					<Frame title="Cycle and loose nodes" lede="A loop is laid out as a line with one return edge. Unconnected nodes stack in the first column.">
						<Diagram aria-label="Observe, decide, act loop with three data sources" nodes={cycleNodes} edges={cycleEdges} />
					</Frame>
				</Slide>

				{/* 12. Inside a card */}
				<Slide>
					<div className="flex h-full items-center justify-center p-6 @3xl/slide:p-12">
						<Card className="w-full">
							<CardHeader>
								<CardTitle>Inside a card</CardTitle>
								<CardDescription>
									Edge labels are chips with their own surface, so they read on any background.
								</CardDescription>
							</CardHeader>
							<CardContent>
								<Diagram
									aria-label="A question goes to the retriever, then the model, with a vector store fed from documents"
									nodes={ragNodes}
									edges={ragEdges}
								/>
							</CardContent>
						</Card>
					</div>
				</Slide>

				{/* 13. Interactive: a map too big to read at once */}
				<Slide>
					<Frame title="Pan and zoom" lede="With interactive, drag the canvas and scroll to zoom into one corner of a big system.">
						<Diagram
							interactive
							className="h-full"
							aria-label="Web app to edge to API, which talks to a cache, Postgres and a queue"
							nodes={architectureNodes}
							edges={architectureEdges}
						/>
					</Frame>
				</Slide>
			</Deck>
		</div>
	);
}
