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
	{ id: "cli", title: "nw CLI", description: "Laptop and CI", icon: <Laptop /> },
	{ id: "api", title: "Build API", description: "Plans the graph", icon: <Server />, variant: "primary", step: 1 },
	{ id: "cache", title: "Remote cache", description: "93% hit rate", icon: <Database />, step: 2 },
	{ id: "workers", title: "Workers", description: "4 to 64", icon: <Cpu />, step: 3 },
	{ id: "store", title: "Artifact store", description: "Object storage", icon: <HardDrive />, variant: "muted", step: 3 },
];

const edges: DiagramEdge[] = [
	{ from: "cli", to: "api", label: "plan" },
	{ from: "api", to: "cache", label: "lookup", bidirectional: true },
	{ from: "api", to: "workers", label: "miss", animated: true },
	{ from: "cache", to: "store", dashed: true },
	{ from: "workers", to: "store", label: "upload" },
];

export function ArchitectureSlide() {
	return (
		<HeaderWithContent className="p-12">
			<HeaderWithContentHeader>The cache sits in front of every worker</HeaderWithContentHeader>
			<HeaderWithContentContent className="flex min-h-0 items-center">
				<Diagram
					aria-label="The CLI calls the Build API, which looks up the remote cache and sends misses to workers. Both use the artifact store."
					nodes={nodes}
					edges={edges}
				/>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
