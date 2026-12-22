"use client";
import { useCallback, useRef, useState } from 'react';

/** "Every step on this slide is revealed": used when arriving at a slide by going back. */
const ALL_STEPS = Number.MAX_SAFE_INTEGER;

export function useDeckController(slideCount: number) {
	// Slide and step change together, so they live in one piece of state.
	const [position, setPosition] = useState({ index: 0, step: 0 });
	// How many steps the current slide has. The slide reports it; see `useSlideSteps`.
	const stepCountRef = useRef(0);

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

	const goTo = useCallback(
		(target: number) => {
			stepCountRef.current = 0;
			setPosition({ index: clamp(target), step: 0 });
		},
		[clamp]
	);

	const setStepCount = useCallback((count: number) => {
		stepCountRef.current = count;
	}, []);

	return {
		// If slides are removed while the deck is open, stay on a slide that exists.
		index: clamp(position.index),
		/** Steps revealed on the current slide. May exceed the slide's step count; clamp before use. */
		step: position.step,
		next,
		prev,
		goTo,
		setStepCount,
		total: slideCount,
	};
}
