"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowDownRightIcon, ArrowUpRightIcon, MinusIcon } from "lucide-react";
import { animate, useInView, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Stat
 *
 * One number and what it means: traction, benchmarks, results.
 *
 * - `Stat` is a `dl`, `StatLabel` a `dt`, `StatValue` and `StatDescription` are `dd`s.
 *   Write the label first so the markup is a valid description list. The value is
 *   still shown on top; put `className="order-first"` on `StatLabel` to flip that.
 * - `Stat` is its own container (`@container/stat`), so the type scales with the room
 *   the stat is given (a card, half a split, a grid cell), not with the whole slide.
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

const statVariants = cva("group/stat @container/stat flex w-full min-w-0 flex-col", {
	variants: {
		size: {
			sm: "gap-1",
			default: "gap-1.5",
			lg: "gap-2 @lg/stat:gap-3",
			xl: "gap-3 @lg/stat:gap-4",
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
				"order-2 text-base font-medium text-balance text-muted-foreground @2xs/stat:text-lg",
				"group-data-[size=sm]/stat:text-sm group-data-[size=sm]/stat:@2xs/stat:text-base",
				"group-data-[size=lg]/stat:@lg/stat:text-xl group-data-[size=lg]/stat:@2xl/stat:text-2xl",
				"group-data-[size=xl]/stat:@lg/stat:text-2xl group-data-[size=xl]/stat:@3xl/stat:text-3xl",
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
				"order-1 max-w-full text-4xl wrap-anywhere leading-none font-semibold tracking-tight text-foreground tabular-nums @2xs/stat:text-5xl @lg/stat:text-6xl",
				"group-data-[size=sm]/stat:text-2xl group-data-[size=sm]/stat:@2xs/stat:text-3xl group-data-[size=sm]/stat:@lg/stat:text-4xl",
				"group-data-[size=lg]/stat:text-5xl group-data-[size=lg]/stat:@2xs/stat:text-6xl group-data-[size=lg]/stat:@lg/stat:text-7xl group-data-[size=lg]/stat:@2xl/stat:text-8xl",
				"group-data-[size=xl]/stat:text-6xl group-data-[size=xl]/stat:@xs/stat:text-7xl group-data-[size=xl]/stat:@lg/stat:text-8xl group-data-[size=xl]/stat:@3xl/stat:text-9xl",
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
				"order-3 text-sm text-pretty text-muted-foreground @2xs/stat:text-base",
				"group-data-[size=sm]/stat:text-xs group-data-[size=sm]/stat:@2xs/stat:text-sm",
				"group-data-[size=lg]/stat:@lg/stat:text-lg",
				"group-data-[size=xl]/stat:@lg/stat:text-lg group-data-[size=xl]/stat:@3xl/stat:text-xl",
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
			// The tokens have no "good" colour, so success is the one raw colour here.
			tone: {
				positive: "text-green-700 dark:text-green-400",
				negative: "text-destructive",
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
	from = 0,
	duration = 1.2,
	delay = 0,
	locale = "en-US",
	format,
	className,
	...props
}: Omit<React.ComponentProps<"span">, "children"> & {
	value: number;
	from?: number;
	duration?: number;
	delay?: number;
	locale?: string;
	format?: Intl.NumberFormatOptions;
}) {
	const finalRef = React.useRef<HTMLSpanElement>(null);
	const tickerRef = React.useRef<HTMLSpanElement>(null);
	const inView = useInView(finalRef, { once: true });
	const reduceMotion = useReducedMotion();

	// `format` is usually an inline object, so key the formatters on its contents.
	const formatKey = JSON.stringify(format ?? null);
	const { text, formatFrame } = React.useMemo(() => {
		const options = JSON.parse(formatKey) as Intl.NumberFormatOptions | null;
		const formatter = new Intl.NumberFormat(locale, options ?? undefined);
		// Keep the final value's decimals on every frame so the number does not jitter.
		const digits =
			formatter.formatToParts(value).find((part) => part.type === "fraction")?.value.length ?? 0;
		const frame =
			options?.notation === "compact"
				? formatter
				: new Intl.NumberFormat(locale, {
						...options,
						minimumFractionDigits: digits,
						maximumFractionDigits: digits,
					});
		return { text: formatter.format(value), formatFrame: (n: number) => frame.format(n) };
	}, [value, locale, formatKey]);

	React.useLayoutEffect(() => {
		const final = finalRef.current;
		const ticker = tickerRef.current;
		if (!final || !ticker || reduceMotion || from === value) return;

		// The final value stays in the DOM (it holds the width and is what assistive
		// tech reads); the ticker is drawn on top of it while the count runs.
		const reset = () => {
			final.style.opacity = "";
			ticker.textContent = "";
		};
		final.style.opacity = "0";
		ticker.textContent = formatFrame(from);
		if (!inView) return reset;

		const controls = animate(from, value, {
			duration,
			delay,
			ease: [0.16, 1, 0.3, 1],
			onUpdate: (latest) => {
				ticker.textContent = formatFrame(latest);
			},
			onComplete: reset,
		});
		return () => {
			controls.stop();
			reset();
		};
	}, [inView, reduceMotion, from, value, duration, delay, formatFrame]);

	return (
		<span
			data-slot="stat-number"
			className={cn("inline-grid tabular-nums", className)}
			{...props}
		>
			<span ref={finalRef} className="col-start-1 row-start-1">
				{text}
			</span>
			<span ref={tickerRef} aria-hidden="true" className="col-start-1 row-start-1" />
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
