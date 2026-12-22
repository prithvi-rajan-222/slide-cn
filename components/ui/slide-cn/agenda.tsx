"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { useDeck, useOptionalDeck } from "@/components/ui/slide-cn/deck";

/**
 * Agenda
 *
 * A numbered outline of the talk: the "what we will cover" slide, and the same list
 * shown again as a section divider with the current section highlighted.
 *
 * Responsibilities:
 * - Number items automatically (CSS counters, so items can be added, removed or reordered)
 * - Show progress with `state` on each item: `done`, `current`, `upcoming`
 * - Optionally jump the deck to a slide when an item is clicked (`slide`)
 *
 * Usage:
 * ```tsx
 * <Agenda>
 * 	<AgendaItem state="done" slide={2}>
 * 		<AgendaItemTitle>The problem</AgendaItemTitle>
 * 		<AgendaItemDescription>Why slides are still built by hand</AgendaItemDescription>
 * 		<AgendaItemMeta>5 min</AgendaItemMeta>
 * 	</AgendaItem>
 * 	<AgendaItem state="current" slide={6}>
 * 		<AgendaItemTitle>The approach</AgendaItemTitle>
 * 	</AgendaItem>
 * </Agenda>
 * ```
 *
 * Notes:
 * - All type inside the agenda is sized in `em`, so one text size class on `Agenda`
 *   rescales the whole list
 * - `slide` is the zero-based slide index, the same number `useDeck().goTo()` takes
 * - `slide` only works inside a `Deck`. Outside one the item renders as plain text
 */

const agendaVariants = cva(
	"flex w-full min-w-0 list-none flex-col text-foreground [counter-reset:agenda-item]",
	{
		variants: {
			size: {
				// For a sidebar or a corner of the slide. Does not grow with the slide.
				sm: "gap-0.5 text-sm",
				default: "gap-1 text-lg @2xl/slide:text-xl @5xl/slide:text-2xl",
				// For a short agenda (three to five items) that owns the slide.
				lg: "gap-2 text-xl @2xl/slide:text-2xl @5xl/slide:text-4xl",
			},
		},
		defaultVariants: {
			size: "default",
		},
	}
);

function Agenda({
	className,
	size = "default",
	...props
}: React.ComponentProps<"ol"> & VariantProps<typeof agendaVariants>) {
	return (
		<ol
			// Safari drops list semantics when `list-style` is none.
			role="list"
			data-slot="agenda"
			data-size={size}
			className={cn(agendaVariants({ size }), className)}
			{...props}
		/>
	);
}

type AgendaItemState = "done" | "current" | "upcoming";

function AgendaItem({
	className,
	state,
	slide,
	id,
	ref,
	children,
	...props
}: React.ComponentProps<"li"> & {
	/** Progress through the talk. Leave it out for a plain outline. */
	state?: AgendaItemState;
	/** Zero-based index of the slide this item jumps to when clicked. Needs a `Deck`. */
	slide?: number;
}) {
	const generatedId = React.useId();
	const itemId = id ?? generatedId;
	// An agenda shown on its own (a docs page) has no deck, and should still render.
	const inDeck = Boolean(useOptionalDeck());

	return (
		<li
			ref={ref}
			id={itemId}
			data-slot="agenda-item"
			data-state={state}
			aria-current={state === "current" ? "step" : undefined}
			className={cn(
				"group/agenda-item relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-[0.9em] rounded-lg px-[0.7em] py-[0.45em] [counter-increment:agenda-item]",
				// The number. A done item shows a tick in its place.
				"before:font-mono before:text-[max(0.7em,0.75rem)] before:text-muted-foreground before:tabular-nums before:content-[counter(agenda-item,decimal-leading-zero)]",
				"data-[state=done]:before:content-['✓'] data-[state=done]:before:w-[2ch] data-[state=done]:before:text-center",
				"data-[state=current]:bg-muted data-[state=current]:before:font-semibold data-[state=current]:before:text-primary",
				"has-[[data-slot=agenda-item-jump]:hover]:bg-muted/60",
				className
			)}
			{...props}
		>
			{children}
			{slide !== undefined && inDeck && (
				<AgendaItemJump slide={slide} labelledBy={itemId} />
			)}
		</li>
	);
}

function AgendaItemTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="agenda-item-title"
			className={cn(
				"col-start-2 leading-snug font-semibold text-foreground",
				"group-data-[state=done]/agenda-item:font-medium group-data-[state=done]/agenda-item:text-muted-foreground group-data-[state=upcoming]/agenda-item:font-medium group-data-[state=upcoming]/agenda-item:text-muted-foreground",
				className
			)}
			{...props}
		/>
	);
}

function AgendaItemDescription({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="agenda-item-description"
			className={cn(
				"col-start-2 text-[0.75em] leading-snug font-normal text-pretty text-muted-foreground",
				"group-data-[state=done]/agenda-item:opacity-70 group-data-[state=upcoming]/agenda-item:opacity-70",
				className
			)}
			{...props}
		/>
	);
}

function AgendaItemMeta({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="agenda-item-meta"
			className={cn(
				"col-start-3 row-start-1 text-[0.7em] font-normal whitespace-nowrap text-muted-foreground tabular-nums",
				"group-data-[state=done]/agenda-item:opacity-70 group-data-[state=upcoming]/agenda-item:opacity-70",
				className
			)}
			{...props}
		/>
	);
}

/**
 * The click target for an item with `slide`. It covers the item and is named by the
 * item's own text, so the parts stay plain elements and need nothing injected.
 */
function AgendaItemJump({
	slide,
	labelledBy,
}: {
	slide: number;
	labelledBy: string;
}) {
	const deck = useDeck();

	return (
		<button
			type="button"
			data-slot="agenda-item-jump"
			aria-labelledby={labelledBy}
			onClick={() => deck.goTo(slide)}
			className="absolute inset-0 cursor-pointer rounded-[inherit] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
		/>
	);
}

export {
	Agenda,
	AgendaItem,
	AgendaItemTitle,
	AgendaItemDescription,
	AgendaItemMeta,
	agendaVariants,
};
