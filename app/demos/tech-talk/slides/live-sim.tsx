"use client";

import * as React from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";

import { Button } from "@/components/ui/button";
import type { ChartConfig } from "@/components/ui/chart";
import { useSlideSteps } from "@/components/ui/slide-cn/slide";
import { SlideChart, SlideChartContent, SlideChartTitle } from "@/components/ui/slide-cn/slide-chart";
import { Stat, StatGroup, StatLabel, StatValue } from "@/components/ui/slide-cn/stat";
import { cn } from "@/lib/utils";

import { SYSTEM } from "../data";
import { type } from "../frame";
import { createSim, SLOW_MS, summarise, type Sim, type SimMode } from "../sim";

/**
 * The stampede, running on the slide.
 *
 * The deck's next key applies the fixes in order (this slide claims two steps), so the
 * presenter never has to find a button. The buttons change the load, pause and restart.
 * Unmounting stops the loop, and the deck unmounts a slide when it leaves the screen.
 */

const TTL_MS = 6000;
const HISTORY_MS = 18000;
const WINDOW_MS = 12000;
const MAX_LATENCY = 1600;
const LOADS = [90, SYSTEM.podRps, 200];

const MODES = [
	{ name: "Cache-aside", detail: "every miss rebuilds" },
	{ name: "Single-flight", detail: "one rebuild, the rest wait" },
	{ name: "Serve stale", detail: "one rebuild, nobody waits" },
];

const config = {
	requests: { label: "Requests", color: "var(--chart-1)" },
} satisfies ChartConfig;

function startSim(mode: SimMode, rps: number) {
	const sim = createSim({
		seed: 20260312,
		poolSize: SYSTEM.poolSize,
		rebuildMs: SYSTEM.rebuildMs,
		ttlMs: TTL_MS,
		historyMs: HISTORY_MS,
	});
	// Arrive with a full window of history, so the slide never opens on an empty chart.
	sim.advance(HISTORY_MS, mode, rps);
	return sim;
}

/** Every request in the last 18 s as a dot: when it arrived, and how long it took. */
function drawStream(canvas: HTMLCanvasElement, sim: Sim) {
	const context = canvas.getContext("2d");
	if (!context) return;
	const ratio = window.devicePixelRatio || 1;
	const width = canvas.clientWidth;
	const height = canvas.clientHeight;
	if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
		canvas.width = Math.round(width * ratio);
		canvas.height = Math.round(height * ratio);
	}
	const styles = getComputedStyle(canvas);
	const foreground = styles.getPropertyValue("--foreground");
	const accent = styles.getPropertyValue("--primary");
	const fontSize = width < 520 ? 14 : 18;
	const left = fontSize * 4.2;
	const top = fontSize * 1.6;
	const bottom = height - 8;
	const x = (at: number) => left + ((at - (sim.now - HISTORY_MS)) / HISTORY_MS) * (width - left - 6);
	const y = (latency: number) => bottom - (Math.min(latency, MAX_LATENCY) / MAX_LATENCY) * (bottom - top);

	context.setTransform(ratio, 0, 0, ratio, 0, 0);
	context.clearRect(0, 0, width, height);
	context.font = `${fontSize}px ${styles.fontFamily}`;
	context.textBaseline = "middle";

	// Latency grid
	context.fillStyle = foreground;
	context.strokeStyle = foreground;
	context.lineWidth = 1;
	for (const latency of [0, 500, 1000, 1500]) {
		context.globalAlpha = 0.12;
		context.beginPath();
		context.moveTo(left, y(latency));
		context.lineTo(width, y(latency));
		context.stroke();
		context.globalAlpha = 0.75;
		context.textAlign = "right";
		context.fillText(latency === 0 ? "0" : latency >= 1000 ? `${latency / 1000} s` : `${latency} ms`, left - 10, y(latency));
	}

	// Where the key ran out
	context.setLineDash([4, 6]);
	context.textAlign = "left";
	for (const expiry of sim.expiries) {
		const at = x(expiry);
		if (at < left) continue;
		context.globalAlpha = 0.45;
		context.beginPath();
		context.moveTo(at, top);
		context.lineTo(at, bottom);
		context.stroke();
		context.globalAlpha = 0.75;
		if (at < width - fontSize * 4) context.fillText("expired", at + 6, fontSize * 0.7);
	}
	context.setLineDash([]);

	// Fast requests first, so the slow ones sit on top
	context.globalAlpha = 0.3;
	context.fillStyle = foreground;
	for (const request of sim.done) {
		if (request.latency >= SLOW_MS) continue;
		const at = x(request.at);
		if (at >= left) context.fillRect(at - 1.5, y(request.latency) - 1.5, 3, 3);
	}
	context.globalAlpha = 0.95;
	context.fillStyle = accent;
	for (const request of sim.done) {
		if (request.latency < SLOW_MS) continue;
		const at = x(request.at);
		if (at < left) continue;
		context.beginPath();
		context.arc(at, y(request.latency), 3.5, 0, Math.PI * 2);
		context.fill();
	}
	context.globalAlpha = 1;
}

