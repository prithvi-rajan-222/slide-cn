"use client";

import Image from "next/image";
import { useTheme } from "next-themes";

import registry from "@/registry.json";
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

type RegistryTheme = {
	name: string;
	title: string;
	type: string;
	cssVars: { theme?: Record<string, string>; light?: Record<string, string>; dark?: Record<string, string> };
};

const themes = (registry.items as RegistryTheme[]).filter((t) => t.type === "registry:theme");

/** Applies a registry theme to its children, in the page's current light or dark mode. */
function Themed({ theme, children }: { theme: RegistryTheme; children: React.ReactNode }) {
	const { resolvedTheme } = useTheme();
	const mode = resolvedTheme === "light" ? theme.cssVars.light : theme.cssVars.dark;
	return (
		<div
			data-theme={theme.name}
			className="flex flex-col gap-4 rounded-xl border bg-background p-5 text-foreground @5xl/slide:p-8"
			style={{ ...theme.cssVars.theme, ...mode } as React.CSSProperties}
		>
			<div className="text-sm font-medium text-muted-foreground @5xl/slide:text-lg">{theme.title}</div>
			{children}
		</div>
	);
}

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
									We ship the deck with the release now. Same repo, same review, same pipeline.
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
							<Quote align="center" className="text-7xl" data-test="override">
								<QuoteContent>Ship the deck.</QuoteContent>
								<QuoteAuthor className="text-sm">
									<QuoteName>className=&quot;text-7xl&quot; on the quote</QuoteName>
								</QuoteAuthor>
							</Quote>
						</div>
					</HorizontalSplit>
				</Slide>
				{/* 7. Paragraphs, and marks that follow the language */}
				<Slide>
					<HorizontalSplit className="gap-6 p-8 @3xl/slide:gap-12 @3xl/slide:p-16">
						<div className="flex flex-col justify-center">
							<Quote>
								<QuoteContent>
									<p>The first week we only moved the title slides.</p>
									<p>By the end of the month the design tool licence was cancelled.</p>
								</QuoteContent>
								<QuoteAuthor>
									<QuoteName>Two paragraphs</QuoteName>
									<QuoteRole>Marks open the first and close the last</QuoteRole>
								</QuoteAuthor>
							</Quote>
						</div>
						<div className="flex flex-col justify-center gap-10">
							<Quote lang="de">
								<QuoteContent>Die Folien liegen jetzt neben dem Code.</QuoteContent>
								<QuoteAuthor>
									<QuoteName>lang=&quot;de&quot;</QuoteName>
								</QuoteAuthor>
							</Quote>
							<Quote lang="fr">
								<QuoteContent>Les diapositives vivent maintenant avec le code.</QuoteContent>
								<QuoteAuthor>
									<QuoteName>lang=&quot;fr&quot;</QuoteName>
								</QuoteAuthor>
							</Quote>
						</div>
					</HorizontalSplit>
				</Slide>

				{/* 8. On the bundled themes (switch light and dark to see both) */}
				<Slide>
					<div className="flex min-h-full flex-col justify-center gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<h2 className="text-2xl font-bold tracking-tight @3xl/slide:text-5xl">
							On every theme
						</h2>
						<div className="grid gap-4 @3xl/slide:grid-cols-3 @3xl/slide:gap-6">
							{themes.map((theme) => (
								<Themed key={theme.name} theme={theme}>
									<Quote size="sm">
										<QuoteMark />
										<QuoteContent>{testimonials[2].text}</QuoteContent>
										<QuoteAuthor>
											<Avatar>
												<AvatarFallback>PS</AvatarFallback>
											</Avatar>
											<QuoteName>Priya Shah</QuoteName>
											<QuoteRole>Developer Advocate</QuoteRole>
										</QuoteAuthor>
									</Quote>
								</Themed>
							))}
						</div>
					</div>
				</Slide>
			</Deck>
		</div>
	);
}
