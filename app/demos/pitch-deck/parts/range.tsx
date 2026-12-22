import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A native range input, styled with the theme tokens. Being a real `<input>` matters:
 * the deck leaves the arrow keys and touch drags of an input alone, so the presenter
 * can drag it or nudge it with the keyboard without changing slide.
 */
export function Range({
	className,
	style,
	min = 0,
	max = 100,
	value,
	...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "min" | "max"> & {
	min?: number;
	max?: number;
	value: number;
}) {
	const fill = ((value - min) / (max - min)) * 100;
	return (
		<input
			type="range"
			min={min}
			max={max}
			value={value}
			className={cn(
				"h-7 w-full min-w-0 cursor-pointer appearance-none rounded-full bg-transparent outline-none",
				// Track: filled up to the thumb.
				"[&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--primary)_var(--range-fill),color-mix(in_oklab,var(--foreground)_16%,transparent)_var(--range-fill))]",
				"[&::-moz-range-track]:h-2 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-foreground/15 [&::-moz-range-progress]:h-2 [&::-moz-range-progress]:rounded-full [&::-moz-range-progress]:bg-primary",
				// Thumb.
				"[&::-webkit-slider-thumb]:-mt-2.5 [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-background [&::-webkit-slider-thumb]:bg-primary",
				"[&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-background [&::-moz-range-thumb]:bg-primary",
				"focus-visible:ring-[3px] focus-visible:ring-ring/50",
				className
			)}
			style={{ "--range-fill": `${fill}%`, ...style } as React.CSSProperties}
			{...props}
		/>
	);
}
