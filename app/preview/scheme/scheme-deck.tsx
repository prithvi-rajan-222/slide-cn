"use client";

import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { Agenda, AgendaItem, AgendaItemDescription, AgendaItemMeta, AgendaItemTitle } from "@/components/ui/slide-cn/agenda";
import { Callout } from "@/components/ui/slide-cn/callout";
import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import { Quote, QuoteAuthor, QuoteContent, QuoteName, QuoteRole } from "@/components/ui/slide-cn/quote";
import { Stat, StatDelta, StatDescription, StatGroup, StatLabel, StatValue } from "@/components/ui/slide-cn/stat";
import {
	Terminal,
	TerminalCommand,
	TerminalContent,
	TerminalHeader,
	TerminalOutput,
	TerminalTitle,
} from "@/components/ui/slide-cn/terminal";
import { Whiteboard } from "@/components/ui/slide-cn/whiteboard";
import { sampleScene } from "@/components/docs/diagram-demos";

// The `:root` and `.dark` blocks of app/globals.css, set on the deck's own wrapper.
// The deck must look the same whichever theme the page around it is in.
const tokens = {
	light: {
		"--background": "oklch(1 0 0)",
		"--foreground": "oklch(0.145 0 0)",
		"--card": "oklch(1 0 0)",
		"--card-foreground": "oklch(0.145 0 0)",
		"--popover": "oklch(1 0 0)",
		"--popover-foreground": "oklch(0.145 0 0)",
		"--primary": "oklch(0.205 0 0)",
		"--primary-foreground": "oklch(0.985 0 0)",
		"--secondary": "oklch(0.97 0 0)",
		"--secondary-foreground": "oklch(0.205 0 0)",
		"--muted": "oklch(0.97 0 0)",
		"--muted-foreground": "oklch(0.556 0 0)",
		"--accent": "oklch(0.97 0 0)",
		"--accent-foreground": "oklch(0.205 0 0)",
		"--destructive": "oklch(0.577 0.245 27.325)",
		"--border": "oklch(0.922 0 0)",
		"--input": "oklch(0.922 0 0)",
		"--ring": "oklch(0.708 0 0)",
		"--chart-1": "oklch(0.646 0.222 41.116)",
		"--chart-2": "oklch(0.6 0.118 184.704)",
		"--chart-3": "oklch(0.398 0.07 227.392)",
		"--chart-4": "oklch(0.828 0.189 84.429)",
		"--chart-5": "oklch(0.769 0.188 70.08)",
	},
	dark: {
		"--background": "oklch(0.145 0 0)",
		"--foreground": "oklch(0.985 0 0)",
		"--card": "oklch(0.205 0 0)",
		"--card-foreground": "oklch(0.985 0 0)",
		"--popover": "oklch(0.205 0 0)",
		"--popover-foreground": "oklch(0.985 0 0)",
		"--primary": "oklch(0.922 0 0)",
		"--primary-foreground": "oklch(0.205 0 0)",
		"--secondary": "oklch(0.269 0 0)",
		"--secondary-foreground": "oklch(0.985 0 0)",
		"--muted": "oklch(0.269 0 0)",
		"--muted-foreground": "oklch(0.708 0 0)",
		"--accent": "oklch(0.269 0 0)",
		"--accent-foreground": "oklch(0.985 0 0)",
		"--destructive": "oklch(0.704 0.191 22.216)",
		"--border": "oklch(1 0 0 / 10%)",
		"--input": "oklch(1 0 0 / 15%)",
		"--ring": "oklch(0.556 0 0)",
		"--chart-1": "oklch(0.488 0.243 264.376)",
		"--chart-2": "oklch(0.696 0.17 162.48)",
		"--chart-3": "oklch(0.769 0.188 70.08)",
		"--chart-4": "oklch(0.627 0.265 303.9)",
		"--chart-5": "oklch(0.645 0.246 16.439)",
	},
} as const;

function Heading({ children }: { children: React.ReactNode }) {
	return <h2 className="text-2xl font-bold tracking-tight @3xl/slide:text-5xl">{children}</h2>;
}

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<div className="flex h-full flex-col gap-6 p-6 @3xl/slide:gap-8 @3xl/slide:p-12">
			<Heading>{title}</Heading>
			<div className="flex min-h-0 flex-1 flex-col justify-center gap-6">{children}</div>
		</div>
	);
}

