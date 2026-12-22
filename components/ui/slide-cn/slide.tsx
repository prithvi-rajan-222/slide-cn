"use client";
import React from "react";
import { motion, useDragControls } from "motion/react";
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


type SlideProps = {
	children: React.ReactNode;
	background?: React.ReactNode;
	footer?: React.ReactNode;
	/** Classes for the slide content area, for example padding. */
	className?: string;
};

export function Slide({ children, background, footer = <SlideFooter />, className }: SlideProps) {
	const deck = useDeck();
	const dragControls = useDragControls();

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
					if ((e.target as Element).closest("[data-no-swipe]")) return;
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
				<div className="h-full w-full flex flex-col">
					{/* Slide content is a container, so components size to the slide, not the window */}
					<div data-slot="slide-content" className={cn("@container/slide flex-1 min-h-0", className)}>
						{children}
					</div>

					{footer && (
						<div className="mt-4">
							{footer}
						</div>
					)}
				</div>
			</motion.div>
		</motion.div>
	);
}
