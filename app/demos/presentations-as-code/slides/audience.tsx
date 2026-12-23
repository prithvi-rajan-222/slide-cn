"use client";

import * as React from "react";

import {
	BrowserFrame,
	BrowserFrameBar,
	BrowserFrameContent,
	BrowserFrameUrl,
} from "@/components/ui/slide-cn/browser-frame";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";

import { AUDIENCE_MAX, AUDIENCE_PARAM, useDeckState } from "../deck-state";
import { Heading, Hint, Lede, frame } from "../parts";

const EXAMPLE = "Acme";

export function AudienceSlideContent() {
	const { audience, audienceInput, setAudienceInput } = useDeckState();
	const inputId = React.useId();
	// With nobody named, show how it would look, and say that it is an example.
	const name = audience || EXAMPLE;
	const query = new URLSearchParams({ [AUDIENCE_PARAM]: name }).toString();

	return (
		<HorizontalSplit ratio={0.46} className={frame}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-5 @5xl/slide:gap-6">
				<Heading>It knows who is watching.</Heading>
				<Lede>
					One deck, a different opening for every customer. The name comes from the link you send.
				</Lede>
				<div className="flex max-w-md flex-col gap-2">
					<label htmlFor={inputId} className="text-base font-medium text-foreground @5xl/slide:text-lg">
						Who is this deck for?
					</label>
					<input
						id={inputId}
						type="text"
						value={audienceInput}
						maxLength={AUDIENCE_MAX}
						placeholder={EXAMPLE}
						autoComplete="off"
						spellCheck={false}
						enterKeyHint="done"
						onChange={(event) => setAudienceInput(event.target.value)}
						onKeyDown={(event) => {
							// Enter and Esc hand the keys back to the deck.
							if (event.key === "Enter" || event.key === "Escape") event.currentTarget.blur();
						}}
						className="h-12 w-full rounded-lg border border-input bg-card px-4 text-lg text-card-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 @5xl/slide:h-14 @5xl/slide:text-xl"
					/>
				</div>
				<Hint>Type a name, press Enter, then go back to the first slide.</Hint>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center">
				<BrowserFrame>
					{/* Dots, then an address that takes the rest, so the query string is not cut off */}
					<BrowserFrameBar className="grid-cols-[auto_minmax(0,1fr)]">
						<BrowserFrameUrl className="max-w-none text-left">
							slide-cn.com/demos/...?<span className="font-semibold text-primary">{query}</span>
						</BrowserFrameUrl>
					</BrowserFrameBar>
					<BrowserFrameContent className="flex min-h-64 flex-col justify-center gap-3 p-8 @5xl/slide:min-h-80 @5xl/slide:gap-4 @5xl/slide:p-12">
						<p className="text-3xl leading-tight font-semibold tracking-tight break-words text-foreground @5xl/slide:text-5xl">
							Hello, {name}.
						</p>
						<p className="text-lg text-muted-foreground @5xl/slide:text-2xl">
							{audience
								? "Read from the address bar, rendered as plain text."
								: "An example. Type a name and this page is yours."}
						</p>
					</BrowserFrameContent>
				</BrowserFrame>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
