import * as React from "react";

import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import { cn } from "@/lib/utils";

/**
 * The deck's type scale, in one place. Sizes step with the slide's width, and the last
 * step only applies on a slide at least 88rem wide, so a 1280px projector gets the
 * smaller size and a 1440px one the larger.
 */
export const type = {
	heading:
		"text-3xl leading-[1.08] font-semibold tracking-tight text-balance @3xl/slide:text-4xl @6xl/slide:text-[2.75rem] @[88rem]/slide:text-[3.25rem]",
	lede: "text-lg leading-snug text-muted-foreground text-pretty @6xl/slide:text-xl @[88rem]/slide:text-2xl",
	body: "text-lg leading-snug @[88rem]/slide:text-xl",
	padding: "p-5 @3xl/slide:px-10 @3xl/slide:py-8 @[88rem]/slide:px-16 @[88rem]/slide:py-12",
};

/** A heading, an optional sentence under it, and a body that takes the rest of the slide. */
export function Frame({
	heading,
	lede,
	children,
	className,
	contentClassName,
}: {
	heading: React.ReactNode;
	lede?: React.ReactNode;
	children: React.ReactNode;
	className?: string;
	contentClassName?: string;
}) {
	return (
		<HeaderWithContent className={cn("gap-5 @3xl/slide:gap-7", type.padding, className)}>
			<div className="flex max-w-[60rem] flex-col gap-3">
				<HeaderWithContentHeader className={type.heading}>{heading}</HeaderWithContentHeader>
				{lede ? <p className={type.lede}>{lede}</p> : null}
			</div>
			<HeaderWithContentContent
				className={cn("flex min-w-0 flex-col text-foreground @3xl/slide:min-h-0", type.body, contentClassName)}
			>
				{children}
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}

/** CodeBlock sets its title at 0.85em, which lands under 18px. This brings it back to the code's size. */
export function CodeTitle({ children }: { children: React.ReactNode }) {
	return <span className="text-[1.176em]">{children}</span>;
}

/** Faint graph paper, fading out towards the bottom right. Passed to `<Slide background>`. */
export function GraphPaper() {
	return (
		<div
			aria-hidden
			className="size-full bg-background"
			style={{
				backgroundImage:
					"linear-gradient(to right, color-mix(in oklab, var(--foreground) 5%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 5%, transparent) 1px, transparent 1px), radial-gradient(120% 90% at 0% 0%, var(--background-2), var(--background) 60%)",
				backgroundSize: "56px 56px, 56px 56px, 100% 100%",
			}}
		/>
	);
}
