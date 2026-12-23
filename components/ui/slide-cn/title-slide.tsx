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
 *
 * Type sizes step with the slide through CSS variables, so a plain `className`
 * such as `text-7xl` still wins at every size.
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
				"text-[length:var(--title-slide-heading-size)] leading-[1.1] font-bold tracking-tight text-balance text-foreground",
				"[--title-slide-heading-size:2.25rem] @xl/slide:[--title-slide-heading-size:3rem] @4xl/slide:[--title-slide-heading-size:3.75rem]",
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
				"text-[length:var(--title-slide-sub-heading-size)] leading-snug text-balance text-muted-foreground",
				"[--title-slide-sub-heading-size:1.125rem] @xl/slide:[--title-slide-sub-heading-size:1.25rem] @4xl/slide:[--title-slide-sub-heading-size:1.5rem] @5xl/slide:[--title-slide-sub-heading-size:1.75rem]",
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
			className={cn(
				"text-[length:var(--title-slide-meta-size)] leading-normal text-muted-foreground",
				"[--title-slide-meta-size:0.875rem] @4xl/slide:[--title-slide-meta-size:1rem] @5xl/slide:[--title-slide-meta-size:1.25rem]",
				className
			)}
			{...props}
		/>
	)
}

// Dot-notation aliases, kept so existing decks keep compiling. Prefer the flat exports.
TitleSlide.Heading = TitleSlideHeading
TitleSlide.SubHeading = TitleSlideSubHeading
TitleSlide.Meta = TitleSlideMeta

export { TitleSlide, TitleSlideHeading, TitleSlideSubHeading, TitleSlideMeta }
