"use client";
import * as React from "react";
import { DeckContext, frozenDeck, type DeckState } from "@/components/ui/slide-cn/deck-context";
import { cn } from "@/lib/utils";

/** The size a slide is drawn at in previews, before scaling. */
const PAGE = { width: 1280, height: 720 };

type SlideElement = React.ReactElement<{ notes?: React.ReactNode }>;

function notesOf(slide: React.ReactNode): React.ReactNode {
	return React.isValidElement(slide) ? (slide as SlideElement).props.notes : null;
}

/**
 * Draws its children on a 1280 x 720 page and scales the page to the width available,
 * so a slide looks the same in a small preview as it does full screen.
 */
function ScaledSlide({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
	const ref = React.useRef<HTMLDivElement>(null);
	const [scale, setScale] = React.useState(0);
	React.useLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / PAGE.width));
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return (
		<div
			ref={ref}
			role="img"
			aria-label={label}
			className={cn("relative aspect-video w-full overflow-hidden rounded-lg border bg-background", className)}
		>
			<div
				inert
				className="absolute left-0 top-0 origin-top-left"
				style={{ ...PAGE, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
			>
				{children}
			</div>
		</div>
	);
}

function useNow(running: boolean) {
	const [now, setNow] = React.useState<number | null>(null);
	React.useEffect(() => {
		if (!running) return;
		const tick = () => setNow(Date.now());
		tick();
		const id = window.setInterval(tick, 1000);
		return () => window.clearInterval(id);
	}, [running]);
	return now;
}

function clock(ms: number) {
	const total = Math.max(0, Math.floor(ms / 1000));
	const h = Math.floor(total / 3600);
	const m = Math.floor((total % 3600) / 60);
	const s = total % 60;
	const pad = (n: number) => String(n).padStart(2, "0");
	return h ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

/**
 * PresenterView
 *
 * What the speaker sees in the presenter window: the current slide, the next one, the
 * notes for the current slide, a timer and the clock. Rendered by `Deck` when the page
 * is opened with `?presenter`; the keys work as usual and the audience window follows.
 */
export function PresenterView({ slides, deck }: { slides: React.ReactNode[]; deck: DeckState }) {
	const [startedAt, setStartedAt] = React.useState<number | null>(null);
	const now = useNow(true);
	React.useEffect(() => {
		setStartedAt((value) => value ?? Date.now());
	}, []);

	const notes = notesOf(slides[deck.index]);
	const hasNext = deck.index + 1 < deck.total;
	const step = Math.min(deck.step, deck.stepCount);
	const nextDeck = React.useMemo(() => frozenDeck(deck, deck.index + 1, 0), [deck]);

	return (
		<div
			data-slot="deck-presenter"
			className="absolute inset-0 grid grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-4 overflow-auto bg-background p-4 text-foreground lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:overflow-hidden"
		>
			<header className="col-span-full flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-lg">
				<p className="font-medium tabular-nums" aria-live="polite">
					Slide {deck.index + 1} of {deck.total}
					{deck.stepCount > 0 && (
						<span className="text-muted-foreground">
							{" "}
							· step {step} of {deck.stepCount}
						</span>
					)}
				</p>
				<div className="flex items-center gap-4 tabular-nums">
					<span data-slot="deck-presenter-timer" className="font-mono text-2xl font-medium">
						{now !== null && startedAt !== null ? clock(now - startedAt) : "00:00"}
					</span>
					<button
						type="button"
						onClick={() => setStartedAt(Date.now())}
						className="rounded-md border px-3 py-1 text-base hover:bg-muted"
					>
						Reset
					</button>
					<span className="text-muted-foreground">
						{now !== null && new Date(now).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
					</span>
				</div>
			</header>

			<div className="flex min-h-0 flex-col gap-3">
				<ScaledSlide label={`Current slide, ${deck.index + 1} of ${deck.total}`}>{slides[deck.index]}</ScaledSlide>
				<div className="flex items-center gap-3">
					<button type="button" onClick={deck.prev} className="rounded-md border px-4 py-2 text-base hover:bg-muted">
						Previous
					</button>
					<button
						type="button"
						onClick={deck.next}
						className="rounded-md bg-primary px-4 py-2 text-base text-primary-foreground hover:bg-primary/90"
					>
						Next
					</button>
					<p className="text-sm text-muted-foreground">The arrow keys and Space work here too.</p>
				</div>
			</div>

			<div className="flex min-h-0 flex-col gap-4">
				<section className="flex flex-col gap-2">
					<h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Next</h2>
					{hasNext ? (
						<DeckContext.Provider value={nextDeck}>
							<ScaledSlide label={`Next slide, ${deck.index + 2} of ${deck.total}`}>{slides[deck.index + 1]}</ScaledSlide>
						</DeckContext.Provider>
					) : (
						<p className="flex aspect-video items-center justify-center rounded-lg border border-dashed text-muted-foreground">
							End of the deck
						</p>
					)}
				</section>
				<section className="flex min-h-0 flex-1 flex-col gap-2">
					<h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Notes</h2>
					<div
						data-slot="deck-presenter-notes"
						className="min-h-24 flex-1 overflow-y-auto whitespace-pre-line rounded-lg border p-4 text-xl leading-relaxed"
					>
						{notes ?? <span className="text-muted-foreground">No notes for this slide.</span>}
					</div>
				</section>
			</div>
		</div>
	);
}
