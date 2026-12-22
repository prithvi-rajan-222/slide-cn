"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";

import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import {
	Stat,
	StatDelta,
	StatDescription,
	StatLabel,
	StatNumber,
	StatValue,
} from "@/components/ui/slide-cn/stat";

import { Choice, Hint, frame, headingClass, ledeClass } from "../parts";

type Size = "default" | "lg" | "xl";
type Trend = "up" | "down";

const SIZES: Size[] = ["default", "lg", "xl"];
const STEP = 160;

// The line each control edits in the source below.
const LINE = { size: 3, value: 6, trend: 9 } as const;

function source(size: Size, value: number, trend: Trend) {
	return `export function Traction() {
  return (
    <Stat size="${size}">
      <StatLabel>Decks shipped</StatLabel>
      <StatValue>
        <StatNumber value={${value}} />
      </StatValue>
      <StatDescription>
        <StatDelta trend="${trend}">12%</StatDelta>
      </StatDescription>
    </Stat>
  )
}`;
}

export function ComponentSlideContent() {
	const [size, setSize] = React.useState<Size>("lg");
	const [value, setValue] = React.useState(1280);
	const [trend, setTrend] = React.useState<Trend>("up");
	const [line, setLine] = React.useState<number>(LINE.value);

	return (
		<HeaderWithContent className={frame}>
			<div className="flex flex-col gap-3">
				<HeaderWithContentHeader className={headingClass}>
					A slide is a component.
				</HeaderWithContentHeader>
				<p className={ledeClass}>The code on the left is the slide on the right.</p>
			</div>
			<HeaderWithContentContent className="grid min-h-0 grid-cols-1 items-center gap-6 @4xl/slide:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] @5xl/slide:gap-12">
				<CodeBlock
					title={<span className="text-[1.18em]">slides/traction.tsx</span>}
					language="tsx"
					code={source(size, value, trend)}
					highlightLines={[line]}
					className="@[88rem]/slide:[--code-block-size:1.25rem]"
				/>
				<div className="flex min-w-0 flex-col gap-6 @5xl/slide:gap-8">
					{/* The result: the same JSX as the source, with the same three values */}
					<div className="flex min-h-44 items-center rounded-xl border bg-card p-6 @5xl/slide:min-h-56 @5xl/slide:px-8">
						<Stat size={size}>
							<StatLabel>Decks shipped</StatLabel>
							<StatValue>
								<StatNumber value={value} duration={0.5} />
							</StatValue>
							<StatDescription>
								<StatDelta trend={trend}>12%</StatDelta>
							</StatDescription>
						</Stat>
					</div>

					<div data-no-swipe className="flex flex-col gap-3 text-foreground">
						<div className="flex flex-wrap items-center gap-2">
							<span className="w-16 text-base font-medium text-muted-foreground @5xl/slide:text-lg">size</span>
							{SIZES.map((option) => (
								<Choice
									key={option}
									pressed={size === option}
									onClick={() => {
										setSize(option);
										setLine(LINE.size);
									}}
								>
									{option}
								</Choice>
							))}
						</div>
						<div className="flex flex-wrap items-center gap-2">
							<span className="w-16 text-base font-medium text-muted-foreground @5xl/slide:text-lg">value</span>
							<Choice
								aria-label={`Lower the value by ${STEP}`}
								disabled={value <= STEP}
								onClick={() => {
									setValue((current) => Math.max(STEP, current - STEP));
									setLine(LINE.value);
								}}
							>
								<Minus aria-hidden className="size-[1.1em]" />
							</Choice>
							<Choice
								aria-label={`Raise the value by ${STEP}`}
								onClick={() => {
									setValue((current) => Math.min(9920, current + STEP));
									setLine(LINE.value);
								}}
							>
								<Plus aria-hidden className="size-[1.1em]" />
							</Choice>
							<span className="w-16 text-base font-medium text-muted-foreground @4xl/slide:ml-4 @5xl/slide:text-lg">trend</span>
							{(["up", "down"] as const).map((option) => (
								<Choice
									key={option}
									pressed={trend === option}
									onClick={() => {
										setTrend(option);
										setLine(LINE.trend);
									}}
								>
									{option}
								</Choice>
							))}
						</div>
						<Hint>Press a button. Watch the highlighted line.</Hint>
					</div>
				</div>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
