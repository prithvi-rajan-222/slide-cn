"use client";

import { Deck } from "@/components/ui/slide-cn/deck";
import { existingSlides } from "../slides";

/** The same slides in small embedded decks, to check container sizing. */
export default function ExistingEmbeddedPreviewPage() {
	return (
		<main className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-6">
			<h1 className="text-2xl font-bold">Existing components, embedded</h1>
			<p className="text-muted-foreground">
				A 24rem tall deck in a 48rem column, then the same deck 35rem (560px) wide. Click one,
				then use the arrow keys. Tall slides scroll inside the deck.
			</p>
			<div className="relative h-96 overflow-hidden rounded-lg border">
				<Deck keyboard="focus" className="h-96" showNavigationToast={false} aria-label="Wide embed">
					{existingSlides}
				</Deck>
			</div>
			<div className="relative h-96 w-[35rem] max-w-full overflow-hidden rounded-lg border">
				<Deck keyboard="focus" className="h-96" showNavigationToast={false} aria-label="Narrow embed">
					{existingSlides}
				</Deck>
			</div>
		</main>
	);
}
