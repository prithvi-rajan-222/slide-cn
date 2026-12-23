"use client";

import { useTheme } from "next-themes";

import registry from "@/registry.json";
import { Card, CardContent } from "@/components/ui/card";
import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { HorizontalSplit } from "@/components/ui/slide-cn/horizontal-split";
import {
	Stat,
	StatDelta,
	StatDescription,
	StatGroup,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";

function Heading({ children }: { children: React.ReactNode }) {
	return (
		<h2 className="text-2xl font-bold tracking-tight @3xl/slide:text-5xl">{children}</h2>
	);
}

type RegistryTheme = {
	name: string;
	title: string;
	type: string;
	cssVars: { theme?: Record<string, string>; light?: Record<string, string>; dark?: Record<string, string> };
};

const themes = (registry.items as RegistryTheme[]).filter((t) => t.type === "registry:theme");

/** Applies a registry theme to its children, in the page's current light or dark mode. */
function Themed({ theme, children }: { theme: RegistryTheme; children: React.ReactNode }) {
	const { resolvedTheme } = useTheme();
	const mode = resolvedTheme === "light" ? theme.cssVars.light : theme.cssVars.dark;
	return (
		<div
			data-theme={theme.name}
			className="flex flex-col gap-4 rounded-xl border bg-background p-5 text-foreground @5xl/slide:p-8"
			style={{ ...theme.cssVars.theme, ...mode } as React.CSSProperties}
		>
			<div className="text-sm font-medium text-muted-foreground @5xl/slide:text-lg">{theme.title}</div>
			{children}
		</div>
	);
}

const signups = [38, 44, 41, 52, 60, 58, 71, 80, 77, 92, 104, 118];

export default function StatPreview() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. One big number */}
				<Slide>
					<div className="flex h-full items-center justify-center p-6 @3xl/slide:p-12">
						<Stat size="xl" align="center">
							<StatLabel>Decks presented with Slide-CN</StatLabel>
							<StatValue>
								<StatNumber value={48200} />
							</StatValue>
							<StatDescription>
								<StatDelta trend="up">12%</StatDelta> since last quarter
							</StatDescription>
						</Stat>
					</div>
				</Slide>

				{/* 2. A row of stats that wraps on its own */}
				<Slide>
					<div className="flex min-h-full flex-col justify-center gap-8 p-6 @3xl/slide:gap-16 @3xl/slide:p-12">
						<Heading>Traction</Heading>
						<StatGroup>
							<Stat>
								<StatLabel>Annual recurring revenue</StatLabel>
								<StatValue>
									$<StatNumber value={1.2} />M
								</StatValue>
								<StatDescription>
									<StatDelta trend="up">38%</StatDelta> year over year
								</StatDescription>
							</Stat>
							<Stat>
								<StatLabel>Paying teams</StatLabel>
								<StatValue>
									<StatNumber value={640} delay={0.1} />
								</StatValue>
								<StatDescription>
									<StatDelta trend="up">112</StatDelta> this quarter
								</StatDescription>
							</Stat>
							<Stat>
								<StatLabel>Net revenue retention</StatLabel>
								<StatValue>
									<StatNumber value={118} delay={0.2} />%
								</StatValue>
								<StatDescription>
									<StatDelta trend="neutral">Flat</StatDelta> on last quarter
								</StatDescription>
							</Stat>
							<Stat>
								<StatLabel>Monthly churn</StatLabel>
								<StatValue>
									<StatNumber value={0.8} delay={0.3} />%
								</StatValue>
								<StatDescription>
									<StatDelta trend="down" tone="positive">
										0.3 pts
									</StatDelta>{" "}
									lower is better
								</StatDescription>
							</Stat>
						</StatGroup>
					</div>
				</Slide>

				{/* 3. Two by two, each stat in a Card */}
				<Slide>
					<div className="flex min-h-full flex-col justify-center gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<Heading>Benchmarks</Heading>
						<StatGroup className="gap-4 @2xl/slide:grid-cols-2 @3xl/slide:gap-6">
							<Card>
								<CardContent>
									<Stat>
										<StatLabel>Cold start</StatLabel>
										<StatValue>
											<StatNumber value={84} /> ms
										</StatValue>
										<StatDescription>
											<StatDelta trend="down" tone="positive">
												61%
											</StatDelta>{" "}
											against v1
										</StatDescription>
									</Stat>
								</CardContent>
							</Card>
							<Card>
								<CardContent>
									<Stat>
										<StatLabel>Bundle size</StatLabel>
										<StatValue>
											<StatNumber value={12.4} /> kB
										</StatValue>
										<StatDescription>
											<StatDelta trend="up" tone="negative">
												0.6 kB
											</StatDelta>{" "}
											against v1
										</StatDescription>
									</Stat>
								</CardContent>
							</Card>
							<Card>
								<CardContent>
									<Stat>
										<StatLabel>Lighthouse score</StatLabel>
										<StatValue>
											<StatNumber value={99} />
										</StatValue>
										<StatDescription>
											<StatDelta trend="up">4 pts</StatDelta> against v1
										</StatDescription>
									</Stat>
								</CardContent>
							</Card>
							<Card>
								<CardContent>
									<Stat>
										<StatLabel>Requests per second</StatLabel>
										<StatValue>
											<StatNumber value={18500} />
										</StatValue>
										<StatDescription>
											<StatDelta trend="neutral">No change</StatDelta>
										</StatDescription>
									</Stat>
								</CardContent>
							</Card>
						</StatGroup>
					</div>
				</Slide>

				{/* 4. In a split, next to a chart */}
				<Slide>
					<HorizontalSplit ratio={0.45} className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<div className="flex flex-col justify-center gap-6">
							<Heading>Signups keep compounding</Heading>
							<Stat size="lg">
								<StatLabel>Signups in December</StatLabel>
								<StatValue>
									<StatNumber value={11800} />
								</StatValue>
								<StatDescription>
									<StatDelta trend="up">3.1x</StatDelta> the number in January
								</StatDescription>
							</Stat>
						</div>
						<Card className="w-full">
							<CardContent>
								<div
									role="img"
									aria-label="Signups per month, rising from 3,800 in January to 11,800 in December"
									className="flex h-48 items-end gap-2 @3xl/slide:h-80"
								>
									{signups.map((n, i) => (
										<div
											key={i}
											className="flex-1 rounded-sm bg-chart-1"
											style={{ height: `${(n / 118) * 100}%` }}
										/>
									))}
								</div>
							</CardContent>
						</Card>
					</HorizontalSplit>
				</Slide>

				{/* 5. Sizes */}
				<Slide>
					<div className="flex min-h-full flex-col justify-center gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<Heading>Sizes</Heading>
						<StatGroup className="items-end @3xl/slide:grid-cols-2">
							<Stat size="sm">
								<StatLabel>size=&quot;sm&quot;</StatLabel>
								<StatValue>99.99%</StatValue>
							</Stat>
							<Stat>
								<StatLabel>default</StatLabel>
								<StatValue>99.99%</StatValue>
							</Stat>
							<Stat size="lg">
								<StatLabel>size=&quot;lg&quot;</StatLabel>
								<StatValue>99.99%</StatValue>
							</Stat>
							<Stat data-test="override">
								<StatLabel className="text-sm">text-sm on the label</StatLabel>
								<StatValue className="text-7xl">99.99%</StatValue>
							</Stat>
						</StatGroup>
					</div>
				</Slide>

				{/* 6. Long content, label on top, and the bare minimum */}
				<Slide>
					<HorizontalSplit className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<div className="flex flex-col justify-center">
							<Stat size="lg">
								<StatLabel className="order-first">Total value processed since launch</StatLabel>
								<StatValue>
									<StatNumber
										value={1284500}
										format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
									/>
								</StatValue>
								<StatDescription>
									A long value fits half a slide at the lg size. Keep xl for a short value on a slide of its own.
								</StatDescription>
							</Stat>
						</div>
						<div className="flex flex-col justify-center">
							<Stat size="xl" align="center">
								<StatValue>42</StatValue>
							</Stat>
						</div>
					</HorizontalSplit>
				</Slide>
				{/* 7. Trend colours on the bundled themes (switch light and dark to see both) */}
				<Slide>
					<div className="flex min-h-full flex-col justify-center gap-6 p-6 @3xl/slide:gap-10 @3xl/slide:p-12">
						<Heading>On every theme</Heading>
						<div className="grid gap-4 @3xl/slide:grid-cols-3 @3xl/slide:gap-6">
							{themes.map((theme) => (
								<Themed key={theme.name} theme={theme}>
									<Stat>
										<StatLabel>Conversion</StatLabel>
										<StatValue>4.8%</StatValue>
										<StatDescription>
											<StatDelta trend="up">0.6 pts</StatDelta> on last month
										</StatDescription>
									</Stat>
									<Card>
										<CardContent>
											<Stat size="sm">
												<StatLabel>Error rate</StatLabel>
												<StatValue>1.9%</StatValue>
												<StatDescription>
													<StatDelta trend="up" tone="negative">
														0.4 pts
													</StatDelta>{" "}
													on last month
												</StatDescription>
											</Stat>
										</CardContent>
									</Card>
								</Themed>
							))}
						</div>
					</div>
				</Slide>
			</Deck>
		</div>
	);
}
