"use client";

import { Callout } from "@/components/ui/slide-cn/callout";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { Step } from "@/components/ui/slide-cn/step";
import {
	Terminal,
	TerminalCommand,
	TerminalContent,
	TerminalHeader,
	TerminalOutput,
	TerminalReplay,
	TerminalTitle,
} from "@/components/ui/slide-cn/terminal";

import { LATENCY, SYSTEM } from "../data";
import { type } from "../frame";

const bench = [
	`  requests  15,960    errors  0`,
	`  p50 ${LATENCY.p50} ms   p95 71 ms   p99 912 ms   max 1,471 ms`,
].join("\n");

const activity = [
	` state  | count | query`,
	`--------+-------+----------------------------------`,
	` active |    ${SYSTEM.poolSize} | SELECT ... FROM pricing_rules ...`,
].join("\n");

const plan = [
	` HashAggregate  (actual time=441.2..447.9 rows=1840)`,
	`   ->  Hash Join  (actual time=38.1..402.6 rows=310422)`,
	`         ->  Index Scan using rules_region_idx`,
	` Execution Time: 451.3 ms`,
].join("\n");

export function InvestigationSlide() {
	return (
		<HorizontalSplit ratio={0.36} className={`gap-8 ${type.padding}`}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-6 @[88rem]/slide:gap-8">
				<h1 className={type.heading}>Reproduce it, then ask the database</h1>
				<p className={type.lede}>
					A load test at one pod&apos;s share of peak traffic, and a look at what Postgres is doing during a spike.
				</p>
				<Step>
					<Callout title="What we concluded" className="text-lg @[88rem]/slide:text-xl">
						Twenty connections, one query, 450 ms each. It already uses its index; it is simply a lot of rules. So make it run less often.
					</Callout>
				</Step>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex items-center @xl/slide:min-h-0">
				{/* On a phone the table rows are wider than the window. `data-no-swipe` lets a
				    finger scroll them sideways; swipe outside the terminal to change slide. */}
				<Terminal speed={18} data-no-swipe="" className="text-sm @3xl/slide:text-base @6xl/slide:text-lg @[88rem]/slide:text-xl">
					<TerminalHeader>
						<TerminalTitle>quote-api, staging</TerminalTitle>
						<TerminalReplay />
					</TerminalHeader>
					<TerminalContent>
						<TerminalCommand>{`bench quote --rps ${SYSTEM.podRps} --duration 2m`}</TerminalCommand>
						<TerminalOutput delay={900} className="whitespace-pre">
							{bench}
						</TerminalOutput>
						<TerminalCommand delay={900}>psql -f during_spike.sql</TerminalCommand>
						<TerminalOutput className="whitespace-pre">{activity}</TerminalOutput>
						<TerminalCommand delay={900}>psql -f explain_rules.sql</TerminalCommand>
						<TerminalOutput delay={500} className="whitespace-pre">
							{plan}
						</TerminalOutput>
						<TerminalCommand />
					</TerminalContent>
				</Terminal>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
