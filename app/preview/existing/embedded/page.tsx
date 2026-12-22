"use client";

import { Deck } from "@/components/ui/slide-cn/deck";
import { existingSlides } from "../slides";

/** The same slides in a small embedded deck, to check container sizing. */
export default function ExistingEmbeddedPreviewPage() {
	return (
		<main className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
			<h1 className="text-2xl font-bold">Existing components, embedded</h1>
			<p className="text-muted-foreground">
				A 24rem tall deck in a 48rem column. Click it, then use the arrow keys.
			</p>
			<div className="relative h-96 overflow-hidden rounded-lg border">
				<Deck keyboard="focus" className="h-96" showNavigationToast={false}>
					{existingSlides}
				</Deck>
			</div>
		</main>
	);
}
