"use client";

import { Deck } from "@/components/ui/slide-cn/deck";
import { existingSlides } from "./slides";

export default function ExistingPreviewPage() {
	return (
		<div className="fixed inset-0">
			<Deck>{existingSlides}</Deck>
		</div>
	);
}
