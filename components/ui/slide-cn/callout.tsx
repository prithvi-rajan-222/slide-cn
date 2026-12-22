import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { AlertCircle, AlertTriangle, CheckCircle, Info } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Callout
 *
 * A static, highlighted box for a note, tip, warning or error. It is not an alert:
 * it does not pop up, announce itself or dismiss.
 *
 * ```tsx
 * <Callout variant="warning">
 * 	<CalloutTitle>Heads up</CalloutTitle>
 * 	<CalloutDescription>This action cannot be undone.</CalloutDescription>
 * </Callout>
 *
 * // Shorthand
 * <Callout variant="warning" title="Heads up">This action cannot be undone.</Callout>
 * ```
 */

const calloutVariants = cva(
	[
		"grid w-full min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-[0.75em] rounded-lg border p-[1em]",
		// The size steps through a CSS variable, so a plain className such as "text-sm" still wins.
		"text-[length:var(--callout-size)] leading-relaxed",
		"[--callout-size:1rem] @3xl/slide:[--callout-size:1.125rem] @5xl/slide:[--callout-size:1.5rem]",
		"[&>svg]:mt-[0.2em] [&>svg]:size-[1.25em] [&>svg]:shrink-0",
	],
	{
		variants: {
			variant: {
				info: "border-primary/20 bg-primary/5 text-foreground [&>svg]:text-primary",
				// Success, warning and error use the palette directly. Theme tokens have no
				// success or warning, and `destructive` text on a tinted box is unreadable
				// in themes whose background is already red.
				success:
					"border-green-600/30 bg-green-50 text-green-900 dark:border-green-400/30 dark:bg-green-500/15 dark:text-green-100",
				warning:
					"border-yellow-600/40 bg-yellow-50 text-yellow-900 dark:border-yellow-400/30 dark:bg-yellow-500/15 dark:text-yellow-100",
				error:
					"border-red-600/30 bg-red-50 text-red-900 dark:border-red-400/30 dark:bg-red-500/15 dark:text-red-100",
			},
		},
		defaultVariants: {
			variant: "info",
		},
	}
)

const calloutIcons = {
	info: Info,
	success: CheckCircle,
	warning: AlertTriangle,
	error: AlertCircle,
}

type CalloutProps = Omit<React.ComponentProps<"div">, "title"> &
	VariantProps<typeof calloutVariants> & {
		/** Shorthand for a `<CalloutTitle>` rendered above the children. */
		title?: React.ReactNode
		/** Replaces the variant's icon. Pass `null` to render no icon. */
		icon?: React.ReactNode
	}

function Callout({
	className,
	variant,
	title,
	icon,
	children,
	...props
}: CalloutProps) {
	const resolved = variant ?? "info"
	const Icon = calloutIcons[resolved]

	return (
		<div
			data-slot="callout"
			data-variant={resolved}
			role="note"
			className={cn(
				calloutVariants({ variant: resolved }),
				icon === null && "grid-cols-1",
				className
			)}
			{...props}
		>
			{icon === undefined ? <Icon aria-hidden /> : icon}
			{/* One block wrapper, so text mixed with inline elements flows as a sentence */}
			<div data-slot="callout-content" className="min-w-0">
				{title != null && title !== false && <CalloutTitle>{title}</CalloutTitle>}
				{children}
			</div>
		</div>
	)
}

function CalloutTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="callout-title"
			className={cn("mb-[0.25em] leading-snug font-semibold tracking-tight last:mb-0", className)}
			{...props}
		/>
	)
}

function CalloutDescription({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="callout-description"
			className={cn("opacity-90 [&_p]:leading-relaxed", className)}
			{...props}
		/>
	)
}

export { Callout, CalloutTitle, CalloutDescription, calloutVariants }
export type { CalloutProps }
