"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Callout, CalloutDescription, CalloutTitle } from "@/components/ui/slide-cn/callout";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import {
	Stat,
	StatDelta,
	StatDescription,
	StatGroup,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";
import { Step } from "@/components/ui/slide-cn/step";

// Placeholder data: replace before presenting
const kpis = {
	weeklyDevelopers: { value: 48200, change: "112%" },
	coldBuildSeconds: { value: 38, change: "41%" },
	cacheHitRate: { value: 0.93, change: "9 points" },
};

export function KpisSlide() {
	return (
		<HeaderWithContent className="p-12">
			<HeaderWithContentHeader>Usage doubled while builds got faster</HeaderWithContentHeader>
			<HeaderWithContentContent className="flex flex-col justify-center gap-10">
				<StatGroup>
					<Card>
						<CardContent>
							<Stat size="sm">
								<StatLabel>Weekly active developers</StatLabel>
								<StatValue>
									<StatNumber value={kpis.weeklyDevelopers.value} format={{ notation: "compact", maximumFractionDigits: 1 }} />
								</StatValue>
								<StatDescription>
									<StatDelta trend="up">{kpis.weeklyDevelopers.change}</StatDelta> year on year
								</StatDescription>
							</Stat>
						</CardContent>
					</Card>
					<Card>
						<CardContent>
							<Stat size="sm">
								<StatLabel>Median cold build</StatLabel>
								<StatValue>
									<StatNumber value={kpis.coldBuildSeconds.value} duration={0.8} delay={0.2} /> s
								</StatValue>
								<StatDescription>
									<StatDelta trend="down" tone="positive">
										{kpis.coldBuildSeconds.change}
									</StatDelta>{" "}
									since June
								</StatDescription>
							</Stat>
						</CardContent>
					</Card>
					<Card>
						<CardContent>
							<Stat size="sm">
								<StatLabel>Cache hit rate</StatLabel>
								<StatValue>
									<StatNumber value={kpis.cacheHitRate.value} delay={0.4} format={{ style: "percent" }} />
								</StatValue>
								<StatDescription>
									<StatDelta trend="neutral">{kpis.cacheHitRate.change}</StatDelta> above target
								</StatDescription>
							</Stat>
						</CardContent>
					</Card>
				</StatGroup>
				<Step>
					<Callout variant="success" className="max-w-3xl">
						<CalloutTitle>Speed is driving adoption</CalloutTitle>
						<CalloutDescription>Teams on the remote cache invite twice as many colleagues.</CalloutDescription>
					</Callout>
				</Step>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
