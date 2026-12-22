import Link from "next/link";

const groups: { title: string; items: [string, string][] }[] = [
	{
		title: "New components",
		items: [
			["step", "Step: reveal on the next key"],
			["stat", "Stat"],
			["quote", "Quote"],
			["logo-cloud", "Logo Cloud"],
			["agenda", "Agenda"],
			["terminal", "Terminal"],
			["browser-frame", "Browser Frame"],
			["chart", "Chart (SlideChart)"],
			["chart/themes", "Chart colours in each theme"],
			["diagram", "Diagram (React Flow)"],
			["whiteboard", "Whiteboard (Excalidraw)"],
		],
	},
	{
		title: "Existing components, refactored",
		items: [
			["existing", "Layouts, Callout, Timeline, CodeBlock, Reveal, SlideImage"],
			["existing/embedded", "The same, in small embedded decks"],
			["existing/themes", "Callout variants in each theme"],
			["backgrounds", "Backgrounds, old and new"],
		],
	},
];

export default function PreviewIndex() {
	return (
		<main className="mx-auto flex max-w-2xl flex-col gap-10 px-6 py-16">
			<header className="flex flex-col gap-2">
				<h1 className="text-3xl font-semibold tracking-tight">Component previews</h1>
				<p className="text-muted-foreground">
					One deck per component, showing its variations and how it composes. Use the arrow keys inside a deck.
				</p>
			</header>
			{groups.map((group) => (
				<section key={group.title} className="flex flex-col gap-3">
					<h2 className="text-sm font-medium text-muted-foreground">{group.title}</h2>
					<ul className="flex flex-col divide-y rounded-lg border">
						{group.items.map(([path, label]) => (
							<li key={path}>
								<Link href={`/preview/${path}`} className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-muted/50">
									<span>{label}</span>
									<span className="font-mono text-xs text-muted-foreground">/preview/{path}</span>
								</Link>
							</li>
						))}
					</ul>
				</section>
			))}
		</main>
	);
}
