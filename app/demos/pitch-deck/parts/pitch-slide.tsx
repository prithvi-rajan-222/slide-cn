import * as React from "react";

import { cn } from "@/lib/utils";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";

import { display } from "../theme";

/** Slide padding shared by every layout in the deck, so edges line up from slide to slide. */
export const slidePadding =
	"px-6 py-6 @3xl/slide:px-10 @3xl/slide:py-8 @5xl/slide:px-16 @5xl/slide:py-10 @[88rem]/slide:py-14";

/** Headline size: 30px on a phone, 48px on a full slide, 56px on a large one. */
export const headlineSize =
	"text-[length:var(--pitch-headline)] [--pitch-headline:1.875rem] @3xl/slide:[--pitch-headline:2.5rem] @5xl/slide:[--pitch-headline:3rem] @[88rem]/slide:[--pitch-headline:3.5rem]";

/** Body size: 16px on a phone, 20px on a full slide, 22px on a large one. */
export const bodySize =
	"text-[length:var(--pitch-body)] [--pitch-body:1rem] @3xl/slide:[--pitch-body:1.125rem] @5xl/slide:[--pitch-body:1.25rem] @[88rem]/slide:[--pitch-body:1.375rem]";

/** A headline set in the deck's display face. */
export function Headline({ className, ...props }: React.ComponentProps<"h1">) {
	return (
		<h1
			className={cn(display, headlineSize, "leading-[1.08] text-balance text-foreground", className)}
			{...props}
		/>
	);
}

/**
 * The deck's everyday slide: `HeaderWithContent` with the deck's padding and headline
 * face. The headline states the slide's claim; the body proves it.
 */
export function PitchSlide({
	headline,
	children,
	className,
	contentClassName,
}: {
	headline: React.ReactNode;
	children: React.ReactNode;
	className?: string;
	contentClassName?: string;
}) {
	return (
		<HeaderWithContent className={cn("gap-6 p-0 @5xl/slide:gap-8 @[88rem]/slide:gap-10", slidePadding, className)}>
			<HeaderWithContentHeader
				className={cn(display, headlineSize, "max-w-[28ch] leading-[1.08] text-balance")}
			>
				{headline}
			</HeaderWithContentHeader>
			<HeaderWithContentContent className={cn(bodySize, "min-h-0 text-foreground", contentClassName)}>
				{children}
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
