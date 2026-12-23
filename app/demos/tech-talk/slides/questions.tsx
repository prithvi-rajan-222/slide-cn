"use client";

import { Whiteboard } from "@/components/ui/slide-cn/whiteboard";

import { TALK } from "../data";
import { type } from "../frame";
import { stampedeSketch } from "../sketch";

export function QuestionsSlide() {
	return (
		<div className={`flex h-full flex-col gap-4 ${type.padding} @[88rem]/slide:py-8`}>
			<div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
				<h1 className={type.heading}>Questions</h1>
				<p className="text-lg text-muted-foreground">
					{TALK.speaker}. The board is live: draw on it, then press Esc to get the arrow keys back.
				</p>
			</div>
			{/* Starts from the sketch shown earlier, so an answer can be drawn on top of it. */}
			<Whiteboard
				live
				name="tech-talk-questions"
				scene={stampedeSketch}
				theme="dark"
				className="aspect-auto min-h-[28rem] flex-1"
				aria-label="Whiteboard for questions, starting from the stampede sketch"
			/>
		</div>
	);
}
