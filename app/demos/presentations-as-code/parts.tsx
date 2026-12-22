import * as React from "react";
import { MousePointerClick } from "lucide-react";

import { cn } from "@/lib/utils";
import { Aurora } from "@/components/ui/slide-cn/backgrounds/aurora";
import { LinearGradient } from "@/components/ui/slide-cn/backgrounds/gradients/linear";
import { Noise } from "@/components/ui/slide-cn/backgrounds/noise";
import { GridPattern } from "@/components/ui/slide-cn/backgrounds/patterns/grid";

/**
 * The deck's type scale and repeated pieces. One heading size, one body size, one
 * hint size, used on every slide.
 */

/** Padding for a slide's content. Fills the slide on a screen, grows and scrolls on a phone. */
export const frame =
	"min-h-full gap-6 p-6 @3xl/slide:h-full @3xl/slide:gap-8 @3xl/slide:p-10 @5xl/slide:gap-10 @5xl/slide:px-16 @5xl/slide:pt-12 @5xl/slide:pb-4";

export const headingClass =
	"text-3xl leading-[1.08] font-semibold tracking-tight text-balance text-foreground @3xl/slide:text-4xl @5xl/slide:text-5xl @[88rem]/slide:text-6xl";

export const ledeClass =
	"max-w-[34em] text-lg leading-snug text-pretty text-muted-foreground @5xl/slide:text-2xl @[88rem]/slide:text-[1.75rem]";

export function Heading({ className, ...props }: React.ComponentProps<"h2">) {
	return <h2 className={cn(headingClass, className)} {...props} />;
}

export function Lede({ className, ...props }: React.ComponentProps<"p">) {
	return <p className={cn(ledeClass, className)} {...props} />;
}

/** The one-line invitation on an interactive slide. */
export function Hint({ className, children, ...props }: React.ComponentProps<"p">) {
	return (
		<p
			className={cn(
				"flex items-start gap-2 text-base leading-snug font-medium text-primary @5xl/slide:text-lg @[88rem]/slide:text-xl",
				className
			)}
			{...props}
		>
			<MousePointerClick aria-hidden className="mt-[0.15em] size-[1.1em] shrink-0" />
			<span>{children}</span>
		</p>
	);
}

/**
 * A toggle button. Plain buttons on purpose: a radio group or a slider would keep the
 * arrow keys, and the next key should still change slide after a click.
 */
export function Choice({
	pressed,
	className,
	...props
}: React.ComponentProps<"button"> & { pressed?: boolean }) {
	return (
		<button
			type="button"
			aria-pressed={pressed}
			className={cn(
				"inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border bg-card px-4 py-1.5 text-base font-medium text-card-foreground outline-none transition-colors @5xl/slide:text-lg @[88rem]/slide:text-xl",
				"hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40",
				"aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground",
				className
			)}
			{...props}
		/>
	);
}

/** Opening and closing slides. */
export function CoverBackground() {
	return (
		<Aurora>
			<GridPattern size={56} />
			<Noise />
		</Aurora>
	);
}

/** Every slide in between: quiet, so the content carries the slide. */
export function ContentBackground() {
	return (
		<LinearGradient>
			<Noise />
		</LinearGradient>
	);
}
