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
 *
 * Padding and type sizes step with the slide through CSS variables, so a plain
 * `className` such as `p-16` or `text-7xl` still wins at every size.
 */
function HeaderWithContent({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="header-with-content"
			className={cn(
				"flex h-full w-full min-w-0 flex-col gap-4 p-[var(--header-with-content-padding)]",
				"[--header-with-content-padding:1rem] @3xl/slide:[--header-with-content-padding:2rem]",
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
				"text-[length:var(--header-with-content-header-size)] leading-[1.1] font-bold tracking-tight text-foreground antialiased",
				"[--header-with-content-header-size:1.5rem] @3xl/slide:[--header-with-content-header-size:2.25rem] @5xl/slide:[--header-with-content-header-size:3.75rem]",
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
				"flex-1 text-[length:var(--header-with-content-content-size)] leading-snug text-muted-foreground",
				"[--header-with-content-content-size:0.875rem] @3xl/slide:[--header-with-content-content-size:1.25rem] @5xl/slide:[--header-with-content-content-size:1.75rem]",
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
