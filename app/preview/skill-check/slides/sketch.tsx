"use client";

import { FlaskConical, PencilLine, Rocket } from "lucide-react";

import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";
import { Whiteboard, type WhiteboardScene } from "@/components/ui/slide-cn/whiteboard";

// Placeholder data: replace before presenting
const history = [
	{ label: "March", text: "Sketched on a whiteboard", icon: PencilLine },
	{ label: "June", text: "Beta with five teams", icon: FlaskConical },
	{ label: "September", text: "Generally available", icon: Rocket },
];

const scene: WhiteboardScene = {
	elements: [
		{ id: "laptop", type: "rectangle", x: 0, y: 0, width: 200, height: 90, backgroundColor: "#a5d8ff" },
		{ id: "cache", type: "rectangle", x: 320, y: 0, width: 200, height: 90, backgroundColor: "#b2f2bb" },
		{ id: "ci", type: "rectangle", x: 640, y: 0, width: 200, height: 90, backgroundColor: "#ffec99" },
		{ id: "laptop-cache", type: "arrow", x: 200, y: 45, width: 120, height: 0, points: [[0, 0], [120, 0]] },
		{ id: "cache-ci", type: "arrow", x: 520, y: 45, width: 120, height: 0, points: [[0, 0], [120, 0]] },
		{ id: "t-laptop", type: "text", x: 60, y: 30, width: 80, height: 30, text: "Laptop", fontSize: 24, fontFamily: 5 },
		{ id: "t-cache", type: "text", x: 385, y: 30, width: 70, height: 30, text: "Cache", fontSize: 24, fontFamily: 5 },
		{ id: "t-ci", type: "text", x: 725, y: 30, width: 30, height: 30, text: "CI", fontSize: 24, fontFamily: 5 },
		{ id: "t-note", type: "text", x: 280, y: 130, width: 280, height: 30, text: "same hash = same output", fontSize: 24, fontFamily: 5 },
	],
};

export function SketchSlide() {
	return (
		<HorizontalSplit ratio={0.4} className="gap-8 p-8 @3xl/slide:gap-12 @3xl/slide:p-12">
			<HorizontalSplitLeft className="flex flex-col justify-center gap-8">
				<h2 className="text-3xl font-bold @3xl/slide:text-4xl @5xl/slide:text-6xl">From sketch to GA in six months</h2>
				<Timeline orientation="vertical" align="left">
					{history.map((item) => (
						<TimelineItem key={item.label} label={item.label} marker={<item.icon aria-hidden />}>
							{item.text}
						</TimelineItem>
					))}
				</Timeline>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex min-h-0 items-center justify-center">
				<Whiteboard scene={scene} className="h-full" aria-label="The original sketch: a laptop and CI share one cache, keyed by content hash" />
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
