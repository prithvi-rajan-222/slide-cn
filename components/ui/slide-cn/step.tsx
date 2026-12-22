"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"

import { cn } from "@/lib/utils"
import { useSlideSteps } from "@/components/ui/slide-cn/slide"

/**
 * Step
 *
 * Content that stays hidden until the presenter reaches it. The deck's next key reveals
 * the steps on a slide one at a time, in the order they appear, before it moves to the
 * next slide. Going back hides them again.
 *
 * Usage:
 * ```tsx
 * <ul>
 *   <Step asChild><li>First point</li></Step>
 *   <Step asChild><li>Second point</li></Step>
 * </ul>
 * ```
 *
 * Notes:
 * - A hidden step keeps its space, so nothing on the slide moves when it appears
 * - Hidden steps are inert: not focusable and not read by screen readers
 * - Printing shows every step
 * - Outside a Slide, a Step is always shown
 */
function Step({
	className,
	asChild = false,
	...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
	const shown = useSlideSteps(1) > 0
	const Comp = asChild ? Slot : "div"

	return (
		<Comp
			data-slot="step"
			data-state={shown ? "shown" : "hidden"}
			aria-hidden={shown ? undefined : true}
			inert={!shown}
			className={cn(
				"transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none",
				"data-[state=hidden]:translate-y-2 data-[state=hidden]:opacity-0",
				"print:translate-y-0 print:opacity-100",
				className
			)}
			{...props}
		/>
	)
}

export { Step }
