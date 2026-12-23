import type { WhiteboardScene } from "@/components/ui/slide-cn/whiteboard";

/**
 * The whiteboard sketch from the talk, written as data.
 *
 * A scene is normally drawn on excalidraw.com and saved as JSON. This one is small
 * enough to build with three helpers, which keeps it readable in a pull request.
 * Colours are Excalidraw's light palette; the dark theme inverts them when it draws.
 */

const INK = "#1e1e1e";
const RED = "#e03131";

let count = 0;

function element(type: string, x: number, y: number, width: number, height: number, extra: object) {
	count += 1;
	return {
		id: `el-${count}`,
		type,
		x,
		y,
		width,
		height,
		angle: 0,
		strokeColor: INK,
		backgroundColor: "transparent",
		fillStyle: "hachure",
		strokeWidth: 2,
		strokeStyle: "solid",
		roughness: 1,
		opacity: 100,
		groupIds: [],
		frameId: null,
		index: `a${count.toString(36).padStart(2, "0")}`,
		roundness: null,
		seed: 7919 * count,
		isDeleted: false,
		boundElements: null,
		...extra,
	};
}

function label(x: number, y: number, text: string, fontSize = 26, strokeColor = INK) {
	const lines = text.split("\n");
	const width = Math.max(...lines.map((line) => line.length)) * fontSize * 0.55;
	return element("text", x, y, width, lines.length * fontSize * 1.25, {
		strokeColor,
		fillStyle: "solid",
		text,
		originalText: text,
		fontSize,
		fontFamily: 5,
		textAlign: "left",
		verticalAlign: "top",
		containerId: null,
		autoResize: true,
		lineHeight: 1.25,
	});
}

function box(x: number, y: number, width: number, height: number, backgroundColor: string, text: string) {
	const fontSize = 26;
	const textWidth = text.length * fontSize * 0.55;
	return [
		element("rectangle", x, y, width, height, { backgroundColor, roundness: { type: 3 } }),
		label(x + (width - textWidth) / 2, y + (height - fontSize * 1.25) / 2, text, fontSize),
	];
}

function arrow(x: number, y: number, dx: number, dy: number, extra: object = {}) {
	return element("arrow", x, y, Math.abs(dx), Math.abs(dy), {
		fillStyle: "solid",
		points: [
			[0, 0],
			[dx, dy],
		],
		lastCommittedPoint: null,
		startBinding: null,
		endBinding: null,
		startArrowhead: null,
		endArrowhead: "arrow",
		elbowed: false,
		...extra,
	});
}

export const stampedeSketch: WhiteboardScene = {
	elements: [
		label(0, 0, "when the key expires", 30),
		// The cache over time: fresh, a 450 ms hole, fresh again.
		...box(0, 95, 170, 60, "#b2f2bb", "fresh"),
		...box(190, 95, 230, 60, "#ffc9c9", "60 misses"),
		...box(440, 95, 200, 60, "#b2f2bb", "fresh"),
		arrow(180, 50, 0, 125, { strokeColor: RED, strokeStyle: "dashed", endArrowhead: null, type: "line" }),
		label(194, 52, "t = 30 s", 24, RED),
		// Every miss goes to the database on its own.
		...[215, 260, 305, 350, 395].map((x) => arrow(x, 165, 0, 68)),
		...box(190, 245, 230, 70, "#ffec99", "pool of 20"),
		arrow(424, 280, 46, 0),
		...box(475, 245, 165, 70, "#a5d8ff", "Postgres"),
		label(28, 252, "40 wait\nin line", 24, RED),
		label(0, 345, "each one runs the same 450 ms query", 26, RED),
	],
	appState: { viewBackgroundColor: "#ffffff" },
	files: {},
};
