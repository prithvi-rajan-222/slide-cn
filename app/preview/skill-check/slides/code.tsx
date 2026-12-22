"use client";

import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { Step } from "@/components/ui/slide-cn/step";

// Placeholder data: replace before presenting
const code = `import { defineConfig } from "@northwind/build";

export default defineConfig({
  cache: {
    remote: "https://cache.northwind.example",
    ttl: "14d",
  },
  workers: { min: 4, max: 64 },
  budget: { bundle: "10kB" },
});`;

export function CodeSlide() {
	return (
		<HorizontalSplit ratio={0.4} className="gap-8 p-8 @3xl/slide:gap-12 @3xl/slide:p-12">
			<HorizontalSplitLeft className="flex flex-col justify-center gap-8">
				<h2 className="text-3xl font-bold @3xl/slide:text-4xl @5xl/slide:text-6xl">One config file replaces three</h2>
				<ul className="grid list-disc gap-4 pl-8 text-xl text-muted-foreground @3xl/slide:text-2xl @5xl/slide:text-3xl">
					<li>Typed, with editor completion</li>
					<Step asChild>
						<li>The remote cache is four lines</li>
					</Step>
					<Step asChild>
						<li>Bundle budgets live beside it</li>
					</Step>
				</ul>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex min-h-0 items-center">
				<CodeBlock title="northwind.config.ts" language="typescript" code={code} highlightLines={[[4, 7], 9]} />
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
