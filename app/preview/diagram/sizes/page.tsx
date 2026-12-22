"use client";

import * as React from "react";
import { Box } from "lucide-react";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { Diagram, type DiagramEdge, type DiagramNode } from "@/components/ui/slide-cn/diagram";

/** A grid of `columns` by `rows` nodes, each wired to the node on its right. */
function grid(columns: number, rows: number, labels = false) {
	const nodes: DiagramNode[] = [];
	const edges: DiagramEdge[] = [];
	for (let row = 0; row < rows; row++) {
		for (let column = 0; column < columns; column++) {
			const id = `${column}-${row}`;
			nodes.push({
				id,
				title: `Service ${row * columns + column + 1}`,
				description: "Two replicas",
				icon: <Box />,
				column,
				row,
			});
			if (column > 0) {
				edges.push({ from: `${column - 1}-${row}`, to: id, label: labels && row === 0 ? "gRPC" : undefined });
			}
		}
	}
	return { nodes, edges };
}

const cases = [
	{ title: "4 columns, 1 row", ...grid(4, 1) },
	{ title: "4 columns, 1 row, labels", ...grid(4, 1, true) },
	{ title: "4 columns, 2 rows (8 nodes)", ...grid(4, 2) },
	{ title: "4 columns, 3 rows (12 nodes)", ...grid(4, 3) },
	{ title: "4 columns, 4 rows (16 nodes)", ...grid(4, 4) },
	{ title: "5 columns, 1 row", ...grid(5, 1) },
	{ title: "2 columns, 1 row", ...grid(2, 1) },
];

/** How large a diagram draws as it grows. Open at 1280x720 and 1440x900. */
export default function DiagramSizesPreview() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{cases.map((item) => (
					<Slide key={item.title}>
						<div className="flex h-full flex-col gap-6 p-6 @3xl/slide:gap-8 @3xl/slide:p-12">
							<h2 className="text-2xl font-bold tracking-tight @3xl/slide:text-5xl">{item.title}</h2>
							<div className="flex min-h-0 flex-1 items-center">
								<Diagram aria-label={item.title} nodes={item.nodes} edges={item.edges} />
							</div>
						</div>
					</Slide>
				))}
			</Deck>
		</div>
	);
}
