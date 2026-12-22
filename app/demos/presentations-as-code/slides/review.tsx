"use client";

import * as React from "react";

import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import {
	Terminal,
	TerminalCommand,
	TerminalContent,
	TerminalHeader,
	TerminalOutput,
	TerminalReplay,
	TerminalTitle,
} from "@/components/ui/slide-cn/terminal";

import { frame, headingClass, ledeClass } from "../parts";

const diff = `  <Stat size="lg">
    <StatLabel>Annual plan</StatLabel>
-   <StatValue>$180</StatValue>
+   <StatValue>$144</StatValue>
    <StatDescription>
-     per seat
+     per seat, 20% off until March
    </StatDescription>
  </Stat>`;

export function ReviewSlideContent() {
	return (
		<HeaderWithContent className={frame}>
			<div className="flex flex-col gap-3">
				<HeaderWithContentHeader className={headingClass}>
					Decks get pull requests.
				</HeaderWithContentHeader>
				<p className={ledeClass}>
					A price changed. Here is the whole change, who made it, and a link to the result.
				</p>
			</div>
			<HeaderWithContentContent className="grid min-h-0 grid-cols-1 items-center gap-6 @4xl/slide:grid-cols-2 @5xl/slide:gap-10">
				<CodeBlock
					title={<span className="text-[1.18em]">slides/pricing.tsx</span>}
					language="diff"
					code={diff}
					highlightLines={[[3, 4], [6, 7]]}
					// Removed and added lines need red and green, which theme tokens do not have.
					// CodeBlock sets its colours inline, so they are replaced through \`style\`.
					className="@[88rem]/slide:[--code-block-size:1.25rem] [--diff-add:oklch(0.42_0.11_160)] [--diff-remove:oklch(0.45_0.17_27)] dark:[--diff-add:oklch(0.86_0.13_165)] dark:[--diff-remove:oklch(0.82_0.1_20)]"
					style={
						{
							"--code-string": "var(--diff-add)",
							"--code-number": "var(--diff-remove)",
						} as React.CSSProperties
					}
				/>
				<Terminal speed={22} className="@7xl/slide:[--terminal-size:1.25rem]">
					<TerminalHeader>
						<TerminalTitle>~/decks/q3-review</TerminalTitle>
						<TerminalReplay />
					</TerminalHeader>
					<TerminalContent>
						<TerminalCommand delay={500}>git log --oneline -3</TerminalCommand>
						<TerminalOutput>
							{"9b1c0aa Pricing: launch discount\n4f233d2 Add live traction slide\n7019166 Rebrand to the new theme"}
						</TerminalOutput>
						<TerminalCommand>gh pr create --fill</TerminalCommand>
						<TerminalOutput delay={700} variant="success">
							Preview: pricing.q3-review.acme.dev
						</TerminalOutput>
						<TerminalCommand />
					</TerminalContent>
				</Terminal>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
