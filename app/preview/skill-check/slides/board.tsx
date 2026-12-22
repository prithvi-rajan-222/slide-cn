"use client";

import { Whiteboard } from "@/components/ui/slide-cn/whiteboard";

export function BoardSlide() {
	return (
		<Whiteboard
			live
			name="skill-check-questions"
			className="aspect-auto h-full rounded-none border-0"
			aria-label="Whiteboard for questions from the room"
		/>
	);
}
