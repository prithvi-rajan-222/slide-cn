"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";

import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	Terminal,
	TerminalCommand,
	TerminalContent,
} from "@/components/ui/slide-cn/terminal";

import { DeckAgenda } from "../deck-agenda";
import { useDeckState } from "../deck-state";
import { Choice, Heading, Lede, frame } from "../parts";
import { INSTALL_COMMAND } from "../sections";

function CopyInstall() {
	const [copied, setCopied] = React.useState(false);

	React.useEffect(() => {
		if (!copied) return;
		const timer = window.setTimeout(() => setCopied(false), 2000);
		return () => window.clearTimeout(timer);
	}, [copied]);

	return (
		<Choice
			onClick={() => {
				// Clipboard access can be refused (an insecure origin, a denied permission).
				navigator.clipboard?.writeText(INSTALL_COMMAND).then(
					() => setCopied(true),
					() => setCopied(false)
				);
			}}
		>
			{copied ? <Check aria-hidden className="size-[1em]" /> : <Copy aria-hidden className="size-[1em]" />}
			<span aria-live="polite">{copied ? "Copied" : "Copy the command"}</span>
		</Choice>
	);
}

export function StartSlideContent() {
	const { audience } = useDeckState();

	return (
		<HorizontalSplit ratio={0.6} className={frame}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-5 @5xl/slide:gap-7">
				<Heading className="break-words @5xl/slide:text-6xl">
					{audience ? `Your turn, ${audience}.` : "Your next deck is one command away."}
				</Heading>
				<Lede>
					Slide-CN installs through the shadcn registry. The components land in your repo, so they
					are yours to change.
				</Lede>
				<Terminal animate={false} className="@5xl/slide:[--terminal-size:1.125rem] @7xl/slide:[--terminal-size:1.125rem] @[88rem]/slide:[--terminal-size:1.25rem]">
					<TerminalContent>
						<TerminalCommand>{INSTALL_COMMAND}</TerminalCommand>
					</TerminalContent>
				</Terminal>
				<div data-no-swipe className="flex flex-wrap items-center gap-3">
					<CopyInstall />
					<Link
						href="/docs"
						className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 py-1.5 text-base font-medium text-primary-foreground outline-none hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 @5xl/slide:text-lg"
					>
						Read the docs
					</Link>
					<a
						href="https://github.com/prithvi-rajan-222/slide-cn"
						target="_blank"
						rel="noreferrer"
						className="inline-flex min-h-11 items-center rounded-lg px-3 py-1.5 text-base font-medium text-foreground underline decoration-foreground/30 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 @5xl/slide:text-lg"
					>
						Source on GitHub
					</a>
				</div>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center gap-3">
				<p className="px-[0.7em] text-base font-medium text-muted-foreground @5xl/slide:text-lg @[88rem]/slide:text-xl">
					What you just saw. Click to see it again.
				</p>
				<DeckAgenda
					done
					size="sm"
					aria-label="What this deck showed"
					className="@[88rem]/slide:[--agenda-size:1.375rem]"
				/>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
