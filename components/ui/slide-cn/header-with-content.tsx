import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * HeaderWithContent
 *
 * The everyday slide layout: a heading at the top and a body that fills the rest.
 *
 * ```tsx
 * <Slide>
 * 	<HeaderWithContent>
 * 		<HeaderWithContentHeader>Welcome to Slide-CN</HeaderWithContentHeader>
 * 		<HeaderWithContentContent>Content of the slide</HeaderWithContentContent>
 * 	</HeaderWithContent>
 * </Slide>
 * ```
 */
function HeaderWithContent({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="header-with-content"
			className={cn(
				"flex h-full w-full min-w-0 flex-col gap-4 p-4 @3xl/slide:p-8",
				className
			)}
			{...props}
		/>
	)
}

function HeaderWithContentHeader({ className, ...props }: React.ComponentProps<"h1">) {
	return (
		<h1
			data-slot="header-with-content-header"
			className={cn(
				"text-2xl font-bold tracking-tight text-foreground antialiased @3xl/slide:text-4xl @5xl/slide:text-6xl",
				className
			)}
			{...props}
		/>
	)
}

function HeaderWithContentContent({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="header-with-content-content"
			className={cn(
				"flex-1 text-sm text-muted-foreground @3xl/slide:text-xl @5xl/slide:text-2xl",
				className
			)}
			{...props}
		/>
	)
}

// Dot-notation aliases, kept so existing decks keep compiling. Prefer the flat exports.
HeaderWithContent.Header = HeaderWithContentHeader
HeaderWithContent.Content = HeaderWithContentContent

export { HeaderWithContent, HeaderWithContentHeader, HeaderWithContentContent }
