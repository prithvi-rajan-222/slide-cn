"use client";
import { useCallback, useRef, useState } from 'react';

/** "Every step on this slide is revealed": used when arriving at a slide by going back. */
const ALL_STEPS = Number.MAX_SAFE_INTEGER;

export function useDeckController(slideCount: number) {
	// Slide and step change together, so they live in one piece of state.
	const [position, setPosition] = useState({ index: 0, step: 0 });
	// How many steps the current slide has. The slide reports it; see `useSlideSteps`.
	// The ref is what `next` and `prev` read (always current); the state is for rendering.
	const stepCountRef = useRef(0);
	const [stepCount, setStepCountState] = useState(0);

	const clamp = useCallback(
		(slideIndex: number) => {
			if (slideIndex < 0) return 0;
			if (slideIndex >= slideCount) return Math.max(0, slideCount - 1);
			return slideIndex;
		},
		[slideCount]
	);

	const next = useCallback(() => {
		setPosition((p) => {
			const step = Math.min(p.step, stepCountRef.current);
			if (step < stepCountRef.current) return { index: p.index, step: step + 1 };
			const index = clamp(p.index + 1);
			if (index === p.index) return p;
			// The next slide reports its own steps once it mounts.
			stepCountRef.current = 0;
			return { index, step: 0 };
		});
	}, [clamp]);

	const prev = useCallback(() => {
		setPosition((p) => {
			const step = Math.min(p.step, stepCountRef.current);
			if (step > 0) return { index: p.index, step: step - 1 };
			const index = clamp(p.index - 1);
			if (index === p.index) return p;
			stepCountRef.current = 0;
			return { index, step: ALL_STEPS };
		});
	}, [clamp]);

	/** Go to a slide, and optionally to a step on it. `step: Infinity` reveals every step. */
	const goTo = useCallback(
		(target: number, step = 0) => {
			setPosition((p) => {
				const index = clamp(target);
				if (index !== p.index) stepCountRef.current = 0;
				const nextStep = Number.isFinite(step) ? Math.max(0, Math.floor(step)) : ALL_STEPS;
				return index === p.index && nextStep === p.step ? p : { index, step: nextStep };
			});
		},
		[clamp]
	);

	/** Jump to a step on the current slide, for example from a button on the slide. */
	const setStep = useCallback((step: number) => {
		setPosition((p) => {
			const nextStep = Math.max(0, Math.min(stepCountRef.current, Math.floor(step)));
			return nextStep === p.step ? p : { index: p.index, step: nextStep };
		});
	}, []);

	const setStepCount = useCallback((count: number) => {
		stepCountRef.current = count;
		setStepCountState(count);
	}, []);

	return {
		// If slides are removed while the deck is open, stay on a slide that exists.
		index: clamp(position.index),
		/** Steps revealed on the current slide. May exceed the slide's step count; clamp before use. */
		step: position.step,
		/** How many steps the current slide has. */
		stepCount,
		next,
		prev,
		goTo,
		setStep,
		setStepCount,
		total: slideCount,
		/**
		 * True when the slide is being drawn as a still: a page of the printout or the
		 * "next slide" preview. Components that animate in should render their final state.
		 */
		static: false as boolean,
	};
}
