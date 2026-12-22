"use client";

import * as React from "react";
import { GitPullRequestIcon, LockIcon, PlayIcon, RotateCcwIcon } from "lucide-react";

import {
	BrowserFrame,
	BrowserFrameBar,
	BrowserFrameContent,
	BrowserFrameUrl,
} from "@/components/ui/slide-cn/browser-frame";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { cn } from "@/lib/utils";

import { product, type DemoTest } from "../data";
import { bodySize, Headline, slidePadding } from "../parts/pitch-slide";
import { RunDot, RunDotStyles, type RunStatus } from "../parts/test-dots";

/* -------------------------------------------------------------------------- */
/* The simulated CI                                                           */
/* -------------------------------------------------------------------------- */

/** A run fails when any test that is not quarantined flakes on it. Deterministic, so it demos the same every time. */
function runOutcome(runNumber: number, tests: DemoTest[], quarantined: Set<string>): RunStatus {
	const failed = tests.some(
		(test) =>
			test.failsEvery !== null &&
			!quarantined.has(test.id) &&
			runNumber % test.failsEvery.modulo === test.failsEvery.remainder
	);
	return failed ? "fail" : "pass";
}

const initialRuns: RunStatus[] = Array.from({ length: product.runWindow }, (_, i) =>
	runOutcome(i, product.tests, new Set())
);

const button =
	"inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-3.5 py-2 font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-default disabled:opacity-50 [&_svg]:size-[1em]";

