"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
	BrowserFrame,
	BrowserFrameBar,
	BrowserFrameContent,
	BrowserFrameUrl,
} from "@/components/ui/slide-cn/browser-frame";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import { Stat, StatLabel, StatValue } from "@/components/ui/slide-cn/stat";

// Placeholder data: replace before presenting
const secondsSavedPerBuild = 27;
const workDaysPerWeek = 5;

// Placeholder data: replace before presenting
const presets = [
	{ label: "Small team", builds: 200 },
	{ label: "Scale-up", builds: 800 },
	{ label: "Enterprise", builds: 2000 },
];

function SavingsCalculator() {
	const [builds, setBuilds] = React.useState(800);
	const hours = Math.round((builds * secondsSavedPerBuild * workDaysPerWeek) / 3600);

	return (
		<div className="mx-auto grid w-full max-w-4xl gap-8">
			<div className="grid gap-4">
				<label htmlFor="builds-per-day" className="text-2xl font-medium text-foreground">
					Builds per day: {builds.toLocaleString("en-US")}
				</label>
				<input
					id="builds-per-day"
					type="range"
					min={100}
					max={2000}
					step={100}
					value={builds}
					onChange={(event) => setBuilds(Number(event.target.value))}
					className="w-full accent-primary"
				/>
				<div className="flex flex-wrap gap-4">
					{presets.map((preset) => (
						<Button
							key={preset.label}
							type="button"
							size="lg"
							variant={preset.builds === builds ? "default" : "outline"}
							className="text-xl"
							onClick={() => setBuilds(preset.builds)}
						>
							{preset.label}
						</Button>
					))}
				</div>
			</div>
			<Stat size="lg">
				<StatLabel>Engineer hours saved each week</StatLabel>
				<StatValue>{hours}</StatValue>
			</Stat>
		</div>
	);
}

export function BrowserLiveSlide() {
	return (
		<HeaderWithContent className="p-12">
			<HeaderWithContentHeader>Try it: what the cache saves your team</HeaderWithContentHeader>
			<HeaderWithContentContent className="min-h-0">
				<BrowserFrame className="h-full">
					<BrowserFrameBar>
						<BrowserFrameUrl>northwind.example/savings</BrowserFrameUrl>
					</BrowserFrameBar>
					<BrowserFrameContent className="flex flex-col justify-center p-8">
						<SavingsCalculator />
					</BrowserFrameContent>
				</BrowserFrame>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
