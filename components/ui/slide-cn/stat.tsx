"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "lucide-react";
import { animate, useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { useOptionalDeck } from "@/components/ui/slide-cn/deck";

/**
 * Stat
 *
 * One number and what it means: traction, benchmarks, results.
 *
 * - `Stat` is a `dl`, `StatLabel` a `dt`, `StatValue` and `StatDescription` are `dd`s.
 *   Write the label first so the markup is a valid description list. The value is
 *   still shown on top; put `className="order-first"` on `StatLabel` to flip that.
 * - Type scales with the slide (`@container/slide`). `size` sets the density: `sm` for
 *   a grid of cards, the default for a row of three or four, `lg` for a headline
 *   number beside other content, `xl` for a slide that is only the number.
 * - `StatNumber` counts up to its value when it appears. The final value is what the
 *   server renders, so it is correct without JavaScript and for screen readers.
 * - `StatGroup` lays stats out in columns that wrap on their own.
 *
 * Usage:
 * ```tsx
 * <Stat size="xl" align="center">
 * 	<StatLabel>Monthly active users</StatLabel>
 * 	<StatValue><StatNumber value={48200} /></StatValue>
 * 	<StatDescription><StatDelta trend="up">12%</StatDelta> since last quarter</StatDescription>
 * </Stat>
 * ```
 */

const statVariants = cva("group/stat flex w-full min-w-0 flex-col", {
	variants: {
		// Type sizes are variables, read by the parts below, so a plain `text-*` class
		// on a part replaces the size at every step.
		size: {
			sm: "gap-1 [--stat-value-size:1.875rem] @3xl/slide:[--stat-value-size:2.25rem] @5xl/slide:[--stat-value-size:3rem] [--stat-label-size:1rem] @5xl/slide:[--stat-label-size:1.125rem] [--stat-description-size:0.875rem] @3xl/slide:[--stat-description-size:1rem] @5xl/slide:[--stat-description-size:1.125rem]",
			default: "gap-1.5 @5xl/slide:gap-2 [--stat-value-size:2.25rem] @3xl/slide:[--stat-value-size:3rem] @5xl/slide:[--stat-value-size:3.75rem] [--stat-label-size:1rem] @3xl/slide:[--stat-label-size:1.125rem] @5xl/slide:[--stat-label-size:1.25rem] [--stat-description-size:0.875rem] @3xl/slide:[--stat-description-size:1rem] @5xl/slide:[--stat-description-size:1.25rem]",
			lg: "gap-2 @5xl/slide:gap-3 [--stat-value-size:3rem] @3xl/slide:[--stat-value-size:4.5rem] @5xl/slide:[--stat-value-size:6rem] [--stat-label-size:1.125rem] @3xl/slide:[--stat-label-size:1.25rem] @5xl/slide:[--stat-label-size:1.5rem] [--stat-description-size:1rem] @3xl/slide:[--stat-description-size:1.125rem] @5xl/slide:[--stat-description-size:1.25rem]",
			xl: "gap-2 @3xl/slide:gap-3 @5xl/slide:gap-4 [--stat-value-size:3.75rem] @3xl/slide:[--stat-value-size:6rem] @5xl/slide:[--stat-value-size:8rem] [--stat-label-size:1.125rem] @3xl/slide:[--stat-label-size:1.5rem] @5xl/slide:[--stat-label-size:1.875rem] [--stat-description-size:1rem] @3xl/slide:[--stat-description-size:1.25rem] @5xl/slide:[--stat-description-size:1.5rem]",
		},
		align: {
			start: "items-start text-left",
			center: "items-center text-center",
		},
	},
	defaultVariants: {
		size: "default",
		align: "start",
	},
});

function Stat({
	className,
	size = "default",
	align = "start",
	...props
}: React.ComponentProps<"dl"> & VariantProps<typeof statVariants>) {
	return (
		<dl
			data-slot="stat"
			data-size={size}
			data-align={align}
			className={cn(statVariants({ size, align }), className)}
			{...props}
		/>
	);
}

function StatLabel({ className, ...props }: React.ComponentProps<"dt">) {
	return (
		<dt
			data-slot="stat-label"
			className={cn(
				"order-2 text-[length:var(--stat-label-size,1rem)] leading-snug font-medium text-balance text-muted-foreground",
				className
			)}
			{...props}
		/>
	);
}

function StatValue({ className, ...props }: React.ComponentProps<"dd">) {
	return (
		<dd
			data-slot="stat-value"
			className={cn(
				"order-1 max-w-full text-[length:var(--stat-value-size,2.25rem)] leading-none font-semibold tracking-tight wrap-break-word text-foreground tabular-nums",
				className
			)}
			{...props}
		/>
	);
}

function StatDescription({ className, ...props }: React.ComponentProps<"dd">) {
	return (
		<dd
			data-slot="stat-description"
			className={cn(
				"order-3 text-[length:var(--stat-description-size,0.875rem)] leading-normal text-pretty text-muted-foreground",
				className
			)}
			{...props}
		/>
	);
}

const statDeltaVariants = cva(
	"font-medium whitespace-nowrap tabular-nums [&_svg]:me-[0.15em] [&_svg]:inline-block [&_svg]:size-[1.1em] [&_svg]:align-[-0.18em]",
	{
		variants: {
			// The tokens have no "good" colour, and `destructive` is tuned for fills, not
			// for text on a coloured theme. Each tone is one hue mixed into `--foreground`,
			// so it comes out dark on a light deck and light on a dark one
			// whatever the page around the deck is doing. The hue is more saturated than a
			// screen can show: only about a third of it reaches the text.
			tone: {
				positive: "text-[color-mix(in_oklab,oklch(0.78_0.3_150)_35%,var(--foreground))]",
				negative: "text-[color-mix(in_oklab,oklch(0.82_0.3_25)_30%,var(--foreground))]",
				neutral: "text-muted-foreground",
			},
		},
		defaultVariants: {
			tone: "neutral",
		},
	}
);

const trendTone = { up: "positive", down: "negative", neutral: "neutral" } as const;
const trendLabel = { up: "Up", down: "Down" } as const;
const trendIcon = { up: ArrowUpRightIcon, down: ArrowDownRightIcon, neutral: MinusIcon } as const;

function StatDelta({
	className,
	trend = "neutral",
	tone,
	children,
	...props
}: React.ComponentProps<"span"> & {
	trend?: "up" | "down" | "neutral";
	tone?: "positive" | "negative" | "neutral";
}) {
	const resolvedTone = tone ?? trendTone[trend];
	const Icon = trendIcon[trend];
	return (
		<span
			data-slot="stat-delta"
			data-trend={trend}
			data-tone={resolvedTone}
			className={cn(statDeltaVariants({ tone: resolvedTone }), className)}
			{...props}
		>
			<Icon aria-hidden="true" />
			{trend !== "neutral" && <span className="sr-only">{trendLabel[trend]} </span>}
			{children}
		</span>
	);
}

function StatNumber({
	value,
	duration = 1.2,
	delay = 0,
	locale = "en-US",
	format,
	className,
	...props
}: Omit<React.ComponentProps<"span">, "children"> & {
	value: number;
	duration?: number;
	delay?: number;
	locale?: string;
	format?: Intl.NumberFormatOptions;
}) {
	const finalRef = React.useRef<HTMLSpanElement>(null);
	const tickerRef = React.useRef<HTMLSpanElement>(null);
	const inView = useInView(finalRef, { once: true });
	const reduceMotion = useReducedMotion();
	// A slide drawn as a still (a printed page, the presenter's next-slide preview)
	// shows the final value: nothing there waits to be scrolled into view.
	const still = useOptionalDeck()?.static === true;
	// What the ticker last showed, so a changed value counts on from there and a live
	// number does not restart at zero on every update.
	const shownRef = React.useRef(0);

	// `format` is usually an inline object, so key the formatters on its contents.
	const formatKey = JSON.stringify(format ?? null);
	const { text, formatFrame } = React.useMemo(() => {
		const options = JSON.parse(formatKey) as Intl.NumberFormatOptions | null;
		const formatter = new Intl.NumberFormat(locale, options ?? undefined);
		if (options?.notation === "compact") {
			return {
				text: formatter.format(value),
				formatFrame: (n: number) =>
					formatter.format(Math.abs(value) >= 100 ? Math.round(n) || 0 : n),
			};
		}
		// Keep the final value's decimals on every frame so the number does not jitter.
		const digits =
			formatter.formatToParts(value).find((part) => part.type === "fraction")?.value.length ?? 0;
		const frame = new Intl.NumberFormat(locale, {
			...options,
			minimumFractionDigits: digits,
			maximumFractionDigits: digits,
		});
		const scale = 10 ** digits;
		return {
			text: formatter.format(value),
			// Round first, and turn -0 into 0, so a count towards a negative value
			// never shows "-0".
			formatFrame: (n: number) => frame.format(Math.round(n * scale) / scale || 0),
		};
	}, [value, locale, formatKey]);

	React.useLayoutEffect(() => {
		const final = finalRef.current;
		const ticker = tickerRef.current;
		if (!final || !ticker || reduceMotion || still || value === 0) return;

		// The final value stays in the DOM (it holds the width and is what assistive
		// tech reads); the ticker is drawn on top of it while the count runs.
		const reset = () => {
			final.style.opacity = "";
			ticker.textContent = "";
		};
		final.style.opacity = "0";
		const start = shownRef.current;
		ticker.textContent = formatFrame(start);
		if (!inView) return reset;

		const controls = animate(start, value, {
			duration: start === 0 ? duration : Math.min(duration, 0.4),
			delay: start === 0 ? delay : 0,
			ease: [0.16, 1, 0.3, 1],
			onUpdate: (latest) => {
				shownRef.current = latest;
				ticker.textContent = formatFrame(latest);
			},
			onComplete: reset,
		});
		return () => {
			controls.stop();
			reset();
		};
	}, [inView, reduceMotion, still, value, duration, delay, formatFrame]);

	return (
		<span
			data-slot="stat-number"
			className={cn("inline-grid tabular-nums", className)}
			{...props}
		>
			<span ref={finalRef} className="col-start-1 row-start-1">
				{text}
			</span>
			<span
				ref={tickerRef}
				aria-hidden="true"
				className="col-start-1 row-start-1 whitespace-nowrap select-none"
			/>
		</span>
	);
}

function StatGroup({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="stat-group"
			className={cn(
				// Columns come from the group's own width, so it reflows correctly in a
				// card or half a split. Force a count with `className="grid-cols-2"`.
				"grid w-full min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-x-8 gap-y-8 @3xl/slide:gap-x-12 @3xl/slide:gap-y-10",
				className
			)}
			{...props}
		/>
	);
}

export {
	Stat,
	StatLabel,
	StatValue,
	StatDescription,
	StatDelta,
	StatNumber,
	StatGroup,
	statVariants,
};
