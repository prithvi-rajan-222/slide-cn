"use client";

import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import { Whiteboard } from "@/components/ui/slide-cn/whiteboard";

import { Hint, frame, headingClass } from "../parts";

export function WhiteboardSlideContent() {
	return (
		<HeaderWithContent className={`${frame} @5xl/slide:gap-6 @5xl/slide:pt-10`}>
			<div className="flex flex-col gap-3 @4xl/slide:flex-row @4xl/slide:items-end @4xl/slide:justify-between @4xl/slide:gap-10">
				<HeaderWithContentHeader className={headingClass}>
					Someone asks a question. Draw the answer.
				</HeaderWithContentHeader>
				<Hint className="shrink-0">Draw on the board. Esc, or Done drawing, returns to the slides.</Hint>
			</div>
			<HeaderWithContentContent className="flex min-h-0 flex-col">
				<Whiteboard
					live
					name="presentations-as-code"
					aria-label="Whiteboard"
					className="aspect-auto min-h-[26rem] flex-1 bg-card @3xl/slide:min-h-0 [&_[data-slot=whiteboard-bar]]:text-lg"
				/>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
