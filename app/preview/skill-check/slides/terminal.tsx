"use client";

import { Callout } from "@/components/ui/slide-cn/callout";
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

export function TerminalSlide() {
	return (
		<HeaderWithContent className="p-12">
			<HeaderWithContentHeader>A cold build now finishes in 38 seconds</HeaderWithContentHeader>
			<HeaderWithContentContent className="flex flex-col justify-center gap-8">
				{/* Placeholder data: replace before presenting */}
				<Terminal variant="dark" speed={35} className="mx-auto w-full max-w-4xl">
					<TerminalHeader>
						<TerminalTitle>zsh: northwind/web</TerminalTitle>
						<TerminalReplay />
					</TerminalHeader>
					<TerminalContent>
						<TerminalCommand>nw build --cold</TerminalCommand>
						<TerminalOutput>Restored 1,284 of 1,380 tasks from the remote cache</TerminalOutput>
						<TerminalOutput variant="success">Built 212 packages in 38.2s</TerminalOutput>
						<TerminalCommand prompt=">" delay={600}>
							nw deploy --canary
						</TerminalCommand>
						<TerminalOutput variant="error" delay={400}>
							Bundle budget exceeded: web/app +12 kB
						</TerminalOutput>
					</TerminalContent>
				</Terminal>
				<Callout variant="warning" title="Bundle budgets are now enforced" className="mx-auto w-full max-w-4xl">
					A deploy stops when a bundle grows by more than 10 kB.
				</Callout>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
