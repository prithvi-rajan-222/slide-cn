"use client";
import React from "react";
import { motion, useDragControls, useIsPresent } from "motion/react";
import { useDeck } from "@/components/ui/slide-cn/deck";
import { SlideFooter } from "@/components/ui/slide-cn/slide-footer";
import { cn } from "@/lib/utils";


/**
 * Slide
 *
 * Main container for each slide.
 *
 * Responsibilities:
 * - Handles the transition animation between slides
 * - Handles swipe navigation on touch and pen input. Add `data-no-swipe` to anything
 *   inside a slide that needs its own horizontal drag (a carousel, a canvas, a diagram)
 * - Renders a background for the slide if provided, and a footer by default
 *
 * Non Responsibilities:
 * - Does not handle slide layout
 * 
 * Usage:
 * ```tsx
 * <Deck>
 * 	<Slide background={<BackgroundComponent/>}>
 * 		{slide content}
 * 	</Slide>
 * </Deck>
 * ```
 */


// Touches that start on these are the control's own gesture, not a swipe.
const NO_SWIPE_SELECTOR =
	"[data-no-swipe], input, textarea, select, [contenteditable]:not([contenteditable='false']), [role='slider'], [role='scrollbar']";

type StepEntry = { id: string; count: number; order: number };

const SlideStepsContext = React.createContext<{
	entries: StepEntry[];
	step: number;
	register: (id: string, count: number, order: number) => void;
	unregister: (id: string) => void;
	nextOrder: () => number;
} | null>(null);

/**
 * useSlideSteps
 *
 * Claims `count` steps on the current slide and returns how many of them have been
 * revealed so far (0 to `count`). The deck's next / previous keys walk through a slide's
 * steps before changing slide. Several components on one slide take their turns in the
 * order they appear in the tree: a parent before the stepped content inside it, and
 * siblings top to bottom. Content mounted later goes last.
 *
 * Outside a Slide there is nothing to step through, so it returns `count` (all revealed).
 */
export function useSlideSteps(count = 1) {
	const ctx = React.useContext(SlideStepsContext);
	const id = React.useId();
	const register = ctx?.register;
	const unregister = ctx?.unregister;
	// Effects run children first, so take a place in line while rendering, which runs
	// parents first.
	const [order] = React.useState(() => ctx?.nextOrder() ?? 0);

	React.useEffect(() => {
		if (!register || !unregister) return;
		register(id, count, order);
		return () => unregister(id);
	}, [register, unregister, id, count, order]);

	if (!ctx) return count;

	let offset = 0;
	for (const entry of ctx.entries) {
		if (entry.id === id) return Math.max(0, Math.min(count, ctx.step - offset));
		offset += entry.count;
	}
	// Not registered yet (first render): arriving backwards shows everything, otherwise nothing.
	return ctx.step >= Number.MAX_SAFE_INTEGER ? count : 0;
}

type SlideProps = {
	children: React.ReactNode;
	background?: React.ReactNode;
	footer?: React.ReactNode;
	/** Classes for the slide content area, for example padding. */
	className?: string;
	/** Speaker notes. Never drawn on the slide; shown in the presenter view (press P). */
	notes?: React.ReactNode;
};

export function Slide({ children, background, footer = <SlideFooter />, className }: SlideProps) {
	const deck = useDeck();
	const dragControls = useDragControls();

	// Steps: components inside the slide claim them, the slide tells the deck the total.
	const isPresent = useIsPresent();
	const [entries, setEntries] = React.useState<StepEntry[]>([]);
	const orderRef = React.useRef(0);
	const nextOrder = React.useCallback(() => orderRef.current++, []);
	const register = React.useCallback((id: string, count: number, order: number) => {
		setEntries((list) => {
			const at = list.findIndex((e) => e.id === id);
			if (at === -1) return [...list, { id, count, order }].sort((a, b) => a.order - b.order);
			if (list[at].count === count) return list;
			return list.map((e) => (e.id === id ? { id, count, order } : e));
		});
	}, []);
	const unregister = React.useCallback((id: string) => {
		setEntries((list) => list.filter((e) => e.id !== id));
	}, []);
	const stepCount = entries.reduce((sum, e) => sum + e.count, 0);
	const { setStepCount } = deck;
	React.useEffect(() => {
		if (isPresent) setStepCount(stepCount);
	}, [isPresent, stepCount, setStepCount]);
	// While this slide fades out the deck has already moved on. Hold the last step so
	// revealed content does not blink away during the exit.
	const [heldStep, setHeldStep] = React.useState(deck.step);
	if (isPresent && heldStep !== deck.step) setHeldStep(deck.step);
	const steps = React.useMemo(
		() => ({ entries, step: heldStep, register, unregister, nextOrder }),
		[entries, heldStep, register, unregister, nextOrder]
	);

	return (
		<motion.div
			data-slide
			className="
        relative w-full h-full
        overflow-hidden
        md:absolute md:inset-0
      "
			exit={{ opacity: 0 }}

		>
			{/* Background layer (viewport-scoped, never scrolls) */}
			{background && (
				<div className="absolute inset-0 pointer-events-none">
					{background}
				</div>
			)}

			{/* Scroll layer (mobile scroll lives here) */}
			<motion.div className="relative z-10 h-full w-full touch-pan-y overflow-y-auto md:overflow-hidden"
				drag="x"
				// Swipe is for touch. Starting the drag ourselves keeps mouse users able to
				// select text, drag sliders and pan diagrams inside a slide.
				dragListener={false}
				dragControls={dragControls}
				onPointerDown={(e) => {
					if (e.pointerType === "mouse") return;
					if ((e.target as Element).closest(NO_SWIPE_SELECTOR)) return;
					dragControls.start(e);
				}}
				dragConstraints={{ left: 0, right: 0 }}
				dragElastic={0.25}
				dragMomentum={false}
				whileDrag={{ scale: 1 }}
				onDragEnd={(_, info) => {
					const swipeDistance = info.offset.x;
					const swipeVelocity = info.velocity.x;

					const DISTANCE_THRESHOLD = 60;
					const VELOCITY_THRESHOLD = 600;

					if (Math.abs(info.offset.y) > Math.abs(info.offset.x)) return;

					if (
						swipeDistance > DISTANCE_THRESHOLD ||
						swipeVelocity > VELOCITY_THRESHOLD
					) {
						deck.prev();
					} else if (
						swipeDistance < -DISTANCE_THRESHOLD ||
						swipeVelocity < -VELOCITY_THRESHOLD
					) {
						deck.next();
					}
				}}
			>
				<SlideStepsContext.Provider value={steps}>
				<div className="h-full w-full flex flex-col">
					{/* Slide content is a container, so components size to the slide, not the window */}
					<div data-slot="slide-content" className={cn("@container/slide flex-1 md:min-h-0 md:overflow-y-auto md:[container-type:size]", className)}>
						{children}
					</div>

					{footer && (
						<div className="mt-4">
							{footer}
						</div>
					)}
				</div>
				</SlideStepsContext.Provider>
			</motion.div>
		</motion.div>
	);
}
