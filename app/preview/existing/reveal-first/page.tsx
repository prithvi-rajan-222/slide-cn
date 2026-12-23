import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { Reveal } from "@/components/ui/slide-cn/reveal";

/** Reveal on a server-rendered first slide: the case that must hydrate cleanly under reduced motion. */
export default function RevealFirstPreviewPage() {
	return (
		<div className="fixed inset-0">
			<Deck>
				<Slide>
					<div className="grid h-full content-center gap-6 p-10 @3xl/slide:grid-cols-2">
						<Reveal>
							<Card>
								<CardHeader>
									<CardTitle>Hidden by default</CardTitle>
									<CardDescription>Server-rendered, then revealed on click</CardDescription>
								</CardHeader>
							</Card>
						</Reveal>
						<Reveal defaultRevealed>
							<Card>
								<CardHeader>
									<CardTitle>defaultRevealed</CardTitle>
									<CardDescription>Must be visible with no cover, with or without reduced motion</CardDescription>
								</CardHeader>
							</Card>
						</Reveal>
					</div>
				</Slide>
			</Deck>
		</div>
	);
}
