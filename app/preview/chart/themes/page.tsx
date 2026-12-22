"use client";

import registry from "@/registry.json";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { ChartFiveSeriesBarDemo, ChartFiveSeriesLineDemo } from "@/components/docs/chart-demos";

type RegistryTheme = {
	name: string;
	title: string;
	type: string;
	cssVars: {
		theme?: Record<string, string>;
		light?: Record<string, string>;
		dark?: Record<string, string>;
	};
};

const themes = (registry.items as RegistryTheme[]).filter((item) => item.type === "registry:theme");

/**
 * Every Slide-CN theme in light and dark, with all five chart colours on screen at once.
 * The theme is applied with inline CSS variables, the same way the docs ThemePicker does it.
 */
export default function ChartThemesPreviewPage() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{themes.flatMap((theme) =>
					(["light", "dark"] as const).map((mode) => (
						<Slide key={`${theme.name}-${mode}`}>
							<div
								data-theme-preview={`${theme.name}-${mode}`}
								style={{ ...theme.cssVars.theme, ...theme.cssVars[mode] } as React.CSSProperties}
								className="flex h-full w-full flex-col gap-4 bg-background p-6 text-foreground @3xl/slide:p-10"
							>
								<p className="text-lg font-medium text-muted-foreground @5xl/slide:text-xl">
									{theme.title}, {mode}
								</p>
								<div className="grid min-h-0 flex-1 grid-cols-1 gap-8 @3xl/slide:grid-cols-2">
									<div className="min-h-0 rounded-xl bg-card p-4 @3xl/slide:p-6">
										<ChartFiveSeriesBarDemo />
									</div>
									<div className="min-h-0">
										<ChartFiveSeriesLineDemo />
									</div>
								</div>
							</div>
						</Slide>
					))
				)}
			</Deck>
		</div>
	);
}
