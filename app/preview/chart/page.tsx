"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { HeaderWithContent, HeaderWithContentContent, HeaderWithContentHeader } from "@/components/ui/slide-cn/header-with-content";
import { HorizontalSplit, HorizontalSplitLeft, HorizontalSplitRight } from "@/components/ui/slide-cn/horizontal-split";
import {
	ChartAreaDemo,
	ChartBarDemo,
	ChartEmphasisBarDemo,
	ChartEmphasisLineDemo,
	ChartLineDemo,
	ChartPieDemo,
	ChartPlainShadcnDemo,
} from "@/components/docs/chart-demos";

export default function ChartPreviewPage() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. Full slide: the chart is the slide */}
				<Slide>
					<div className="h-full w-full p-6 @3xl/slide:p-12">
						<ChartBarDemo />
					</div>
				</Slide>

				{/* 2. Under a slide header */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Performance</HeaderWithContentHeader>
						<HeaderWithContentContent className="min-h-0">
							<ChartLineDemo />
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 3. Next to stats in a split */}
				<Slide>
					<HorizontalSplit ratio={0.35}>
						<HorizontalSplitLeft className="flex flex-col justify-center gap-8 p-6 @3xl/slide:p-12">
							<dl className="flex flex-col gap-8">
								<div className="flex flex-col gap-1">
									<dd className="text-5xl font-bold tracking-tight @5xl/slide:text-7xl">7.4k</dd>
									<dt className="text-lg text-muted-foreground @5xl/slide:text-xl">active users in June</dt>
								</div>
								<div className="flex flex-col gap-1">
									<dd className="text-5xl font-bold tracking-tight @5xl/slide:text-7xl">+42%</dd>
									<dt className="text-lg text-muted-foreground @5xl/slide:text-xl">month on month</dt>
								</div>
							</dl>
						</HorizontalSplitLeft>
						<HorizontalSplitRight className="min-h-0 p-6 @3xl/slide:p-12">
							<ChartAreaDemo />
						</HorizontalSplitRight>
					</HorizontalSplit>
				</Slide>

				{/* 4. Pie beside copy */}
				<Slide>
					<HorizontalSplit>
						<HorizontalSplitLeft className="flex flex-col justify-center gap-4 p-6 @3xl/slide:p-12">
							<h2 className="text-3xl font-bold tracking-tight @5xl/slide:text-6xl">Who pays?</h2>
							<p className="text-lg text-muted-foreground @5xl/slide:text-2xl">
								Free is still the biggest plan, but Pro and Team together are now 41% of accounts.
							</p>
						</HorizontalSplitLeft>
						<HorizontalSplitRight className="min-h-0 p-6 @3xl/slide:p-12">
							<ChartPieDemo />
						</HorizontalSplitRight>
					</HorizontalSplit>
				</Slide>

				{/* 5. Emphasis: one bar */}
				<Slide>
					<div className="h-full w-full p-6 @3xl/slide:p-12">
						<ChartEmphasisBarDemo />
					</div>
				</Slide>

				{/* 6. Emphasis: one line */}
				<Slide>
					<div className="h-full w-full p-6 @3xl/slide:p-12">
						<ChartEmphasisLineDemo />
					</div>
				</Slide>

				{/* 7. Two charts in cards */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>In cards</HeaderWithContentHeader>
						<HeaderWithContentContent className="grid min-h-0 grid-cols-1 gap-6 @3xl/slide:grid-cols-2">
							<Card className="min-h-0">
								<CardContent className="h-full min-h-0">
									<ChartBarDemo />
								</CardContent>
							</Card>
							<Card className="min-h-0">
								<CardContent className="h-full min-h-0">
									<ChartLineDemo />
								</CardContent>
							</Card>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 8. For comparison: shadcn's ChartContainer with no adapter */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Without SlideChart</HeaderWithContentHeader>
						<HeaderWithContentContent>
							<ChartPlainShadcnDemo />
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>
			</Deck>
		</div>
	);
}
