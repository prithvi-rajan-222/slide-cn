import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Quote
 *
 * A testimonial or pull quote.
 *
 * - `Quote` is a `figure`, `QuoteContent` a `blockquote`, `QuoteAuthor` a `figcaption`.
 * - `QuoteContent` adds the quote marks itself, so write the text without them. The
 *   marks follow the language (`lang="de"` on the quote gives German marks).
 * - When left-aligned, the opening mark hangs in a small inset that the quote keeps
 *   for it, so the text lines up with the author and nothing can clip the mark.
 * - Add `QuoteMark` for one large decorative mark instead; the inline marks turn off.
 * - `QuoteAuthor` lays out and sizes a shadcn `Avatar` (anything with
 *   `data-slot="avatar"`) next to `QuoteName` and `QuoteRole`.
 * - Type scales with the slide (`@container/slide`). `size` sets the density: `sm`
 *   for a grid of cards, the default beside other content, `lg` for a full slide.
 *
 * Usage:
 * ```tsx
 * <Quote>
 * 	<QuoteContent>We rebuilt the whole sales deck in an afternoon.</QuoteContent>
 * 	<QuoteAuthor>
 * 		<QuoteName>Ada Park</QuoteName>
 * 		<QuoteRole>Head of Sales, Northwind</QuoteRole>
 * 	</QuoteAuthor>
 * </Quote>
 * ```
 */

// The body font size lives on the root so the hanging inset (in `em`) and the
// negative indent on QuoteContent are the same length.
const quoteVariants = cva(
	"group/quote flex w-full min-w-0 flex-col text-[length:var(--quote-size)] data-[align=start]:not-has-data-[slot=quote-mark]:ps-[0.42em]",
	{
		variants: {
			align: {
				start: "items-start text-left",
				center: "items-center text-center",
			},
			// Type sizes are variables, so a plain `text-*` class on the quote or on
			// QuoteAuthor replaces the size at every step.
			size: {
				sm: "gap-4 [--quote-size:1rem] @3xl/slide:[--quote-size:1.125rem] @5xl/slide:[--quote-size:1.25rem] [--quote-author-size:0.875rem] @3xl/slide:[--quote-author-size:1rem] @5xl/slide:[--quote-author-size:1.125rem] [--quote-avatar-size:2.5rem] @5xl/slide:[--quote-avatar-size:2.75rem]",
				default: "gap-5 @5xl/slide:gap-7 [--quote-size:1.25rem] @3xl/slide:[--quote-size:1.5rem] @5xl/slide:[--quote-size:1.875rem] [--quote-author-size:0.875rem] @3xl/slide:[--quote-author-size:1rem] @5xl/slide:[--quote-author-size:1.25rem] [--quote-avatar-size:2.5rem] @5xl/slide:[--quote-avatar-size:3rem]",
				lg: "gap-6 @3xl/slide:gap-8 @5xl/slide:gap-10 [--quote-size:1.5rem] @3xl/slide:[--quote-size:2.25rem] @5xl/slide:[--quote-size:3rem] @7xl/slide:[--quote-size:3.75rem] [--quote-author-size:1rem] @3xl/slide:[--quote-author-size:1.125rem] @5xl/slide:[--quote-author-size:1.25rem] @7xl/slide:[--quote-author-size:1.5rem] [--quote-avatar-size:3rem] @5xl/slide:[--quote-avatar-size:3.5rem] @7xl/slide:[--quote-avatar-size:4rem]",
			},
		},
		defaultVariants: {
			align: "start",
			size: "default",
		},
	}
);

function Quote({
	className,
	align = "start",
	size = "default",
	...props
}: React.ComponentProps<"figure"> & VariantProps<typeof quoteVariants>) {
	return (
		<figure
			data-slot="quote"
			data-align={align}
			data-size={size}
			className={cn(quoteVariants({ align, size }), className)}
			{...props}
		/>
	);
}

function QuoteMark({ className, ...props }: React.ComponentProps<"svg">) {
	return (
		<svg
			data-slot="quote-mark"
			aria-hidden="true"
			viewBox="0 0 32 24"
			fill="currentColor"
			className={cn("h-[0.9em] w-auto shrink-0 text-muted-foreground", className)}
			{...props}
		>
			<path d="M0 24V13.6C0 6.2 4.3 1.4 12 0l1.3 3.6C9.4 4.8 7.4 7.3 7.2 11H13v13H0Zm18 0V13.6C18 6.2 22.3 1.4 30 0l1.3 3.6c-3.9 1.2-5.9 3.7-6.1 7.4H31v13H18Z" />
		</svg>
	);
}

function QuoteContent({ className, ...props }: React.ComponentProps<"blockquote">) {
	return (
		<blockquote
			data-slot="quote-content"
			className={cn(
				"max-w-[34ch] leading-snug font-medium tracking-tight text-balance text-foreground",
				"group-data-[size=sm]/quote:max-w-[44ch] group-data-[size=sm]/quote:tracking-normal group-data-[size=lg]/quote:max-w-[30ch]",
				// Several paragraphs: space them, and only the first one hangs.
				"has-[>p]:flex has-[>p]:flex-col has-[>p]:gap-[0.6em] [&>p:not(:first-child)]:indent-0",
				// Real quote marks, in the page's language, unless a QuoteMark replaces them.
				// With paragraphs inside, the marks go on the first and the last one.
				"group-[:not(:has([data-slot=quote-mark]))]/quote:not-has-[>p]:before:content-[open-quote] group-[:not(:has([data-slot=quote-mark]))]/quote:not-has-[>p]:after:content-[close-quote]",
				"group-[:not(:has([data-slot=quote-mark]))]/quote:[&>p:first-child]:before:content-[open-quote] group-[:not(:has([data-slot=quote-mark]))]/quote:[&>p:last-child]:after:content-[close-quote]",
				// Hang the opening mark in the inset the root keeps for it.
				"group-[[data-align=start]:not(:has([data-slot=quote-mark]))]/quote:-indent-[0.42em]",
				className
			)}
			{...props}
		/>
	);
}

function QuoteAuthor({ className, ...props }: React.ComponentProps<"figcaption">) {
	return (
		<figcaption
			data-slot="quote-author"
			className={cn(
				"grid max-w-full items-center gap-x-3 text-[length:var(--quote-author-size,0.875rem)] @5xl/slide:gap-x-4",
				// An avatar sits beside the name and role, or above them when centred.
				"has-data-[slot=avatar]:grid-cols-[auto_1fr] *:data-[slot=avatar]:row-span-2 *:data-[slot=avatar]:size-(--quote-avatar-size,2.5rem)",
				"group-data-[align=center]/quote:justify-items-center group-data-[align=center]/quote:gap-y-1 group-data-[align=center]/quote:has-data-[slot=avatar]:grid-cols-1 group-data-[align=center]/quote:*:data-[slot=avatar]:row-span-1",
				className
			)}
			{...props}
		/>
	);
}

function QuoteName({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="quote-name"
			className={cn("leading-snug font-semibold text-foreground", className)}
			{...props}
		/>
	);
}

function QuoteRole({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="quote-role"
			className={cn("leading-snug text-muted-foreground", className)}
			{...props}
		/>
	);
}

export { Quote, QuoteMark, QuoteContent, QuoteAuthor, QuoteName, QuoteRole, quoteVariants };
