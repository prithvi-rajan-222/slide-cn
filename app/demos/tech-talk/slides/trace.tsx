"use client";

import { Database, MonitorSmartphone, Rows3, Server, Zap } from "lucide-react";

import { Diagram, type DiagramEdge, type DiagramNode } from "@/components/ui/slide-cn/diagram";
import { useSlideSteps } from "@/components/ui/slide-cn/slide";

import { SYSTEM } from "../data";
import { Frame } from "../frame";

const nodes: DiagramNode[] = [
	{ id: "checkout", title: "Checkout", icon: <MonitorSmartphone />, column: 0, row: 0.5 },
	{ id: "api", title: "quote-api", icon: <Server />, variant: "primary", column: 1, row: 0.5 },
	{ id: "cache", title: "Redis", description: "Key expired", icon: <Zap />, column: 2, row: 0 },
	{ id: "pool", title: "Pool", description: `${SYSTEM.poolSize} of ${SYSTEM.poolSize} busy`, icon: <Rows3 />, column: 2, row: 1 },
	{ id: "db", title: "Postgres", icon: <Database />, column: 3, row: 1 },
];

const edges: DiagramEdge[] = [
	{ from: "checkout", to: "api", label: "GET /quote", step: 1 },
	{ from: "api", to: "cache", label: "miss", step: 2 },
	{ from: "api", to: "pool", label: "wait", step: 3 },
	{ from: "pool", to: "db", label: "rebuild", step: 4 },
	{ from: "db", to: "cache", label: "SET", step: 5, dashed: true },
];

// One line per hop. The clock is the request's own: 0 is when it arrived.
const hops = [
	{ at: "before", text: "The rules key expired 3 ms ago. Nothing looks wrong yet." },
	{ at: "0 ms", text: "A cart asks for a price." },
	{ at: "1 ms", text: "Redis has nothing. It has nothing for the 59 requests behind this one either." },
	{ at: "2 ms", text: "Every connection is already running the rebuild for someone else. Ours waits in line." },
	{ at: "452 ms", text: "A connection frees up. We run the query that has just finished for 20 other requests." },
	{ at: "902 ms", text: "We write the value the cache has already held for 450 ms. Then we answer." },
];

export function TraceSlide() {
	// The diagram is controlled, so this slide claims the steps itself and can show
	// a caption that moves with the spotlight.
	const hop = useSlideSteps(hops.length - 1);

	return (
		<Frame heading="One request, 3 ms too late">
			<div className="flex flex-1 items-center @3xl/slide:min-h-0">
				<Diagram
					stepMode="spotlight"
					step={hop}
					aria-label="A request that arrives just after the key expires: it misses in Redis, waits for a database connection, rebuilds the rules in Postgres, and writes them back."
					nodes={nodes}
					edges={edges}
				/>
			</div>
			<p aria-live="polite" className="grid min-h-[4.5em] grid-cols-[5.5em_minmax(0,1fr)] items-baseline gap-x-4 @3xl/slide:min-h-[3em]">
				<span className="font-mono font-semibold text-primary tabular-nums">{hops[hop].at}</span>
				<span>{hops[hop].text}</span>
			</p>
		</Frame>
	);
}