export function LiveSimSlide() {
	const mode = Math.min(2, useSlideSteps(2)) as SimMode;
	const reducedMotion = useReducedMotion();
	const [rps, setRps] = React.useState(SYSTEM.podRps);
	const [sim, setSim] = React.useState(() => startSim(mode, SYSTEM.podRps));
	const [summary, setSummary] = React.useState(() => summarise(sim, WINDOW_MS));
	// Under reduced motion the simulation waits for the presenter to start it.
	const [chosen, setChosen] = React.useState<boolean | null>(null);
	const running = chosen ?? !reducedMotion;

	const canvasRef = React.useRef<HTMLCanvasElement>(null);
	const live = React.useRef({ mode, rps });
	const shownMode = React.useRef(mode);

	React.useEffect(() => {
		live.current = { mode, rps };
	}, [mode, rps]);

	const paint = React.useCallback(() => {
		if (canvasRef.current) drawStream(canvasRef.current, sim);
		setSummary(summarise(sim, WINDOW_MS));
	}, [sim]);

	// The loop. One frame advances the model by the real time that passed, capped so a
	// background tab does not come back to a burst.
	React.useEffect(() => {
		if (!running) {
			paint();
			return;
		}
		let frame = 0;
		let last = performance.now();
		let lastSummary = 0;
		const tick = (time: number) => {
			sim.advance(Math.min(100, time - last), live.current.mode, live.current.rps);
			last = time;
			if (canvasRef.current) drawStream(canvasRef.current, sim);
			// React state at 5 Hz is plenty for numbers people have to read.
			if (time - lastSummary > 200) {
				lastSummary = time;
				setSummary(summarise(sim, WINDOW_MS));
			}
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [sim, running, paint]);

	// While paused, a change of mode or load skips ahead a full window, so the result is
	// on screen without any motion.
	React.useEffect(() => {
		if (shownMode.current === mode) return;
		shownMode.current = mode;
		if (running) return;
		sim.advance(HISTORY_MS, mode, live.current.rps);
		paint();
	}, [mode, running, sim, paint]);

	React.useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const observer = new ResizeObserver(() => drawStream(canvas, sim));
		observer.observe(canvas);
		return () => observer.disconnect();
	}, [sim]);

	const restart = (nextRps = rps) => {
		setRps(nextRps);
		setSim(startSim(mode, nextRps));
	};

	const histogram = summary.histogram.map((row) => ({
		...row,
		fill: row.slow ? "var(--color-requests)" : "var(--chart-muted)",
	}));

	return (
		<div className={cn("flex h-full flex-col gap-4 @[88rem]/slide:gap-6", type.padding, "@[88rem]/slide:py-8")}>
			<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
				<div className="flex flex-col gap-2">
					<h1 className={type.heading}>Run it: one pod, one hot key</h1>
					<p className="text-lg text-muted-foreground">
						Seeded traffic. The TTL is 6 s here, not 30, so a stampede comes round while we watch.
					</p>
				</div>
				<div className="flex flex-wrap items-center gap-2 text-lg">
					<div role="group" aria-label="Requests per second" className="flex items-center gap-1 rounded-lg border p-1">
						{LOADS.map((load) => (
							<Button
								key={load}
								variant={load === rps ? "default" : "ghost"}
								aria-pressed={load === rps}
								onClick={() => restart(load)}
								className="h-10 px-3 text-lg tabular-nums"
							>
								{load}
							</Button>
						))}
						<span className="px-2 text-muted-foreground">req/s</span>
					</div>
					<Button variant="outline" onClick={() => setChosen(!running)} className="h-12 px-4 text-lg">
						{running ? <Pause aria-hidden /> : <Play aria-hidden />}
						{running ? "Pause" : "Run"}
					</Button>
					<Button variant="outline" onClick={() => restart()} className="h-12 px-4 text-lg">
						<RotateCcw aria-hidden />
						Restart
					</Button>
				</div>
			</div>

			<ol aria-label="Read path" className="grid gap-2 text-lg @3xl/slide:grid-cols-3">
				{MODES.map((item, index) => (
					<li
						key={item.name}
						aria-current={index === mode ? "step" : undefined}
						data-state={index === mode ? "current" : index < mode ? "done" : "upcoming"}
						className="flex items-baseline gap-3 rounded-lg border px-4 py-2 transition-colors data-[state=current]:border-primary data-[state=current]:bg-primary data-[state=current]:text-primary-foreground data-[state=upcoming]:text-muted-foreground"
					>
						<span className="font-semibold">{item.name}</span>
						<span className="opacity-80">{item.detail}</span>
					</li>
				))}
			</ol>

			<div className="grid flex-1 gap-6 @3xl/slide:min-h-0 @3xl/slide:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
				<figure className="flex min-w-0 flex-col gap-3 @3xl/slide:min-h-0">
					<figcaption className="text-lg font-semibold @[88rem]/slide:text-xl">
						Every request in the last 18 seconds
					</figcaption>
					<canvas
						ref={canvasRef}
						role="img"
						aria-label={`Latency of each request over the last 18 seconds. ${summary.slow} of ${summary.total} recent requests took longer than ${SLOW_MS} ms.`}
						className="h-56 w-full font-sans @3xl/slide:h-auto @3xl/slide:min-h-0 @3xl/slide:flex-1"
					/>
					<div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-lg">
						<span className="text-muted-foreground">Pool</span>
						<span aria-hidden className="flex gap-1">
							{Array.from({ length: SYSTEM.poolSize }, (_, index) => (
								<span
									key={index}
									className={cn("h-5 w-2 rounded-sm @3xl/slide:w-3", index < summary.busy ? "bg-primary" : "bg-foreground/15")}
								/>
							))}
						</span>
						<span className="tabular-nums">
							{summary.busy} of {SYSTEM.poolSize} busy, {summary.queued} waiting
						</span>
					</div>
				</figure>

				<div className="flex min-w-0 flex-col gap-4 @3xl/slide:min-h-0">
					<div className="h-56 @3xl/slide:h-auto @3xl/slide:min-h-0 @3xl/slide:flex-1">
						<SlideChart className="gap-3 @3xl/slide:gap-3">
							<SlideChartTitle className="text-lg @[88rem]/slide:text-xl">Latency, last 12 seconds</SlideChartTitle>
							<SlideChartContent config={config} className="text-base @[88rem]/slide:text-lg">
								<BarChart accessibilityLayer data={histogram} margin={{ top: 28, left: 4, right: 4 }} barCategoryGap="16%">
									<XAxis dataKey="bucket" tickLine={false} axisLine={false} tickMargin={6} interval={0} />
									<YAxis hide scale="sqrt" domain={[0, (max: number) => Math.max(400, max * 1.1)]} />
									<Bar dataKey="requests" radius={3} isAnimationActive={false}>
										<LabelList dataKey="requests" position="top" offset={8} className="fill-foreground tabular-nums" />
									</Bar>
								</BarChart>
							</SlideChartContent>
						</SlideChart>
					</div>
					<StatGroup className="grid-cols-3 gap-x-4 @3xl/slide:gap-x-6">
						<Stat size="sm">
							<StatLabel>p99, ms</StatLabel>
							<StatValue className={summary.p99 >= SLOW_MS ? "text-primary" : undefined}>
								{summary.p99.toLocaleString("en-US")}
							</StatValue>
						</Stat>
						<Stat size="sm">
							<StatLabel>slow requests</StatLabel>
							<StatValue>{summary.slow}</StatValue>
						</Stat>
						<Stat size="sm">
							<StatLabel>rebuilds</StatLabel>
							<StatValue>{summary.rebuilds}</StatValue>
						</Stat>
					</StatGroup>
				</div>
			</div>
		</div>
	);
}
