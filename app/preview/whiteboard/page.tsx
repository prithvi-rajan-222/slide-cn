"use client";

import * as React from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { HorizontalSplit } from "@/components/ui/slide-cn/horizontal-split";
import { Whiteboard, preloadWhiteboard } from "@/components/ui/slide-cn/whiteboard";
import { sampleScene } from "@/components/docs/diagram-demos";

function Heading({ children }: { children: React.ReactNode }) {
	return (
		<h2 className="text-2xl font-bold tracking-tight @3xl/slide:text-5xl">{children}</h2>
	);
}

function Lede({ children }: { children: React.ReactNode }) {
	return (
		<p className="text-base text-muted-foreground @3xl/slide:text-xl">{children}</p>
	);
}

export default function WhiteboardPreview() {
	// Fetch Excalidraw as the deck opens, so the live slides do not wait for it.
	React.useEffect(() => preloadWhiteboard(), []);

	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. A saved sketch, shown as a static SVG */}
				<Slide>
					<div className="flex h-full flex-col gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<div className="flex flex-col gap-2">
							<Heading>A sketch from Excalidraw</Heading>
							<Lede>Saved as JSON, drawn as an SVG. It follows the theme and scales to the slide.</Lede>
						</div>
						<div className="flex min-h-0 flex-1 items-center justify-center">
							<Whiteboard
								scene={sampleScene}
								className="h-full"
								aria-label="Hand-drawn sketch: browser to API, then Postgres and Redis"
							/>
						</div>
					</div>
				</Slide>

				{/* 2. Next to text */}
				<Slide>
					<HorizontalSplit ratio={0.4} className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<HorizontalSplit.Left className="flex flex-col justify-center gap-4">
							<Heading>Read path</Heading>
							<Lede>
								With no height from the parent, the whiteboard takes the shape of the drawing.
							</Lede>
						</HorizontalSplit.Left>
						<HorizontalSplit.Right className="flex items-center">
							<Whiteboard
								scene={sampleScene}
								aria-label="Hand-drawn sketch: browser to API, then Postgres and Redis"
							/>
						</HorizontalSplit.Right>
					</HorizontalSplit>
				</Slide>

				{/* 3. Live: start from the saved sketch and draw on it */}
				<Slide>
					<div className="flex h-full flex-col gap-4 p-6 @3xl/slide:gap-6 @3xl/slide:p-12">
						<div className="flex flex-col gap-2">
							<Heading>Draw on it, live</Heading>
							<Lede>
								The full editor. What you draw is still here when you come back. Esc or Done hands the keys back to the deck.
							</Lede>
						</div>
						<Whiteboard
							live
							name="preview-annotate"
							scene={sampleScene}
							className="aspect-auto flex-1"
							aria-label="Whiteboard"
						/>
					</div>
				</Slide>

				{/* 4. Live: a blank board that fills the slide */}
				<Slide footer={null}>
					<Whiteboard
						live
						name="preview-blank"
						className="aspect-auto h-full rounded-none border-0"
						aria-label="Blank whiteboard"
					/>
				</Slide>

				{/* 5. Inside a card */}
				<Slide>
					<div className="flex h-full items-center justify-center p-6 @3xl/slide:p-12">
						<Card className="w-full max-w-3xl">
							<CardHeader>
								<CardTitle>Inside a card</CardTitle>
								<CardDescription>The drawing has no background of its own.</CardDescription>
							</CardHeader>
							<CardContent>
								<Whiteboard
									scene={sampleScene}
									aria-label="Hand-drawn sketch: browser to API, then Postgres and Redis"
								/>
							</CardContent>
						</Card>
					</div>
				</Slide>
			</Deck>
		</div>
	);
}
