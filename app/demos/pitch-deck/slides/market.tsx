"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, LabelList, XAxis, YAxis } from "recharts";
import { RotateCcwIcon } from "lucide-react";

import { type ChartConfig } from "@/components/ui/chart";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	SlideChart,
	SlideChartContent,
	SlideChartDescription,
} from "@/components/ui/slide-cn/slide-chart";
import {
	Stat,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";
import { cn } from "@/lib/utils";

import { market, marketAssumptions, type MarketKey } from "../data";
import { PitchSlide } from "../parts/pitch-slide";
import { Range } from "../parts/range";
import { display } from "../theme";

type Values = Record<MarketKey, number>;

const defaults = Object.fromEntries(marketAssumptions.map((a) => [a.key, a.value])) as Values;

const money: Intl.NumberFormatOptions = {
	style: "currency",
	currency: "USD",
	notation: "compact",
	maximumSignificantDigits: 3,
};
const formatMoney = (value: number) => new Intl.NumberFormat("en-US", money).format(value);

const config = {
	revenue: { label: "Revenue", color: "var(--chart-1)" },
} satisfies ChartConfig;

/** The whole model. Four inputs in, three numbers and a curve out. */
function model(v: Values) {
	const total = v.companies * v.engineers * v.price * 12;
	const serviceable = total * market.serviceableShare;
	const yearFive = serviceable * (v.share / 100);
	const path = market.ramp.map((fraction, i) => ({
		year: `Year ${i + 1}`,
		revenue: Math.round(yearFive * fraction),
		// Every other point is labelled, so the labels never run into each other.
		label: i % 2 === 0 ? formatMoney(yearFive * fraction) : "",
	}));
	return { total, serviceable, yearFive, path };
}

/** Counts up the first time, then follows the sliders without restarting. */
function Money({ value, live }: { value: number; live: boolean }) {
	return live ? <span>{formatMoney(value)}</span> : <StatNumber value={value} format={money} />;
}

export function MarketSlideContent() {
	const [values, setValues] = React.useState(defaults);
	const [touched, setTouched] = React.useState(false);
	const { total, serviceable, yearFive, path } = model(values);
	const changed = marketAssumptions.some((a) => values[a.key] !== a.value);

	const set = (key: MarketKey, value: number) => {
		setTouched(true);
		setValues((current) => ({ ...current, [key]: value }));
	};

	return (
		<PitchSlide
			// The headline quotes the model, so it moves with the sliders too.
			headline={<>A {formatMoney(total)} market, counted from the bottom up.</>}
		>
			<HorizontalSplit ratio={0.42} className="items-stretch gap-8 @5xl/slide:gap-16">
				<HorizontalSplitLeft className="flex h-auto flex-col justify-between gap-6 @xl/slide:h-full">
					<div className="flex flex-col gap-4 @5xl/slide:gap-5 @[88rem]/slide:gap-7">
						{marketAssumptions.map((a) => (
							<label key={a.key} className="flex flex-col gap-1">
								<span className="flex items-baseline justify-between gap-4">
									<span className="font-medium">{a.label}</span>
									<output className="font-semibold text-primary tabular-nums">
										{a.format(values[a.key])}
									</output>
								</span>
								<Range
									min={a.min}
									max={a.max}
									step={a.step}
									value={values[a.key]}
									onChange={(event) => set(a.key, Number(event.target.value))}
									aria-describedby={`hint-${a.key}`}
								/>
								<span id={`hint-${a.key}`} className="text-[0.85em] text-muted-foreground @5xl/slide:hidden @[88rem]/slide:block">
									{a.hint}
								</span>
							</label>
						))}
					</div>
					<button
						type="button"
						disabled={!changed}
						onClick={() => setValues(defaults)}
						className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-foreground/30 px-3.5 py-2 font-medium outline-none transition-colors hover:bg-foreground/10 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent [&_svg]:size-[1em]"
					>
						<RotateCcwIcon aria-hidden />
						Back to our numbers
					</button>
				</HorizontalSplitLeft>

				<HorizontalSplitRight className="flex h-auto min-h-0 flex-col gap-6 @xl/slide:h-full @5xl/slide:gap-8">
					<div className="grid grid-cols-1 gap-6 @md/slide:grid-cols-3 @5xl/slide:gap-10">
						<Stat>
							<StatLabel>Total market, a year</StatLabel>
							<StatValue className={display}>
								<Money value={total} live={touched} />
							</StatValue>
						</Stat>
						<Stat>
							<StatLabel>We can serve today</StatLabel>
							<StatValue className={display}>
								<Money value={serviceable} live={touched} />
							</StatValue>
						</Stat>
						<Stat>
							<StatLabel className="text-foreground">Brindle in year five</StatLabel>
							<StatValue className={cn(display, "text-primary")}>
								<Money value={yearFive} live={touched} />
							</StatValue>
						</Stat>
					</div>
					<div className="h-64 min-h-0 @xl/slide:h-auto @xl/slide:flex-1">
						<SlideChart aria-label={`Revenue path to ${formatMoney(yearFive)} in year five`}>
							<SlideChartContent config={config}>
								<AreaChart accessibilityLayer data={path} margin={{ top: 24, left: 8, right: 24 }}>
									<defs>
										<linearGradient id="pitch-market-fill" x1="0" y1="0" x2="0" y2="1">
											<stop offset="0%" stopColor="var(--color-revenue)" stopOpacity={0.45} />
											<stop offset="100%" stopColor="var(--color-revenue)" stopOpacity={0.03} />
										</linearGradient>
									</defs>
									<CartesianGrid vertical={false} />
									<XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} interval={0} padding={{ left: 88, right: 24 }} />
									<YAxis hide domain={[0, "dataMax"]} />
									<Area
										dataKey="revenue"
										type="monotone"
										stroke="var(--color-revenue)"
										strokeWidth={4}
										fill="url(#pitch-market-fill)"
										isAnimationActive={false}
										dot={{ r: 5, fill: "var(--color-revenue)", strokeWidth: 0 }}
									>
										<LabelList
											dataKey="label"
											position="left"
											offset={16}
											className="fill-foreground font-semibold"
										/>
									</Area>
								</AreaChart>
							</SlideChartContent>
							<SlideChartDescription>{market.serviceableNote}</SlideChartDescription>
						</SlideChart>
					</div>
				</HorizontalSplitRight>
			</HorizontalSplit>
		</PitchSlide>
	);
}