function Session({ variant }: { variant?: "default" | "dark" }) {
	return (
		<Terminal variant={variant} animate={false}>
			<TerminalHeader>
				<TerminalTitle>{variant === "dark" ? 'variant="dark"' : "default"}</TerminalTitle>
			</TerminalHeader>
			<TerminalContent>
				<TerminalCommand>pnpm test</TerminalCommand>
				<TerminalOutput>Running 42 tests</TerminalOutput>
				<TerminalOutput variant="success">41 passed</TerminalOutput>
				<TerminalOutput variant="error">1 failed: cart.total</TerminalOutput>
			</TerminalContent>
		</Terminal>
	);
}

/** A deck that brings its own colour scheme, whatever the page is set to. */
export function SchemeDeck({ scheme }: { scheme: "light" | "dark" }) {
	return (
		<div
			data-slot="scheme-root"
			data-scheme={scheme}
			className="fixed inset-0 bg-background text-foreground"
			style={tokens[scheme] as React.CSSProperties}
		>
			<Deck>
				{/* 1. Everything that carries a status colour, on one slide */}
				<Slide>
					<Frame title={`A ${scheme} deck, whatever the page is`}>
						<div className="grid gap-6 @3xl/slide:grid-cols-2">
							<div className="flex flex-col gap-3">
								<Callout title="Info" className="text-lg">Follows the primary token.</Callout>
								<Callout variant="success" title="Success" className="text-lg">
									Checks passed on every region.
								</Callout>
								<Callout variant="warning" title="Warning" className="text-lg">
									The cache is cold after a deploy.
								</Callout>
								<Callout variant="error" title="Error" className="text-lg">
									Checkout failed for 2% of carts.
								</Callout>
							</div>
							<div className="flex flex-col gap-4">
								<StatGroup className="grid-cols-2">
									<Stat size="sm">
										<StatLabel>On the slide</StatLabel>
										<StatValue>38 ms</StatValue>
										<StatDescription>
											<StatDelta trend="up">12%</StatDelta> <StatDelta trend="down">4%</StatDelta>
										</StatDescription>
									</Stat>
									<Card>
										<CardContent>
											<Stat size="sm">
												<StatLabel>In a card</StatLabel>
												<StatValue>99.9%</StatValue>
												<StatDescription>
													<StatDelta trend="up">12%</StatDelta> <StatDelta trend="down">4%</StatDelta>
												</StatDescription>
											</Stat>
										</CardContent>
									</Card>
								</StatGroup>
								<div className="grid grid-cols-2 gap-4 text-base">
									<Session />
									<Session variant="dark" />
								</div>
							</div>
						</div>
					</Frame>
				</Slide>

				{/* 2. Code and a quote */}
				<Slide>
					<Frame title="Code and a quote">
						<div className="grid items-center gap-8 @3xl/slide:grid-cols-2">
							<CodeBlock
								language="tsx"
								title="total.tsx"
								highlightLines={[2]}
								code={`export function Total({ items }: Props) {\n  const total = items.reduce((sum, n) => sum + n, 0)\n  return <p className="font-bold">{"Total: " + total}</p>\n}`}
							/>
							<Quote>
								<QuoteContent>The deck keeps its own colours wherever it is embedded.</QuoteContent>
								<QuoteAuthor>
									<QuoteName>Ada Park</QuoteName>
									<QuoteRole>Head of Design, Northwind</QuoteRole>
								</QuoteAuthor>
							</Quote>
						</div>
					</Frame>
				</Slide>

				{/* 3. A whiteboard and an agenda */}
				<Slide>
					<Frame title="A sketch and an agenda">
						<div className="grid min-h-0 items-center gap-8 @3xl/slide:grid-cols-2">
							<Whiteboard scene={sampleScene} aria-label="Browser to API, then Postgres and Redis" />
							<Agenda>
								<AgendaItem state="done">
									<AgendaItemTitle>The problem</AgendaItemTitle>
									<AgendaItemDescription>Why the page theme leaked in</AgendaItemDescription>
									<AgendaItemMeta>5 min</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem state="current">
									<AgendaItemTitle>The fix</AgendaItemTitle>
									<AgendaItemDescription>Colours mixed from the tokens in scope</AgendaItemDescription>
									<AgendaItemMeta>10 min</AgendaItemMeta>
								</AgendaItem>
								<AgendaItem state="upcoming">
									<AgendaItemTitle>Questions</AgendaItemTitle>
									<AgendaItemMeta>5 min</AgendaItemMeta>
								</AgendaItem>
							</Agenda>
						</div>
					</Frame>
				</Slide>
			</Deck>
		</div>
	);
}
