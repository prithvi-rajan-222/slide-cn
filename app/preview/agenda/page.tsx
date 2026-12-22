"use client";

import * as React from "react";
import registry from "@/registry.json";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	Agenda,
	AgendaItem,
	AgendaItemDescription,
	AgendaItemMeta,
	AgendaItemTitle,
} from "@/components/ui/slide-cn/agenda";

/**
 * The recipe from the docs: describe the talk once, then show it wherever it is
 * needed. `current` is the section being introduced.
 */
const sections = [
	{ title: "The problem", description: "Why decks rot the day after the talk", meta: "5 min", slide: 1 },
	{ title: "Slides as code", description: "Components, tokens and a registry", meta: "10 min", slide: 2 },
	{ title: "Live demo", description: "A deck built from nothing, on stage", meta: "15 min", slide: 3 },
	{ title: "What is next", description: "Charts, diagrams and themes", meta: "5 min", slide: 4 },
];

function TalkAgenda({
	current,
	...props
}: React.ComponentProps<typeof Agenda> & { current?: number }) {
	return (
		<Agenda {...props}>
			{sections.map((section, i) => (
				<AgendaItem
					key={section.title}
					slide={section.slide}
					state={
						current === undefined
							? undefined
							: i < current
								? "done"
								: i === current
									? "current"
									: "upcoming"
					}
				>
					<AgendaItemTitle>{section.title}</AgendaItemTitle>
					<AgendaItemDescription>{section.description}</AgendaItemDescription>
					<AgendaItemMeta>{section.meta}</AgendaItemMeta>
				</AgendaItem>
			))}
		</Agenda>
	);
}

type RegistryTheme = {
	name: string;
	cssVars?: { theme?: object; light?: object; dark?: object };
};

/** A panel painted in one registry theme, the way `ThemePicker` previews them. */
function ThemePanel({
	theme,
	mode,
	children,
}: {
	theme: string;
	mode: "light" | "dark";
	children: React.ReactNode;
}) {
	const item = (registry.items as RegistryTheme[]).find((t) => t.name === theme);
	return (
		<div
			className="flex min-w-0 flex-col justify-center gap-4 rounded-xl border bg-background p-6 text-foreground"
			style={{ ...item?.cssVars?.theme, ...item?.cssVars?.[mode] } as React.CSSProperties}
		>
			<p className="text-lg text-muted-foreground @5xl/slide:text-xl">
				{theme} / {mode}
			</p>
			{children}
		</div>
	);
}

