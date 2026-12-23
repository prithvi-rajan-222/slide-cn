"use client";

import { TalkAgenda } from "../components/talk-agenda";

export function SectionProductSlide() {
	return (
		<div className="flex h-full flex-col justify-center gap-8 p-8 @3xl/slide:gap-12 @3xl/slide:p-12">
			<p className="mx-auto w-full max-w-4xl text-xl font-medium text-muted-foreground @3xl/slide:text-2xl @5xl/slide:text-3xl">
				Next up
			</p>
			<TalkAgenda current={1} />
		</div>
	);
}
