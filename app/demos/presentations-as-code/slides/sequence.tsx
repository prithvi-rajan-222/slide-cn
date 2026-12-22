"use client";

import { FileCode2, GitPullRequest, Globe, Presentation } from "lucide-react";

import { Diagram, type DiagramEdge, type DiagramNode } from "@/components/ui/slide-cn/diagram";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import { Step } from "@/components/ui/slide-cn/step";

import { Hint, frame, headingClass, ledeClass } from "../parts";

// The order of the build is the `step` numbers. Nothing else.
const nodes: DiagramNode[] = [
	{ id: "write", title: "Write", description: "slides/*.tsx", icon: <FileCode2 /> },
	{ id: "review", title: "Review", description: "Pull request", icon: <GitPullRequest />, step: 1 },
	{ id: "preview", title: "Preview", description: "Link per branch", icon: <Globe />, step: 2 },
	{ id: "present", title: "Present", description: "Just a URL", icon: <Presentation />, variant: "primary", step: 3 },
];

const edges: DiagramEdge[] = [
	{ from: "write", to: "review", label: "git push" },
	{ from: "review", to: "preview", label: "CI" },
	{ from: "preview", to: "present", label: "merge", animated: true },
];

export function SequenceSlideContent() {
	return (
		<HeaderWithContent className={frame}>
			<div className="flex flex-col gap-3">
				<HeaderWithContentHeader className={headingClass}>
					It ships like software.
				</HeaderWithContentHeader>
				<p className={ledeClass}>
					A deck is a route in your app. It goes through the same review and the same deploy.
				</p>
				<Hint>Go forward to build the pipeline. Go back to take it apart.</Hint>
			</div>
			<HeaderWithContentContent className="flex min-h-0 flex-col justify-center gap-6 @5xl/slide:gap-12 @5xl/slide:pb-10">
				{/* A set height on a phone, so the whole pipeline is on screen while it builds */}
				<div className="flex h-[30rem] items-center justify-center @3xl/slide:h-auto @3xl/slide:min-h-0">
					<Diagram
						aria-label="How a deck ships: write, review, preview, present"
						nodes={nodes}
						edges={edges}
						className="max-h-full"
					/>
				</div>
				<Step className="text-lg text-foreground @5xl/slide:text-center @5xl/slide:text-2xl">
					The build order is code too: one <code className="rounded-md bg-muted px-[0.4em] py-[0.1em] font-mono text-[0.85em]">step</code> number per box, and the arrow keys do the rest.
				</Step>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
