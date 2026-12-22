"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { useDeck } from "@/components/ui/slide-cn/deck"

/**
 * SlideFooter
 *
 * The strip at the bottom of a slide: progress on the left, optional branding in
 * the middle, a navigation hint on the right. `Slide` renders it by default.
 *
 * ```tsx
 * <Slide footer={<SlideFooter showBranding showHint={false} />}>...</Slide>
 * <Slide footer={null}>...</Slide>
 * ```
 *
 * Informational only. It does not navigate.
 *
 * Text is 14px in a small embed and at least 18px once the slide is about 1024px
 * wide, so it can be read from the room. The footer sits outside the slide's
 * `@container/slide` element, so it is its own container (`@container/slide-footer`)
 * and its three cells size against it. A larger `text-*` class on the footer wins at
 * every width. To go under 18px on a full slide, set `[--slide-footer-min:0px]` too.
 */

// The cells, not the footer, carry the size: an element cannot query its own container.
const footerText =
	"text-[length:max(1em,var(--slide-footer-min,0px))] @5xl/slide-footer:text-[length:max(1em,var(--slide-footer-min,1.125rem))]"

type SlideFooterProps = Omit<React.ComponentProps<"footer">, "children"> & {
	showProgress?: boolean
	showHint?: boolean
	/** Show the "Built with Slide-CN" credit. */
	showBranding?: boolean
	/** @deprecated Misspelt. Use `showBranding`. */
	showAdd?: boolean
	/** Word before the slide number. Pass an empty string for just "3 / 12". */
	progressLabel?: string
	/** Word shown next to the swipe arrows on touch screens. */
	swipeLabel?: string
}

function FooterKeyCap({ children }: { children: React.ReactNode }) {
	return (
		<span className="inline-flex size-[2em] items-center justify-center rounded border border-foreground/15 bg-foreground/10 font-mono text-[0.72em] leading-none">
			{children}
		</span>
	)
}

function SlideFooter({
	className,
	showProgress = true,
	showHint = true,
	showBranding,
	showAdd = false,
	progressLabel = "Slide",
	swipeLabel = "Swipe",
	...props
}: SlideFooterProps) {
	const deck = useDeck()
	const branding = showBranding ?? showAdd

	return (
		<footer
			data-slot="slide-footer"
			className={cn(
				"@container/slide-footer grid w-full grid-cols-3 items-center gap-4 px-6 py-4",
				"bg-background/20 backdrop-blur-lg",
				"text-sm font-medium text-muted-foreground",
				className
			)}
			{...props}
		>
			<div data-slot="slide-footer-progress" className={cn("flex justify-start", footerText)}>
				{showProgress && (
					<span className="tabular-nums opacity-75">
						{progressLabel && <>{progressLabel} </>}
						{deck.index + 1}
						<span aria-hidden className="mx-1 text-muted-foreground/40"> / </span>
						<span className="sr-only"> of </span>
						{deck.total}
					</span>
				)}
			</div>

			<div data-slot="slide-footer-branding" className={cn("flex justify-center", footerText)}>
				{branding && (
					<span className="flex items-center gap-[0.4em] text-[0.857em] whitespace-nowrap opacity-60 transition-opacity hover:opacity-100 @5xl/slide-footer:text-[1em]">
						Built with
						<a
							href="https://slide-cn.com"
							target="_blank"
							rel="noreferrer"
							className="font-semibold hover:underline"
						>
							Slide-CN
						</a>
					</span>
				)}
			</div>

			{/* The hint is about the input device, so it follows the screen, not the slide */}
			<div data-slot="slide-footer-hint" aria-hidden className={cn("flex justify-end", footerText)}>
				{showHint && (
					<>
						<span className="hidden items-center gap-2 opacity-70 sm:flex">
							<FooterKeyCap>&#8592;</FooterKeyCap>
							<FooterKeyCap>&#8594;</FooterKeyCap>
						</span>
						<span className="flex items-center gap-1.5 text-[0.857em] opacity-70 sm:hidden">
							<span>{swipeLabel}</span>
							<ChevronLeft className="size-[1em]" />
							<ChevronRight className="size-[1em]" />
						</span>
					</>
				)}
			</div>
		</footer>
	)
}

export { SlideFooter }
export type { SlideFooterProps }
