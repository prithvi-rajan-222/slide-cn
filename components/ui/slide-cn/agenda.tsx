"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { useOptionalDeck } from "@/components/ui/slide-cn/deck";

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
 * - Type steps with the slide. One text size class on `Agenda` rescales the whole list
 * - `slide` is the zero-based slide index, the same number `useDeck().goTo()` takes
 * - `slide` only works inside a `Deck`. Outside one the item renders as plain text
 * - With `slide`, the whole row is clickable, but links and buttons you put inside an item
 *   keep working and its text can still be selected
 */

const agendaVariants = cva(
	// Font sizes read variables that step with the slide, so a plain `text-*` class
	// passed to the agenda or to one of its parts always wins.
	"flex w-full min-w-0 list-none flex-col text-[length:var(--agenda-size)] text-foreground [counter-reset:agenda-item]",
	{
		variants: {
			size: {
				// Sizes on a full slide (title / number, description and meta):
				// sm 18 / 18px, default 28 / 21px, lg 36 / 27px.
				// On a full slide the secondary text has a floor of 18px (never above the
				// title), so a smaller `text-*` class on the agenda cannot push it under.
				// For a sidebar or a corner of the slide.
				sm: "gap-0.5 [--agenda-size:0.875rem] [--agenda-secondary:0.875em] @5xl/slide:[--agenda-size:1.125rem] @5xl/slide:[--agenda-secondary:1em]",
				default:
					"gap-1 [--agenda-size:1.125rem] [--agenda-secondary:0.75em] @2xl/slide:[--agenda-size:1.25rem] @5xl/slide:[--agenda-size:1.75rem] @5xl/slide:[--agenda-secondary:min(1em,max(0.75em,1.125rem))]",
				// For a short agenda (three to five items) that owns the slide.
				lg: "gap-2 [--agenda-size:1.25rem] [--agenda-secondary:0.75em] @2xl/slide:[--agenda-size:1.5rem] @5xl/slide:[--agenda-size:2.25rem] @5xl/slide:[--agenda-secondary:min(1em,max(0.75em,1.125rem))]",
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

/** Lets the title name the item's jump button. Null when the item does not jump. */
const AgendaItemContext = React.createContext<{ titleId: string } | null>(null);

const INTERACTIVE_SELECTOR =
	"a, button, input, select, textarea, summary, label, [role='button'], [role='link'], [contenteditable]";

function AgendaItem({
	className,
	state,
	slide,
	onClick,
	children,
	...props
}: React.ComponentProps<"li"> & {
	/** Progress through the talk. Leave it out for a plain outline. */
	state?: AgendaItemState;
	/** Zero-based index of the slide this item jumps to when clicked. Needs a `Deck`. */
	slide?: number;
}) {
	const titleId = React.useId();
	// An agenda shown on its own (a docs page) has no deck, and should still render.
	const deck = useOptionalDeck();
	const jumps = slide !== undefined && deck !== null;
	const context = React.useMemo(
		() => (jumps ? { titleId } : null),
		[jumps, titleId]
	);

	return (
		<li
			data-slot="agenda-item"
			data-state={state}
			aria-current={state === "current" ? "step" : undefined}
			onClick={(event) => {
				onClick?.(event);
				if (!jumps || event.defaultPrevented) return;
				// The row is a convenience target for the pointer. Leave real controls inside
				// it alone, and do not jump when the click ends a text selection.
				if ((event.target as Element).closest(INTERACTIVE_SELECTOR)) return;
				if (window.getSelection()?.toString()) return;
				deck.goTo(slide);
			}}
			className={cn(
				"group/agenda-item relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-[0.9em] rounded-lg px-[0.7em] py-[0.45em] [counter-increment:agenda-item]",
				// The number. A done item shows a tick in its place.
				"before:font-mono before:text-[length:var(--agenda-secondary)] before:text-muted-foreground before:tabular-nums before:content-[counter(agenda-item,decimal-leading-zero)]",
				"data-[state=done]:before:w-[2ch] data-[state=done]:before:text-center data-[state=done]:before:font-bold data-[state=done]:before:content-['✓']",
				// Current is carried by the fill, the weight and the foreground colour together.
				"data-[state=current]:bg-muted data-[state=current]:before:font-bold data-[state=current]:before:text-foreground",
				// A row that jumps: pointer, hover (never weaker than the current fill), and the
				// focus ring of the button inside it.
				"has-data-[slot=agenda-item-jump]:cursor-pointer not-data-[state=current]:has-data-[slot=agenda-item-jump]:hover:bg-muted/60",
				"has-[[data-slot=agenda-item-jump]:focus-visible]:ring-[3px] has-[[data-slot=agenda-item-jump]:focus-visible]:ring-ring/50",
				className
			)}
			{...props}
		>
			{state === "done" && <span className="sr-only">Completed: </span>}
			<AgendaItemContext.Provider value={context}>
				{children}
			</AgendaItemContext.Provider>
			{jumps && (
				// The real control, for the keyboard and assistive tech. It is named by the title.
				<button
					type="button"
					data-slot="agenda-item-jump"
					aria-labelledby={titleId}
					onClick={() => deck.goTo(slide)}
					className="sr-only"
				/>
			)}
		</li>
	);
}

function AgendaItemTitle({
	className,
	id,
	...props
}: React.ComponentProps<"div">) {
	const item = React.useContext(AgendaItemContext);

	return (
		<div
			id={id ?? item?.titleId}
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
				"col-start-2 text-[length:var(--agenda-secondary)] leading-snug font-normal text-pretty text-muted-foreground",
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
				"col-start-3 row-start-1 text-[length:var(--agenda-secondary)] font-normal whitespace-nowrap text-muted-foreground tabular-nums",
				className
			)}
			{...props}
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
