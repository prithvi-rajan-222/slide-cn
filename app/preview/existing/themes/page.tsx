"use client";

import * as React from "react";
import { useTheme } from "next-themes";

import registry from "@/registry.json";
import { Callout } from "@/components/ui/slide-cn/callout";
import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";
import { LinearGradient } from "@/components/ui/slide-cn/backgrounds/gradients/linear";

type ThemeItem = { name: string; title?: string; cssVars?: { light?: Record<string, string>; dark?: Record<string, string> } };

const themes = (registry.items as ThemeItem[]).filter((item) => item.name.endsWith("-theme"));

/** Callout, CodeBlock and Timeline under each registry theme, in the current light or dark mode. */
export default function ExistingThemesPreviewPage() {
	const { resolvedTheme } = useTheme();
	const [mounted, setMounted] = React.useState(false);
	React.useEffect(() => setMounted(true), []);
	const mode = mounted && resolvedTheme === "light" ? "light" : "dark";

	return (
		<main className="grid gap-6 p-6 lg:grid-cols-3">
			{themes.map((theme) => (
				<section
					key={theme.name}
					data-theme={theme.name}
					className="relative isolate overflow-hidden rounded-xl border text-foreground"
					style={theme.cssVars?.[mode] as React.CSSProperties}
				>
					<LinearGradient className="absolute inset-0 -z-10" />
					<div className="flex flex-col gap-4 p-6">
						<h2 className="text-2xl font-bold">
							{theme.title ?? theme.name} ({mode})
						</h2>
						<Callout title="Info">Follows the primary token.</Callout>
						<Callout variant="success" title="Success">
							Readable on any theme.
						</Callout>
						<Callout variant="warning" title="Warning">
							Readable on any theme.
						</Callout>
						<Callout variant="error" title="Error">
							Readable even on a red theme.
						</Callout>
						<CodeBlock
							language="tsx"
							title="theme.tsx"
							highlightLines={[2]}
							code={`export function Total({ items }: Props) {\n  const total = items.reduce((sum, n) => sum + n, 0)\n  return <p className="font-bold">{"Total: " + total}</p>\n}`}
						/>
						<Timeline orientation="vertical">
							<TimelineItem label="Plan">Scope the work.</TimelineItem>
							<TimelineItem label="Ship">Release it.</TimelineItem>
						</Timeline>
					</div>
				</section>
			))}
		</main>
	);
}
