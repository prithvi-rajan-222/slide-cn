"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { type ChartConfig } from "@/components/ui/chart";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";
import {
	Stat,
	StatDelta,
	StatDescription,
	StatGroup,
	StatLabel,
	StatValue,
} from "@/components/ui/slide-cn/stat";

import { Choice, Hint, frame, headingClass, ledeClass } from "../parts";

/**
 * A stand-in for a metrics endpoint. Every reading is a pure function of the tick
 * number, so the demo works offline and looks the same on every visit. In a real deck,
 * replace `reading(tick)` with the response of your own API.
 */
function jitter(seed: number) {
	const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
	return x - Math.floor(x);
}

function reading(tick: number) {
	return {
		viewers: Math.round(1240 + tick * 4 + 150 * Math.sin(tick / 6) + 70 * jitter(tick)),
		requests: Math.round(8600 + 900 * Math.sin(tick / 9 + 1) + 500 * jitter(tick + 50)),
		latency: Math.round(182 + 26 * Math.sin(tick / 5 + 2) + 22 * jitter(tick + 99)),
	};
}

const WINDOW = 30;
const START = 60;
const INTERVAL = 1000;

const config = {
	viewers: { label: "Viewers", color: "var(--chart-1)" },
} satisfies ChartConfig;

const number = new Intl.NumberFormat("en-US");

function change(now: number, before: number) {
	const percent = ((now - before) / before) * 100;
	return {
		trend: percent > 0.05 ? ("up" as const) : percent < -0.05 ? ("down" as const) : ("neutral" as const),
		text: `${Math.abs(percent).toFixed(1)}%`,
	};
}

export function LiveDataSlideContent() {
	const [tick, setTick] = React.useState(START);
	const [running, setRunning] = React.useState(true);

	// The feed runs only while this slide is mounted, which is only while it is on screen.
	React.useEffect(() => {
		if (!running) return;
		const timer = window.setInterval(() => setTick((current) => current + 1), INTERVAL);
		return () => window.clearInterval(timer);
	}, [running]);

	const series = React.useMemo(
		() =>
			Array.from({ length: WINDOW }, (_, i) => {
				const secondsAgo = WINDOW - 1 - i;
				return {
					label: secondsAgo === 0 ? "now" : `${secondsAgo}s`,
					viewers: reading(tick - secondsAgo).viewers,
				};
			}),
		[tick]
	);

	const now = reading(tick);
	const before = reading(tick - (WINDOW - 1));
	const viewers = change(now.viewers, before.viewers);
	const requests = change(now.requests, before.requests);
	const latency = change(now.latency, before.latency);

	return (
		<HeaderWithContent className={frame}>
			<div className="flex flex-col gap-4 @4xl/slide:flex-row @4xl/slide:items-end @4xl/slide:justify-between @4xl/slide:gap-10">
				<div className="flex flex-col gap-3">
					<HeaderWithContentHeader className={headingClass}>
						These numbers were not typed in.
					</HeaderWithContentHeader>
					<p className={ledeClass}>The slide asks for its data when it appears.</p>
					<Hint>Pause the feed, or leave the slide: it stops with it.</Hint>
				</div>
				<div data-no-swipe className="shrink-0">
					<Choice onClick={() => setRunning((value) => !value)}>
						{running ? <Pause aria-hidden className="size-[1em]" /> : <Play aria-hidden className="size-[1em]" />}
						{running ? "Pause the feed" : "Resume the feed"}
					</Choice>
				</div>
			</div>
			<HeaderWithContentContent className="grid min-h-0 grid-cols-1 gap-6 @4xl/slide:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] @4xl/slide:grid-rows-[minmax(0,1fr)] @5xl/slide:gap-12">
				<div className="flex flex-col justify-center gap-6 @5xl/slide:gap-7">
					<StatGroup className="grid-cols-2 gap-y-6 @4xl/slide:grid-cols-1 @5xl/slide:gap-y-7">
						<Stat size="sm">
							<StatLabel>Watching right now</StatLabel>
							<StatValue className="@5xl/slide:text-[3.25rem]">{number.format(now.viewers)}</StatValue>
							<StatDescription>
								<StatDelta trend={viewers.trend}>{viewers.text}</StatDelta> in 30s
							</StatDescription>
						</Stat>
						<Stat size="sm">
							<StatLabel>Requests per minute</StatLabel>
							<StatValue className="@5xl/slide:text-[3.25rem]">{number.format(now.requests)}</StatValue>
							<StatDescription>
								<StatDelta trend={requests.trend}>{requests.text}</StatDelta> in 30s
							</StatDescription>
						</Stat>
						<Stat size="sm">
							<StatLabel>p95 latency</StatLabel>
							<StatValue className="@5xl/slide:text-[3.25rem]">{now.latency} ms</StatValue>
							<StatDescription>
								{/* Slower is worse, so the colour is the opposite of the arrow */}
								<StatDelta
									trend={latency.trend}
									tone={latency.trend === "up" ? "negative" : latency.trend === "down" ? "positive" : "neutral"}
								>
									{latency.text}
								</StatDelta>{" "}
								in 30s
							</StatDescription>
						</Stat>
					</StatGroup>
				</div>
				<div className="flex min-h-96 min-w-0 flex-col gap-4 @4xl/slide:min-h-0">
					<div className="flex min-h-0 flex-1 flex-col rounded-xl border bg-card p-5 @5xl/slide:p-7">
						<SlideChart>
							<SlideChartHeader>
								<SlideChartTitle className="flex items-center gap-3">
									<span
										aria-hidden
										data-running={running}
										className="size-3 shrink-0 rounded-full bg-primary data-[running=true]:animate-pulse data-[running=false]:opacity-40 motion-reduce:animate-none"
									/>
									{running ? "Live" : "Paused"}: viewers, last 30 seconds
								</SlideChartTitle>
							</SlideChartHeader>
							<SlideChartContent config={config}>
								<AreaChart accessibilityLayer data={series} margin={{ left: 0, right: 28, top: 8 }}>
									<CartesianGrid vertical={false} />
									<XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} interval={WINDOW - 2} />
									<YAxis tickLine={false} axisLine={false} width="auto" domain={["dataMin - 60", "dataMax + 60"]} tickFormatter={(value: number) => number.format(Math.round(value / 10) * 10)} />
									<Area
										dataKey="viewers"
										type="monotone"
										stroke="var(--color-viewers)"
										strokeWidth={3}
										fill="var(--color-viewers)"
										fillOpacity={0.18}
										isAnimationActive={false}
									/>
								</AreaChart>
							</SlideChartContent>
							<SlideChartCaption>
								Simulated here. In your deck:{" "}
								<code className="font-mono text-[0.9em] text-foreground">fetch(&quot;/api/metrics&quot;)</code>
							</SlideChartCaption>
						</SlideChart>
					</div>
				</div>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
