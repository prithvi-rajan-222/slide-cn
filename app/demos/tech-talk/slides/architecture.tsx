"use client";

import { Database, MonitorSmartphone, Server, ShieldCheck, Zap } from "lucide-react";

import { Diagram, type DiagramEdge, type DiagramNode } from "@/components/ui/slide-cn/diagram";
import { Step } from "@/components/ui/slide-cn/step";

import { SYSTEM } from "../data";
import { Frame } from "../frame";

// Each press of the next key adds one layer, in the order the system grew.
const nodes: DiagramNode[] = [
	{ id: "checkout", title: "Checkout", description: "Web and apps", icon: <MonitorSmartphone /> },
	{ id: "edge", title: "Edge", description: "Auth, limits", icon: <ShieldCheck />, step: 1 },
	{
		id: "api",
		title: "quote-api",
		description: `${SYSTEM.pods} pods`,
		icon: <Server />,
		variant: "primary",
		step: 1,
	},
	{ id: "cache", title: "Redis", description: `Rules, ${SYSTEM.ttlSeconds} s TTL`, icon: <Zap />, step: 3 },
	{ id: "db", title: "Postgres", description: `${SYSTEM.rebuildMs} ms query`, icon: <Database />, step: 2 },
];

const edges: DiagramEdge[] = [
	{ from: "checkout", to: "edge", label: "GET /quote" },
	{ from: "edge", to: "api" },
	{ from: "api", to: "cache", label: "first" },
	{ from: "api", to: "db", label: "on a miss" },
];

export function ArchitectureSlide() {
	return (
		<Frame
			heading="quote-api prices every cart before checkout"
			lede="Prices come from a set of rules per region. Working the rules out is slow, so we cache them."
		>
			<div className="flex flex-1 items-center @3xl/slide:min-h-0">
				<Diagram
					aria-label="Checkout calls the edge, which calls quote-api. quote-api reads pricing rules from Redis first and from Postgres on a miss."
					nodes={nodes}
					edges={edges}
				/>
			</div>
			<Step className="text-muted-foreground">
				{SYSTEM.peakRps.toLocaleString("en-US")} requests a second at peak. Each pod keeps {SYSTEM.poolSize}{" "}
				database connections.
			</Step>
		</Frame>
	);
}
