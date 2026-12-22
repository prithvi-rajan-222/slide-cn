"use client";

import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	Terminal,
	TerminalCommand,
	TerminalContent,
	TerminalHeader,
	TerminalOutput,
	TerminalReplay,
	TerminalTitle,
} from "@/components/ui/slide-cn/terminal";

import { Heading, Lede, frame } from "../parts";
import { SKILL_COMMAND } from "../sections";

export function AgentSlideContent() {
	return (
		<HorizontalSplit ratio={0.4} className={frame}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-5 @5xl/slide:gap-6">
				<Heading>Or ask your agent for the deck.</Heading>
				<Lede>
					Coding agents are good at writing components and bad at dragging boxes. Slide-CN ships a
					skill that teaches yours the components and the layout rules.
				</Lede>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center">
				<Terminal speed={20} className="@7xl/slide:[--terminal-size:1.25rem]">
					<TerminalHeader>
						<TerminalTitle>~/acme-app</TerminalTitle>
						<TerminalReplay />
					</TerminalHeader>
					<TerminalContent>
						<TerminalCommand delay={500}>{SKILL_COMMAND}</TerminalCommand>
						<TerminalOutput delay={600} variant="success">
							Installed skill: slide-cn
						</TerminalOutput>
						<TerminalCommand prompt=">">
							Build a ten slide deck for the Q3 review from docs/q3.md
						</TerminalCommand>
						<TerminalOutput delay={900}>
							{"Write app/q3-review/page.tsx\nWrite app/q3-review/slides (10 files)"}
						</TerminalOutput>
						<TerminalOutput delay={700} variant="success">
							Deck ready at localhost:3000/q3-review
						</TerminalOutput>
					</TerminalContent>
				</Terminal>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
