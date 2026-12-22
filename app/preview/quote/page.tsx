"use client";

import Image from "next/image";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { HorizontalSplit } from "@/components/ui/slide-cn/horizontal-split";
import {
	Quote,
	QuoteAuthor,
	QuoteContent,
	QuoteMark,
	QuoteName,
	QuoteRole,
} from "@/components/ui/slide-cn/quote";

const testimonials = [
	{
		initials: "MO",
		name: "Maya Okafor",
		role: "Staff Engineer, Lattice Labs",
		text: "Our architecture reviews are pull requests now. The slides get code review like everything else.",
	},
	{
		initials: "JT",
		name: "Jonas Thiel",
		role: "Founder, Kiln",
		text: "I rebuilt the investor deck on a flight. It matched the product because it was the product's components.",
	},
	{
		initials: "PS",
		name: "Priya Shah",
		role: "Developer Advocate",
		text: "Live code on a slide that actually runs. I am not going back to screenshots.",
	},
];

export default function QuotePreview() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. Full-slide centred quote */}
				<Slide>
					<div className="flex h-full items-center justify-center p-6 @3xl/slide:p-12">
						<Quote size="lg" align="center">
							<QuoteContent>
								We stopped arguing about slide templates the day our decks moved into the repo.
							</QuoteContent>
							<QuoteAuthor>
								<Avatar>
									<AvatarFallback>AP</AvatarFallback>
								</Avatar>
								<QuoteName>Ada Park</QuoteName>
								<QuoteRole>Head of Design, Northwind</QuoteRole>
							</QuoteAuthor>
						</Quote>
					</div>
				</Slide>

				{/* 2. Left-aligned, inline marks, hanging punctuation */}
				<Slide>
					<div className="flex h-full items-center p-8 @3xl/slide:p-20">
						<Quote size="lg">
							<QuoteContent>
								It is the first presentation tool my engineers did not ask to replace.
							</QuoteContent>
							<QuoteAuthor>
								<Avatar>
									<AvatarFallback>RL</AvatarFallback>
								</Avatar>
								<QuoteName>Rafael Lindqvist</QuoteName>
								<QuoteRole>CTO, Harbor</QuoteRole>
							</QuoteAuthor>
						</Quote>
					</div>
				</Slide>

				{/* 3. Decorative mark instead of inline marks */}
				<Slide>
					<div className="flex h-full items-center p-8 @3xl/slide:p-20">
						<Quote size="lg">
							<QuoteMark />
							<QuoteContent>
								A slide is a component. Once that clicked, everything else was just React.
							</QuoteContent>
							<QuoteAuthor>
								<QuoteName>Sam Whitfield</QuoteName>
								<QuoteRole>Frontend Lead, Orbit</QuoteRole>
							</QuoteAuthor>
						</Quote>
					</div>
				</Slide>

				{/* 4. In a split, next to an image */}
				<Slide>
					<HorizontalSplit className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<div className="relative h-40 w-full overflow-hidden rounded-xl border @3xl/slide:h-full">
							<Image
								src="/Wallpaper.jpg"
								alt="Abstract wallpaper"
								fill
								sizes="50vw"
								className="object-cover"
							/>
						</div>
						<div className="flex flex-col justify-center">
							<Quote>
								<QuoteMark />
								<QuoteContent>
									The quote sizes to its half of the slide, so the same markup works full width or
									beside a picture.
								</QuoteContent>
								<QuoteAuthor>
									<Avatar>
										<AvatarFallback>EN</AvatarFallback>
									</Avatar>
									<QuoteName>Elena Novak</QuoteName>
									<QuoteRole>Product Manager, Fieldnote</QuoteRole>
								</QuoteAuthor>
							</Quote>
						</div>
					</HorizontalSplit>
				</Slide>

				{/* 5. Three small quotes in a grid of cards */}
				<Slide>
					<div className="flex min-h-full flex-col justify-center gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<h2 className="text-2xl font-bold tracking-tight @3xl/slide:text-5xl">
							What teams say
						</h2>
						<div className="grid gap-4 @3xl/slide:grid-cols-3 @3xl/slide:gap-6">
							{testimonials.map((t) => (
								<Card key={t.name}>
									<CardContent className="flex h-full">
										<Quote size="sm" className="justify-between">
											<QuoteContent>{t.text}</QuoteContent>
											<QuoteAuthor>
												<Avatar>
													<AvatarFallback>{t.initials}</AvatarFallback>
												</Avatar>
												<QuoteName>{t.name}</QuoteName>
												<QuoteRole>{t.role}</QuoteRole>
											</QuoteAuthor>
										</Quote>
									</CardContent>
								</Card>
							))}
						</div>
					</div>
				</Slide>

				{/* 6. Long content, and the bare minimum */}
				<Slide>
					<HorizontalSplit ratio={0.6} className="gap-6 p-8 @3xl/slide:gap-12 @3xl/slide:p-16">
						<div className="flex flex-col justify-center">
							<Quote>
								<QuoteContent>
									We had three versions of every deck: the one in the design tool, the one someone
									exported last month, and the one with the right numbers. Putting slides next to
									the code they describe meant there was only ever one, and it was the right one.
								</QuoteContent>
								<QuoteAuthor>
									<QuoteName>Dana Reyes</QuoteName>
									<QuoteRole>VP Engineering at a company with a very long name, Incorporated</QuoteRole>
								</QuoteAuthor>
							</Quote>
						</div>
						<div className="flex flex-col justify-center">
							<Quote align="center">
								<QuoteContent>Ship the deck.</QuoteContent>
							</Quote>
						</div>
					</HorizontalSplit>
				</Slide>
			</Deck>
		</div>
	);
}
