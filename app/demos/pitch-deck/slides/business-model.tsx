"use client";

import * as React from "react";

import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	Stat,
	StatDescription,
	StatGroup,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";
import { cn } from "@/lib/utils";

import { plans, roi, unitEconomics } from "../data";
import { PitchSlide } from "../parts/pitch-slide";
import { display } from "../theme";

const compactMoney = new Intl.NumberFormat("en-US", {
	style: "currency",
	currency: "USD",
	notation: "compact",
	maximumSignificantDigits: 3,
});

function returnFor(engineers: number) {
	const cost = engineers * plans[0].price * 12;
	const hours = Math.round((engineers * roi.minutesSavedPerDay * roi.workingDays) / 60 / 100) * 100;
	const worth = hours * roi.hourlyCost;
	return { cost, hours, worth, multiple: Math.round(worth / cost) };
}

export function BusinessModelSlideContent() {
	const [engineers, setEngineers] = React.useState(roi.defaultTeamSize);
	const { cost, hours, worth, multiple } = returnFor(engineers);

	return (
		<PitchSlide headline={<>Priced per engineer. Pays for itself {multiple} times over.</>}>
			<HorizontalSplit ratio={0.5} className="items-stretch gap-10 @5xl/slide:gap-16">
				<HorizontalSplitLeft className="flex h-auto flex-col justify-between gap-8 @xl/slide:h-full">
					<ul className="flex flex-col">
						{plans.map((plan) => (
							<li
								key={plan.name}
								className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 border-t border-foreground/25 py-4 @5xl/slide:py-5"
							>
								<div className={cn(display, "text-2xl @5xl/slide:text-4xl")}>{plan.name}</div>
								<div className="text-right">
									<span className={cn(display, "text-2xl @5xl/slide:text-4xl")}>${plan.price}</span>
									<span className="text-muted-foreground"> an engineer, a month</span>
								</div>
								<p className="col-span-2 max-w-[44ch] text-pretty text-muted-foreground">{plan.detail}</p>
							</li>
						))}
					</ul>
					<StatGroup className="grid-cols-3 gap-x-6 border-t border-foreground/25 pt-5 @5xl/slide:pt-6">
						{unitEconomics.map((item, i) => (
							<Stat key={item.label} size="sm">
								<StatLabel>{item.label}</StatLabel>
								<StatValue className={display}>
									{item.prefix}
									<StatNumber value={item.value} delay={i * 0.15} />
									{item.suffix}
								</StatValue>
							</Stat>
						))}
					</StatGroup>
				</HorizontalSplitLeft>

				<HorizontalSplitRight className="flex h-auto flex-col justify-between gap-8 rounded-xl border bg-card/60 p-6 @xl/slide:h-full @5xl/slide:p-8">
					<div className="flex flex-wrap items-center justify-between gap-4">
						<div id="team-size-label" className="font-medium">
							What a customer gets back, by team size
						</div>
						<div role="group" aria-labelledby="team-size-label" className="flex rounded-lg border p-1">
							{roi.teamSizes.map((size) => (
								<button
									key={size}
									type="button"
									aria-pressed={size === engineers}
									onClick={() => setEngineers(size)}
									className="cursor-pointer rounded-md px-4 py-1.5 font-semibold tabular-nums outline-none transition-colors hover:bg-foreground/10 focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-pressed:bg-primary aria-pressed:text-primary-foreground"
								>
									{size}
								</button>
							))}
						</div>
					</div>
					<div className="grid grid-cols-1 gap-6 @md/slide:grid-cols-2 @5xl/slide:gap-8">
						<Stat>
							<StatLabel>Brindle costs, a year</StatLabel>
							<StatValue className={display}>{compactMoney.format(cost)}</StatValue>
							<StatDescription>{engineers} engineers on Team</StatDescription>
						</Stat>
						<Stat>
							<StatLabel className="text-foreground">It gives back</StatLabel>
							<StatValue className={cn(display, "text-primary")}>{compactMoney.format(worth)}</StatValue>
							<StatDescription>
								{hours.toLocaleString("en-US")} engineer-hours at ${roi.hourlyCost}
							</StatDescription>
						</Stat>
					</div>
					<p className="text-[0.85em] text-pretty text-muted-foreground">
						Based on {roi.minutesSavedPerDay} of the 41 minutes a day an engineer loses to flaky
						tests, over {roi.workingDays} working days.
					</p>
				</HorizontalSplitRight>
			</HorizontalSplit>
		</PitchSlide>
	);
}
