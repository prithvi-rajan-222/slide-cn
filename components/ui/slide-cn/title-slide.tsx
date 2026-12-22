import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * TitleSlide
 *
 * Layout for an opening, section or closing slide. Centres its parts on the slide.
 *
 * ```tsx
 * <Slide>
 * 	<TitleSlide>
 * 		<TitleSlideHeading>Slide-CN</TitleSlideHeading>
 * 		<TitleSlideSubHeading>Presentations as code</TitleSlideSubHeading>
 * 		<TitleSlideMeta>Jane Doe, 2026</TitleSlideMeta>
 * 	</TitleSlide>
 * </Slide>
 * ```
 */
function TitleSlide({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="title-slide"
			className={cn(
				"flex h-full w-full min-w-0 flex-col items-center justify-center gap-4 p-6 text-center",
				className
			)}
			{...props}
		/>
	)
}

function TitleSlideHeading({ className, ...props }: React.ComponentProps<"h1">) {
	return (
		<h1
			data-slot="title-slide-heading"
			className={cn(
				"text-4xl font-bold tracking-tight text-balance text-foreground @2xl/slide:text-5xl @4xl/slide:text-6xl",
				className
			)}
			{...props}
		/>
	)
}

function TitleSlideSubHeading({ className, ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="title-slide-sub-heading"
			className={cn(
				"text-lg text-balance text-muted-foreground @2xl/slide:text-xl @4xl/slide:text-2xl",
				className
			)}
			{...props}
		/>
	)
}

function TitleSlideMeta({ className, ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="title-slide-meta"
			className={cn("text-sm text-muted-foreground", className)}
			{...props}
		/>
	)
}

// Dot-notation aliases, kept so existing decks keep compiling. Prefer the flat exports.
TitleSlide.Heading = TitleSlideHeading
TitleSlide.SubHeading = TitleSlideSubHeading
TitleSlide.Meta = TitleSlideMeta

export { TitleSlide, TitleSlideHeading, TitleSlideSubHeading, TitleSlideMeta }
