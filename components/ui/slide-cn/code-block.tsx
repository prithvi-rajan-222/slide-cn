"use client"

import * as React from "react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"

import { cn } from "@/lib/utils"

/**
 * CodeBlock
 *
 * Static, syntax-highlighted code sized for a slide. Colours come from the theme
 * tokens, so it follows light and dark mode and any installed theme.
 *
 * ```tsx
 * <CodeBlock
 * 	title="deck.tsx"
 * 	language="tsx"
 * 	highlightLines={[2, [4, 6]]}
 * 	code={`const x = 42`}
 * />
 * ```
 *
 * Display only: no editing, copy button or execution. Long code scrolls inside the
 * block when the parent has a set height (the block is `max-h-full`).
 */

// Syntax colours are the chart tokens pulled towards the text colour so they stay
// readable on the card in both modes. Override any of them with a class, for example
// `[--code-keyword:var(--primary)]`.
const tone = (token: string) =>
	`color-mix(in oklab, var(${token}) 65%, var(--card-foreground))`

// Each colour is a variable with its default as the fallback. Nothing is set inline,
// so a class on the block (or any ancestor) can set the variable.
const codeColor = {
	comment: "var(--code-comment, var(--muted-foreground))",
	punctuation:
		"var(--code-punctuation, color-mix(in oklab, var(--card-foreground) 70%, transparent))",
	keyword: `var(--code-keyword, ${tone("--chart-1")})`,
	string: `var(--code-string, ${tone("--chart-2")})`,
	function: `var(--code-function, ${tone("--chart-4")})`,
	number: `var(--code-number, ${tone("--chart-5")})`,
	tag: `var(--code-tag, ${tone("--chart-3")})`,
}

const base: React.CSSProperties = {
	color: "inherit",
	background: "none",
	fontFamily: "var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace)",
	fontSize: "inherit",
	lineHeight: 1.6,
	textAlign: "left",
	whiteSpace: "pre",
	wordSpacing: "normal",
	wordBreak: "normal",
	tabSize: 2,
	hyphens: "none",
}

const color = (name: keyof typeof codeColor): React.CSSProperties => ({ color: codeColor[name] })

const codeTheme: Record<string, React.CSSProperties> = {
	'code[class*="language-"]': base,
	'pre[class*="language-"]': base,
	comment: { ...color("comment"), fontStyle: "italic" },
	// Line numbers carry the "comment" class too. Keep them upright.
	linenumber: { fontStyle: "normal" },
	prolog: color("comment"),
	doctype: color("comment"),
	cdata: color("comment"),
	punctuation: color("punctuation"),
	operator: color("punctuation"),
	keyword: color("keyword"),
	atrule: color("keyword"),
	important: color("keyword"),
	selector: color("keyword"),
	string: color("string"),
	char: color("string"),
	"attr-value": color("string"),
	"template-string": color("string"),
	regex: color("string"),
	inserted: color("string"),
	function: color("function"),
	"class-name": color("function"),
	"maybe-class-name": color("function"),
	builtin: color("function"),
	number: color("number"),
	boolean: color("number"),
	constant: color("number"),
	symbol: color("number"),
	deleted: color("number"),
	tag: color("tag"),
	"attr-name": color("tag"),
	property: color("tag"),
	variable: color("tag"),
	namespace: { opacity: 0.8 },
	bold: { fontWeight: "bold" },
	italic: { fontStyle: "italic" },
}

type LineRange = number | [start: number, end: number]

type CodeBlockProps = Omit<React.ComponentProps<"div">, "children" | "title"> & {
	code: string
	language?: string
	showLineNumbers?: boolean
	/** File name or label shown in a header bar. */
	title?: React.ReactNode
	/** 1-based lines to emphasise. A `[start, end]` pair is an inclusive range. Other lines are dimmed. */
	highlightLines?: LineRange[]
}

function isHighlighted(line: number, ranges: LineRange[]) {
	return ranges.some((range) =>
		typeof range === "number" ? range === line : line >= range[0] && line <= range[1]
	)
}

function CodeBlock({
	code,
	language = "javascript",
	showLineNumbers = true,
	title,
	highlightLines,
	className,
	style,
	...props
}: CodeBlockProps) {
	const hasHighlight = !!highlightLines?.length
	const rootRef = React.useRef<HTMLDivElement>(null)
	// Only a block that really scrolls sideways keeps horizontal touch for itself.
	// Otherwise a swipe that starts on the code still changes the slide.
	const [scrollsX, setScrollsX] = React.useState(false)

	React.useEffect(() => {
		const pre = rootRef.current?.querySelector("pre")
		if (!pre) return
		const measure = () => setScrollsX(pre.scrollWidth > pre.clientWidth + 1)
		measure()
		const observer = new ResizeObserver(measure)
		observer.observe(pre)
		return () => observer.disconnect()
	}, [code])

	return (
		<div
			ref={rootRef}
			data-slot="code-block"
			data-language={language}
			className={cn(
				// max-h-full: in a parent with a set height, long code scrolls inside the block.
				"flex max-h-full w-full min-w-0 flex-col overflow-hidden rounded-lg border bg-card text-card-foreground",
				// The size steps through a CSS variable, so a plain className such as "text-xs" still wins.
				"text-[length:var(--code-block-size)] [--code-block-size:0.875rem] @3xl/slide:[--code-block-size:1rem] @5xl/slide:[--code-block-size:1.125rem]",
				className
			)}
			style={style}
			{...props}
		>
			{title != null && (
				<div
					data-slot="code-block-title"
					className="shrink-0 border-b bg-muted/50 px-[1.25em] py-[0.6em] font-mono text-[1em] text-muted-foreground"
				>
					{title}
				</div>
			)}
			<SyntaxHighlighter
				language={language}
				style={codeTheme}
				// The highlighter only tells lineProps the line number when numbers are on,
				// so keep them on for highlighting and hide them with the style below.
				showLineNumbers={showLineNumbers || hasHighlight}
				wrapLines={hasHighlight}
				data-no-swipe={scrollsX ? "" : undefined}
				lineProps={
					hasHighlight
						? (line: number) => {
								const on = isHighlighted(line, highlightLines)
								return {
									"data-highlighted": on || undefined,
									style: {
										display: "block",
										margin: "0 -1.25em",
										padding: "0 1.25em",
										opacity: on ? 1 : 0.6,
										background: on
											? "color-mix(in oklab, var(--primary) 12%, transparent)"
											: undefined,
									},
								}
							}
						: undefined
				}
				lineNumberStyle={{
					display: showLineNumbers ? undefined : "none",
					minWidth: "2.25em",
					paddingRight: "1em",
					color: codeColor.comment,
					opacity: 0.7,
					fontStyle: "normal",
					userSelect: "none",
				}}
				customStyle={{
					margin: 0,
					padding: "1em 1.25em",
					overflow: "auto",
					minHeight: 0,
					flex: "1 1 auto",
					touchAction: scrollsX ? "pan-x pan-y" : "pan-y",
				}}
				// The code box grows to its longest line, so a highlighted line's band runs
				// the full scroll width, not just the visible part.
				codeTagProps={{
					style: {
						display: "inline-block",
						minWidth: "100%",
						fontFamily: "inherit",
						fontSize: "inherit",
					},
				}}
			>
				{code}
			</SyntaxHighlighter>
		</div>
	)
}

export { CodeBlock }
export type { CodeBlockProps }
