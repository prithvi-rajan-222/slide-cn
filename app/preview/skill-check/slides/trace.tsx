"use client";

import { Cpu, Database, HardDrive, Laptop, Server } from "lucide-react";

import { Diagram, type DiagramEdge, type DiagramNode } from "@/components/ui/slide-cn/diagram";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";

// Placeholder data: replace before presenting
const nodes: DiagramNode[] = [
	{ id: "cli", title: "nw CLI", icon: <Laptop /> },
	{ id: "api", title: "Build API", icon: <Server /> },
	{ id: "cache", title: "Remote cache", icon: <Database /> },
	{ id: "workers", title: "Workers", icon: <Cpu /> },
	{ id: "store", title: "Artifact store", icon: <HardDrive />, variant: "muted" },
];

const traceEdges: DiagramEdge[] = [
	{ from: "cli", to: "api", label: "1. plan", step: 1 },
	{ from: "api", to: "cache", label: "2. miss", step: 2 },
	{ from: "api", to: "workers", label: "3. build", step: 3, animated: true },
	{ from: "workers", to: "store", label: "4. upload", step: 4 },
	{ from: "cache", to: "store", dashed: true },
];

export function TraceSlide() {
	return (
		<HeaderWithContent className="p-12">
			<HeaderWithContentHeader>A cache miss costs four hops</HeaderWithContentHeader>
			<HeaderWithContentContent className="flex min-h-0 items-center">
				<Diagram
					stepMode="spotlight"
					orientation="horizontal"
					aria-label="A cache miss, hop by hop: plan, lookup, build on a worker, upload to the artifact store"
					nodes={nodes}
					edges={traceEdges}
				/>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