export default function AgendaPreview() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. The outline slide. Every item is a button that jumps to its section. */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Agenda</HeaderWithContentHeader>
						<HeaderWithContentContent className="flex flex-col justify-center">
							<TalkAgenda size="lg" className="mx-auto max-w-4xl" />
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 2. Section divider: the same agenda with progress */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Section divider</HeaderWithContentHeader>
						<HeaderWithContentContent className="flex flex-col justify-center">
							<TalkAgenda current={1} size="lg" className="mx-auto max-w-4xl" />
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 3. Beside content in a split */}
				<Slide>
					<HorizontalSplit ratio={0.45} className="gap-8 p-6 @3xl/slide:p-16">
						<HorizontalSplitLeft className="flex flex-col justify-center gap-4">
							<p className="font-mono text-sm text-primary @3xl/slide:text-lg">Part 3 of 4</p>
							<h2 className="text-4xl font-bold tracking-tight @3xl/slide:text-7xl">
								Live demo
							</h2>
							<p className="text-lg text-muted-foreground @3xl/slide:text-2xl">
								A deck built from nothing, on stage. What could go wrong.
							</p>
						</HorizontalSplitLeft>
						<HorizontalSplitRight className="flex items-center">
							<TalkAgenda current={2} />
						</HorizontalSplitRight>
					</HorizontalSplit>
				</Slide>

				{/* 4. Compact, in a sidebar next to the real content */}
				<Slide>
					<div className="grid h-full gap-6 p-6 @3xl/slide:grid-cols-[16rem_1fr] @3xl/slide:p-12">
						<aside className="flex flex-col gap-3 @3xl/slide:border-r @3xl/slide:pr-6">
							<p className="px-[0.7em] text-xs font-medium tracking-widest text-muted-foreground uppercase">
								Today
							</p>
							<Agenda size="sm">
								{sections.map((section, i) => (
									<AgendaItem
										key={section.title}
										slide={section.slide}
										state={i < 3 ? "done" : "current"}
									>
										<AgendaItemTitle>{section.title}</AgendaItemTitle>
									</AgendaItem>
								))}
							</Agenda>
						</aside>
						<div className="flex flex-col justify-center gap-6">
							<h2 className="text-3xl font-bold tracking-tight @3xl/slide:text-6xl">
								What is next
							</h2>
							<p className="max-w-2xl text-lg text-muted-foreground @3xl/slide:text-2xl">
								size=&quot;sm&quot; keeps the agenda quiet in a sidebar while the slide
								does its own thing.
							</p>
						</div>
					</div>
				</Slide>

				{/* 5. Long, plain agenda with no state, in two columns, and one in a card */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Workshop day</HeaderWithContentHeader>
						<HeaderWithContentContent className="grid content-center gap-8 @4xl/slide:grid-cols-[3fr_2fr]">
							<Agenda>
								<AgendaItem>
									<AgendaItemTitle>Welcome and setup</AgendaItemTitle>
									<AgendaItemDescription>Clone the starter, install, run the dev server</AgendaItemDescription>
									<AgendaItemMeta>09:00</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem>
									<AgendaItemTitle>Deck and Slide</AgendaItemTitle>
									<AgendaItemMeta>09:30</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem>
									<AgendaItemTitle>Layouts that compose</AgendaItemTitle>
									<AgendaItemMeta>10:15</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem>
									<AgendaItemTitle>
										A deliberately long title to prove that titles wrap cleanly under themselves
									</AgendaItemTitle>
									<AgendaItemMeta>11:00</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem>
									<AgendaItemTitle>Lunch</AgendaItemTitle>
									<AgendaItemMeta>12:00</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem>
									<AgendaItemTitle>Charts and diagrams</AgendaItemTitle>
									<AgendaItemMeta>13:00</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem>
									<AgendaItemTitle>Theming</AgendaItemTitle>
									<AgendaItemMeta>14:00</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem>
									<AgendaItemTitle>Ship your deck</AgendaItemTitle>
									<AgendaItemDescription>Deploy it and share the link</AgendaItemDescription>
									<AgendaItemMeta>15:00</AgendaItemMeta>
								</AgendaItem>
							</Agenda>
							<Card className="self-center">
								<CardHeader>
									<CardTitle>Minimal</CardTitle>
									<CardDescription>Titles only, inside a Card</CardDescription>
								</CardHeader>
								<CardContent>
									<Agenda size="sm" className="text-base">
										<AgendaItem>
											<AgendaItemTitle>Why</AgendaItemTitle>
										</AgendaItem>
										<AgendaItem>
											<AgendaItemTitle>How</AgendaItemTitle>
										</AgendaItem>
										<AgendaItem>
											<AgendaItemTitle>What</AgendaItemTitle>
										</AgendaItem>
									</Agenda>
								</CardContent>
							</Card>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>
				{/* 6. Other themes, and a link inside an item that jumps */}
				<Slide>
					<div className="grid h-full content-center gap-6 p-6 @3xl/slide:grid-cols-2 @3xl/slide:p-12">
						<ThemePanel theme="sky-theme" mode="light">
							<TalkAgenda current={1} />
						</ThemePanel>
						<ThemePanel theme="rose-theme" mode="dark">
							<Agenda>
								<AgendaItem state="done" slide={0}>
									<AgendaItemTitle>Back to the start</AgendaItemTitle>
									<AgendaItemDescription>
										The row jumps to slide 1, and{" "}
										<a
											href="#linked"
											className="underline underline-offset-4"
										>
											this link
										</a>{" "}
										still goes where it says
									</AgendaItemDescription>
								</AgendaItem>
								<AgendaItem state="current" slide={5}>
									<AgendaItemTitle>Themes</AgendaItemTitle>
									<AgendaItemDescription>Text in a row can be selected</AgendaItemDescription>
									<AgendaItemMeta>now</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem state="upcoming" slide={4}>
									<AgendaItemTitle>Workshop day</AgendaItemTitle>
								</AgendaItem>
							</Agenda>
						</ThemePanel>
					</div>
				</Slide>
				{/* 7. A custom size: the secondary text keeps its 18px floor on a full slide */}
				<Slide>
					<div className="grid h-full content-center gap-6 p-6 @3xl/slide:p-12">
						<Agenda className="text-xl">
							<AgendaItem state="done">
								<AgendaItemTitle>className=&quot;text-xl&quot;</AgendaItemTitle>
								<AgendaItemDescription>The description would be 15px at three quarters of the title</AgendaItemDescription>
								<AgendaItemMeta>5 min</AgendaItemMeta>
							</AgendaItem>
							<AgendaItem state="current">
								<AgendaItemTitle>It stays at 18px on a full slide</AgendaItemTitle>
								<AgendaItemDescription>And never larger than the title</AgendaItemDescription>
								<AgendaItemMeta>10 min</AgendaItemMeta>
							</AgendaItem>
						</Agenda>
					</div>
				</Slide>
			</Deck>
		</div>
	);
}
