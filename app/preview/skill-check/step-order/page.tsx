"use client";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Diagram, type DiagramEdge, type DiagramNode } from "@/components/ui/slide-cn/diagram";
import { Slide } from "@/components/ui/slide-cn/slide";
import { Step } from "@/components/ui/slide-cn/step";

const nodes: DiagramNode[] = [
	{ id: "a", title: "A" },
	{ id: "b", title: "B", step: 1 },
	{ id: "c", title: "C", step: 2 },
];
const edges: DiagramEdge[] = [
	{ from: "a", to: "b" },
	{ from: "b", to: "c" },
];

export default function Page() {
	return (
		<div className="fixed inset-0">
			<Deck>
				<Slide>
					<div className="flex h-full flex-col gap-6 p-12">
						<Step data-id="first">First</Step>
						<Step data-id="wrap">
							<Diagram aria-label="test" nodes={nodes} edges={edges} />
						</Step>
						<Step data-id="outer">
							Outer
							<Step data-id="inner">Inner</Step>
						</Step>
					</div>
				</Slide>
			</Deck>
		</div>
	);
}
