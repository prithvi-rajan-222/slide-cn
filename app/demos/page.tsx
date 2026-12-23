import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Demo decks",
	description:
		"Live Slide-CN presentations you can click through: a deck that behaves like an app, a startup pitch, a conference talk and an introduction.",
	alternates: { canonical: "/demos" },
};

const demos = [
	{
		href: "/demos/presentations-as-code",
		title: "This deck is an app",
		text: "What a slide can do once it is a React component: shared state with its own source, one-click rebranding, live data, a working product and a whiteboard.",
	},
	{
		href: "/demos/pitch-deck",
		title: "Seed pitch deck",
		text: "A fictional startup pitch with a clickable product, a market-size slide you can argue with and traction charts driven from one data file.",
	},
	{
		href: "/demos/tech-talk",
		title: "Conference tech talk",
		text: "A fictional engineering talk with an architecture diagram that builds step by step, a terminal replay, before and after code and a live simulation.",
	},
	{
		href: "/demos/slide-cn-introduction",
		title: "Slide-CN introduction",
		text: "The short tour of the basics: layouts, code, images and themes.",
	},
];

export default function DemosIndex() {
	return (
		<main className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-20">
			<header className="flex flex-col gap-3">
				<h1 className="text-4xl font-semibold tracking-tight">Demo decks</h1>
				<p className="text-lg text-muted-foreground">
					Each one is a route in this site, built with the same components you install. Use the arrow keys, and click things.
				</p>
			</header>
			<ul className="flex flex-col gap-4">
				{demos.map((demo) => (
					<li key={demo.href}>
						<Link
							href={demo.href}
							className="flex flex-col gap-1.5 rounded-xl border p-6 transition-colors hover:bg-muted/50"
						>
							<span className="text-xl font-medium">{demo.title}</span>
							<span className="text-muted-foreground">{demo.text}</span>
						</Link>
					</li>
				))}
			</ul>
			<p className="text-sm text-muted-foreground">
				The companies, people and numbers in the pitch deck and the tech talk are made up.{" "}
				<Link href="/docs" className="underline underline-offset-4">
					Read the docs
				</Link>
			</p>
		</main>
	);
}
