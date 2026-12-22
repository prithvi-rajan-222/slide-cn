"use client";

import * as React from "react";
import { Check, Trash2 } from "lucide-react";

import {
	BrowserFrame,
	BrowserFrameBar,
	BrowserFrameContent,
	BrowserFrameUrl,
} from "@/components/ui/slide-cn/browser-frame";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";

import { useDeckState } from "../deck-state";
import { Heading, Hint, Lede, frame } from "../parts";

const MAX_TASKS = 6;

/** The "product": a small working checklist. Its state lives above the deck, so it is still here when you come back. */
function Checklist() {
	const { tasks, setTasks } = useDeckState();
	const [draft, setDraft] = React.useState("");
	const done = tasks.filter((task) => task.done).length;
	const full = tasks.length >= MAX_TASKS;

	const add = () => {
		const label = draft.replace(/\s+/g, " ").trim();
		if (!label || full) return;
		setTasks((list) => [...list, { id: Math.max(0, ...list.map((task) => task.id)) + 1, label, done: false }]);
		setDraft("");
	};

	return (
		<div className="flex flex-col gap-4 p-5 text-base @5xl/slide:gap-5 @5xl/slide:p-7 @5xl/slide:text-xl">
			<div className="flex items-baseline justify-between gap-4">
				<h3 className="text-xl font-semibold tracking-tight text-foreground @5xl/slide:text-2xl">Launch checklist</h3>
				<p className="text-muted-foreground tabular-nums" aria-live="polite">
					{done} of {tasks.length} done
				</p>
			</div>
			<div aria-hidden className="h-2 overflow-hidden rounded-full bg-muted">
				<div
					className="h-full origin-left rounded-full bg-primary transition-transform duration-300 motion-reduce:transition-none"
					style={{ transform: `scaleX(${tasks.length ? done / tasks.length : 0})` }}
				/>
			</div>
			<form
				className="flex gap-2"
				onSubmit={(event) => {
					event.preventDefault();
					add();
				}}
			>
				<input
					type="text"
					value={draft}
					maxLength={48}
					aria-label="New task"
					placeholder={full ? "The list is full" : "Add a task, spaces and all"}
					disabled={full}
					autoComplete="off"
					enterKeyHint="done"
					onChange={(event) => setDraft(event.target.value)}
					onKeyDown={(event) => {
						if (event.key === "Escape") event.currentTarget.blur();
					}}
					className="h-11 min-w-0 flex-1 rounded-lg border border-input bg-card px-3 text-card-foreground outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-60 @5xl/slide:h-12 @5xl/slide:px-4"
				/>
				<button
					type="submit"
					disabled={full || !draft.trim()}
					className="h-11 shrink-0 rounded-lg bg-primary px-4 font-medium text-primary-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40 @5xl/slide:h-12 @5xl/slide:px-5"
				>
					Add
				</button>
			</form>
			<ul className="flex flex-col gap-1">
				{tasks.map((task) => (
					<li key={task.id} className="flex items-center gap-1">
						{/* A button with a checkbox role: Space toggles it, the arrow keys still belong to the deck */}
						<button
							type="button"
							role="checkbox"
							aria-checked={task.done}
							onClick={() =>
								setTasks((list) => list.map((item) => (item.id === task.id ? { ...item, done: !item.done } : item)))
							}
							className="group flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-lg px-2 text-left outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
						>
							<span
								aria-hidden
								className="flex size-6 shrink-0 items-center justify-center rounded-md border border-input bg-card text-transparent group-aria-checked:border-primary group-aria-checked:bg-primary group-aria-checked:text-primary-foreground"
							>
								<Check className="size-4" strokeWidth={3} />
							</span>
							<span className="min-w-0 break-words text-foreground group-aria-checked:text-muted-foreground group-aria-checked:line-through">
								{task.label}
							</span>
						</button>
						<button
							type="button"
							aria-label={`Remove ${task.label}`}
							onClick={() => setTasks((list) => list.filter((item) => item.id !== task.id))}
							className="flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
						>
							<Trash2 aria-hidden className="size-5" />
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

export function ProductSlideContent() {
	return (
		<HorizontalSplit ratio={0.42} className={frame}>
			<HorizontalSplitLeft className="flex flex-col justify-center gap-5 @5xl/slide:gap-6">
				<Heading>Your product, not a screenshot of it.</Heading>
				<Lede>
					That is a working React component in a browser frame. Demo the real thing without leaving
					the deck.
				</Lede>
				<Hint>
					Add a task. Spaces and arrow keys stay in the box until you click outside it.
				</Hint>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center">
				<BrowserFrame data-no-swipe>
					<BrowserFrameBar>
						<BrowserFrameUrl>app.acme.dev/launch</BrowserFrameUrl>
					</BrowserFrameBar>
					<BrowserFrameContent>
						<Checklist />
					</BrowserFrameContent>
				</BrowserFrame>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
