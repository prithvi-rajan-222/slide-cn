import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Quote
 *
 * A testimonial or pull quote.
 *
 * - `Quote` is a `figure`, `QuoteContent` a `blockquote`, `QuoteAuthor` a `figcaption`.
 * - `QuoteContent` adds the typographic quote marks itself, so write the text without
 *   them. When left-aligned, the opening mark hangs outside the text edge.
 * - Add `QuoteMark` for one large decorative mark instead; the inline marks turn off.
 * - `QuoteAuthor` lays out and sizes a shadcn `Avatar` (anything with
 *   `data-slot="avatar"`) next to `QuoteName` and `QuoteRole`.
 * - `Quote` is its own container (`@container/quote`), so the type scales with the
 *   room the quote is given, not with the whole slide.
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

const quoteVariants = cva("group/quote @container/quote flex w-full min-w-0 flex-col", {
	variants: {
		align: {
			start: "items-start text-left",
			center: "items-center text-center",
		},
		size: {
			sm: "gap-4",
			default: "gap-5 @2xl/quote:gap-7",
			lg: "gap-6 @2xl/quote:gap-10",
		},
	},
	defaultVariants: {
		align: "start",
		size: "default",
	},
});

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
			className={cn(
				"h-6 w-auto shrink-0 text-primary @2xl/quote:h-8",
				"group-data-[size=sm]/quote:h-4 group-data-[size=sm]/quote:@2xl/quote:h-5",
				"group-data-[size=lg]/quote:h-8 group-data-[size=lg]/quote:@2xl/quote:h-12",
				className
			)}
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
				"max-w-[34ch] text-xl leading-snug font-medium tracking-tight text-balance text-foreground @sm/quote:text-2xl @2xl/quote:text-3xl @4xl/quote:text-4xl",
				"group-data-[size=sm]/quote:max-w-[44ch] group-data-[size=sm]/quote:text-lg group-data-[size=sm]/quote:tracking-normal group-data-[size=sm]/quote:@sm/quote:text-lg group-data-[size=sm]/quote:@md/quote:text-xl group-data-[size=sm]/quote:@2xl/quote:text-xl group-data-[size=sm]/quote:@4xl/quote:text-2xl",
				"group-data-[size=lg]/quote:max-w-[30ch] group-data-[size=lg]/quote:text-2xl group-data-[size=lg]/quote:@sm/quote:text-3xl group-data-[size=lg]/quote:@2xl/quote:text-4xl group-data-[size=lg]/quote:@4xl/quote:text-5xl group-data-[size=lg]/quote:@6xl/quote:text-6xl",
				// Real quote marks, so the text is written without them.
				"[quotes:'“'_'”'_'‘'_'’'] before:content-[open-quote] after:content-[close-quote]",
				// Hang the opening mark so the text itself lines up with what is below it.
				"group-[[data-align=start]:not(:has([data-slot=quote-mark]))]/quote:-indent-[0.42em]",
				// A decorative QuoteMark replaces the inline marks.
				"group-has-data-[slot=quote-mark]/quote:before:content-none group-has-data-[slot=quote-mark]/quote:after:content-none",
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
				"grid max-w-full items-center gap-x-3 text-sm @sm/quote:text-base @2xl/quote:gap-x-4 @2xl/quote:text-lg",
				"group-data-[size=sm]/quote:text-sm group-data-[size=sm]/quote:@2xl/quote:gap-x-3 group-data-[size=sm]/quote:@2xl/quote:text-base",
				"group-data-[size=lg]/quote:text-base group-data-[size=lg]/quote:@sm/quote:text-lg group-data-[size=lg]/quote:@2xl/quote:text-xl",
				// An avatar sits beside the name and role, or above them when centred.
				"has-data-[slot=avatar]:grid-cols-[auto_1fr] *:data-[slot=avatar]:row-span-2 *:data-[slot=avatar]:size-10 @2xl/quote:*:data-[slot=avatar]:size-12",
				"group-data-[size=sm]/quote:*:data-[slot=avatar]:size-9 group-data-[size=sm]/quote:@2xl/quote:*:data-[slot=avatar]:size-10",
				"group-data-[size=lg]/quote:*:data-[slot=avatar]:size-12 group-data-[size=lg]/quote:@2xl/quote:*:data-[slot=avatar]:size-14",
				"group-data-[align=center]/quote:justify-items-center group-data-[align=center]/quote:has-data-[slot=avatar]:grid-cols-1 group-data-[align=center]/quote:*:data-[slot=avatar]:row-span-1 group-data-[align=center]/quote:*:data-[slot=avatar]:mb-2",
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