/** The Brindle dashboard for one repository. Everything in it works. */
function BrindleApp() {
	const [runs, setRuns] = React.useState(initialRuns);
	const [runCount, setRunCount] = React.useState(product.runWindow);
	const [pending, setPending] = React.useState(0);
	const [quarantined, setQuarantined] = React.useState<Set<string>>(() => new Set());
	const [filter, setFilter] = React.useState("");

	// One queued run finishes every 140ms.
	React.useEffect(() => {
		if (pending === 0) return;
		const timer = window.setTimeout(() => {
			setRuns((list) => [...list.slice(1), runOutcome(runCount, product.tests, quarantined)]);
			setRunCount((n) => n + 1);
			setPending((n) => n - 1);
		}, 140);
		return () => window.clearTimeout(timer);
	}, [pending, runCount, quarantined]);

	const running = pending > 0;
	const passRate = Math.round((runs.filter((run) => run === "pass").length / runs.length) * 100);
	const healthy = passRate === 100;
	const query = filter.trim().toLowerCase();
	const visible = product.tests.filter(
		(test) => !query || `${test.file} ${test.name}`.toLowerCase().includes(query)
	);

	const toggle = (id: string) =>
		setQuarantined((set) => {
			const next = new Set(set);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});

	return (
		<div className="flex min-h-full flex-col gap-5 p-4 text-sm @3xl/slide:p-6 @5xl/slide:text-lg">
			<RunDotStyles />

			{/* Health of main */}
			<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
				<div className="flex flex-col gap-1">
					<div className="font-medium text-muted-foreground">{product.repo}, main</div>
					<div className="flex items-baseline gap-3">
						<output
							aria-live="polite"
							className={cn(
								"text-4xl font-semibold tracking-tight tabular-nums transition-colors @5xl/slide:text-6xl",
								healthy ? "text-(--pitch-pass)" : "text-(--pitch-fail)"
							)}
						>
							{passRate}%
						</output>
						<span className="text-muted-foreground">of the last {runs.length} runs passed</span>
					</div>
				</div>
				<button
					type="button"
					disabled={running}
					onClick={() => setPending(product.runWindow)}
					className={cn(button, "bg-primary text-primary-foreground hover:bg-primary/90")}
				>
					{running ? <RotateCcwIcon aria-hidden className="motion-safe:animate-spin" /> : <PlayIcon aria-hidden />}
					{running ? "Running" : `Run main ${product.runWindow} times`}
				</button>
			</div>

			{/* The last runs, oldest on the left */}
			<div
				role="img"
				aria-label={`Last ${runs.length} runs: ${runs.filter((run) => run === "fail").length} failed`}
				className="grid grid-flow-col auto-cols-fr gap-1.5 @3xl/slide:gap-2.5"
			>
				{runs.map((run, i) => (
					<RunDot
						key={runCount - runs.length + i}
						status={run}
						className="aspect-auto h-6 rounded-md @5xl/slide:h-8"
					/>
				))}
			</div>

			{/* Tests */}
			<div className="flex flex-col gap-3">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<div className="font-semibold">Tests by flake rate</div>
					<input
						type="text"
						value={filter}
						onChange={(event) => setFilter(event.target.value)}
						placeholder="Filter tests"
						aria-label="Filter tests"
						className="w-full max-w-64 rounded-lg border border-input bg-background px-3 py-1.5 outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
					/>
				</div>
				<ul className="flex flex-col divide-y divide-border rounded-lg border">
					{visible.map((test) => {
						const flaky = test.failsEvery !== null;
						const held = quarantined.has(test.id);
						return (
							<li key={test.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5 @3xl/slide:px-4">
								<div className="min-w-0 flex-1 basis-56">
									<div className="truncate font-medium">{test.name}</div>
									<div className="truncate font-mono text-muted-foreground">
										{test.file}
										{held && test.fixPr && (
											<span className="ml-3 inline-flex items-center gap-1 font-sans text-(--pitch-pass)">
												<GitPullRequestIcon aria-hidden className="size-[1em]" />
												Fix opened in #{test.fixPr}
											</span>
										)}
									</div>
								</div>
								<div
									className={cn(
										"w-[4.5ch] text-right font-semibold tabular-nums",
										flaky ? (held ? "text-muted-foreground" : "text-(--pitch-fail)") : "text-muted-foreground"
									)}
								>
									{Math.round(test.flakeRate * 100)}%
								</div>
								{flaky ? (
									<button
										type="button"
										aria-pressed={held}
										onClick={() => toggle(test.id)}
										className={cn(
											button,
											"w-[9.5em] border",
											held
												? "border-transparent bg-muted text-foreground hover:bg-muted/70"
												: "border-foreground/30 hover:bg-foreground/10"
										)}
									>
										{held && <LockIcon aria-hidden />}
										{held ? "Quarantined" : "Quarantine"}
									</button>
								) : (
									<div className="w-[9.5em] text-center text-muted-foreground">Stable</div>
								)}
							</li>
						);
					})}
					{visible.length === 0 && (
						<li className="px-4 py-3 text-muted-foreground">
							No test matches &ldquo;{filter}&rdquo;. Clear the filter to see all {product.tests.length}.
						</li>
					)}
				</ul>
			</div>
		</div>
	);
}

/* -------------------------------------------------------------------------- */
/* The slide                                                                  */
/* -------------------------------------------------------------------------- */

export function ProductSlideContent() {
	return (
		<HorizontalSplit ratio={0.3} className={cn("gap-8 @5xl/slide:gap-12", slidePadding)}>
			<HorizontalSplitLeft className="flex h-auto flex-col gap-6 @xl/slide:h-full @xl/slide:justify-center">
				<Headline>{product.headline}</Headline>
				<ol className={cn(bodySize, "flex list-decimal flex-col gap-2 pl-[1.2em] text-pretty text-foreground/80 marker:text-muted-foreground")}>
					{product.script.map((line) => (
						<li key={line}>{line}</li>
					))}
				</ol>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex h-auto min-h-0 items-center @xl/slide:h-full">
				{/* A fixed height on a wide slide, so the frame does not jump when the filter empties the list. */}
				<BrowserFrame className="@xl/slide:h-full @xl/slide:max-h-[36rem]">
					<BrowserFrameBar>
						<BrowserFrameUrl>
							<LockIcon aria-hidden />
							{product.url}
						</BrowserFrameUrl>
					</BrowserFrameBar>
					<BrowserFrameContent>
						<BrindleApp />
					</BrowserFrameContent>
				</BrowserFrame>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
