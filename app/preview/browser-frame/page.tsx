"use client";

import * as React from "react";

import { Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { HeaderWithContent, HeaderWithContentContent, HeaderWithContentHeader } from "@/components/ui/slide-cn/header-with-content";
import { HorizontalSplit, HorizontalSplitLeft, HorizontalSplitRight } from "@/components/ui/slide-cn/horizontal-split";
import {
	BrowserFrame,
	BrowserFrameBar,
	BrowserFrameContent,
	BrowserFrameUrl,
} from "@/components/ui/slide-cn/browser-frame";

/** A real, working component: this runs live inside the frame during the talk. */
function WaitlistDemo() {
	const [count, setCount] = React.useState(128);
	const [email, setEmail] = React.useState("");
	const [joined, setJoined] = React.useState<string[]>([]);

	return (
		<div className="flex h-full min-h-fit flex-col items-center justify-center gap-6 p-6 text-center @3xl/slide:p-10">
			<div className="flex flex-col gap-1">
				<div data-testid="count" className="text-5xl font-bold tabular-nums @3xl/slide:text-7xl">
					{count}
				</div>
				<div className="text-sm text-muted-foreground @3xl/slide:text-lg">people on the waitlist</div>
			</div>
			<form
				className="flex w-full max-w-md gap-2"
				onSubmit={(event) => {
					event.preventDefault();
					if (!email.trim()) return;
					setJoined((list) => [email.trim(), ...list]);
					setCount((value) => value + 1);
					setEmail("");
				}}
			>
				<input
					aria-label="Name"
					value={email}
					onChange={(event) => setEmail(event.target.value)}
					placeholder="Your name"
					className="h-9 min-w-0 flex-1 rounded-md border bg-background px-3 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
				/>
				<Button type="submit">Join</Button>
			</form>
			{joined.length > 0 && (
				<p data-testid="joined" className="text-sm text-muted-foreground @3xl/slide:text-base">
					Welcome, {joined[0]}.
				</p>
			)}
		</div>
	);
}

export default function BrowserFramePreviewPage() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. A screenshot at a fixed ratio, centred on the slide */}
				<Slide>
					<div className="flex h-full w-full items-center justify-center p-6 @3xl/slide:p-12">
						<BrowserFrame className="max-w-5xl">
							<BrowserFrameBar>
								<BrowserFrameUrl>slide-cn.com</BrowserFrameUrl>
							</BrowserFrameBar>
							<BrowserFrameContent ratio={1200 / 630}>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src="/og-image.png" alt="The Slide-CN home page" />
							</BrowserFrameContent>
						</BrowserFrame>
					</div>
				</Slide>

				{/* 2. A live component under a header: type in it, click it */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>This is not a screenshot</HeaderWithContentHeader>
						<HeaderWithContentContent className="min-h-0">
							<BrowserFrame className="h-full">
								<BrowserFrameBar>
									<BrowserFrameUrl>localhost:3000/waitlist</BrowserFrameUrl>
								</BrowserFrameBar>
								<BrowserFrameContent>
									<WaitlistDemo />
								</BrowserFrameContent>
							</BrowserFrame>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 3. A live page in an iframe, on one side of a split */}
				<Slide>
					<HorizontalSplit ratio={0.35} className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<HorizontalSplitLeft className="flex flex-col justify-center gap-4">
							<h2 className="text-3xl font-bold tracking-tight @3xl/slide:text-5xl">
								The real docs, live
							</h2>
							<p className="text-lg text-muted-foreground @3xl/slide:text-2xl">
								An iframe inside the frame. Scroll it, click around, then come back to the talk.
							</p>
						</HorizontalSplitLeft>
						<HorizontalSplitRight className="min-h-80 min-w-0">
							<BrowserFrame className="h-full">
								<BrowserFrameBar>
									<BrowserFrameUrl>slide-cn.com/docs</BrowserFrameUrl>
								</BrowserFrameBar>
								<BrowserFrameContent>
									<iframe src="/docs" title="Slide-CN documentation" loading="lazy" />
								</BrowserFrameContent>
							</BrowserFrame>
						</HorizontalSplitRight>
					</HorizontalSplit>
				</Slide>

				{/* 4. Long content scrolls inside the frame; chrome without an address bar */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Scrolling and minimal chrome</HeaderWithContentHeader>
						<HeaderWithContentContent className="grid gap-6 @4xl/slide:min-h-0 @4xl/slide:grid-cols-2">
							<BrowserFrame className="h-72 @4xl/slide:h-full">
								<BrowserFrameBar>
									<BrowserFrameUrl>acme.dev/changelog/2026/releases?filter=breaking-changes&sort=newest&page=2</BrowserFrameUrl>
								</BrowserFrameBar>
								<BrowserFrameContent>
									<div className="flex flex-col gap-4 p-6">
										{["3.2", "3.1", "3.0", "2.9", "2.8", "2.7", "2.6", "2.5"].map((version) => (
											<div key={version} className="flex flex-col gap-1 border-b pb-4 last:border-b-0">
												<div className="font-semibold text-foreground">Version {version}</div>
												<div className="text-base text-muted-foreground">
													Faster builds, smaller bundles and a handful of fixes.
												</div>
											</div>
										))}
									</div>
								</BrowserFrameContent>
							</BrowserFrame>
							<div className="flex flex-col gap-6 @4xl/slide:min-h-0">
								<BrowserFrame>
									<BrowserFrameBar />
									<BrowserFrameContent className="p-6 text-base">
										Dots only: a bar with no address.
									</BrowserFrameContent>
								</BrowserFrame>
								<BrowserFrame>
									<BrowserFrameContent ratio={21 / 9}>
										{/* eslint-disable-next-line @next/next/no-img-element */}
										<img src="/Wallpaper.jpg" alt="A wallpaper, framed without a bar" />
									</BrowserFrameContent>
								</BrowserFrame>
							</div>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 5. A long address: keep the domain (default) or keep the tail */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Which end of a long address is kept</HeaderWithContentHeader>
						<HeaderWithContentContent className="grid content-center gap-6 @4xl/slide:grid-cols-2">
							<BrowserFrame>
								<BrowserFrameBar>
									<BrowserFrameUrl>
										<Lock />
										shop.acme.dev/search/results/everything?category=shoes&size=42&sort=price
									</BrowserFrameUrl>
								</BrowserFrameBar>
								<BrowserFrameContent className="p-6 text-base @5xl/slide:text-xl">
									Default: the end is cut and the domain stays.
								</BrowserFrameContent>
							</BrowserFrame>
							<BrowserFrame>
								<BrowserFrameBar>
									<BrowserFrameUrl truncate="start">
										<Lock />
										shop.acme.dev/search/results/everything?category=shoes&size=42&sort=price
									</BrowserFrameUrl>
								</BrowserFrameBar>
								<BrowserFrameContent className="p-6 text-base @5xl/slide:text-xl">
									truncate=&quot;start&quot;: the start is cut and the query string stays.
								</BrowserFrameContent>
							</BrowserFrame>
							<BrowserFrame>
								<BrowserFrameBar>
									<BrowserFrameUrl truncate="start">acme.dev/?a=1&b=2</BrowserFrameUrl>
								</BrowserFrameBar>
								<BrowserFrameContent className="p-6 text-base @5xl/slide:text-xl">
									A short address is unchanged, punctuation included.
								</BrowserFrameContent>
							</BrowserFrame>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>
			</Deck>
		</div>
	);
}
