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
	"grid w-full min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 rounded-lg border p-4 text-base @3xl/slide:gap-x-4 @3xl/slide:p-5 @3xl/slide:text-lg [&>svg]:mt-0.5 [&>svg]:size-[1.25em] [&>svg]:shrink-0",
	{
		variants: {
			variant: {
				info: "border-primary/20 bg-primary/5 text-foreground [&>svg]:text-primary",
				// Success and warning have no theme token, so they use the palette directly.
				success:
					"border-green-600/25 bg-green-500/10 text-green-900 dark:border-green-400/25 dark:text-green-200",
				warning:
					"border-yellow-600/30 bg-yellow-500/10 text-yellow-900 dark:border-yellow-400/25 dark:text-yellow-200",
				error: "border-destructive/30 bg-destructive/10 text-destructive",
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
			<div
				data-slot="callout-content"
				className="grid min-w-0 gap-1 leading-relaxed [&_p]:leading-relaxed"
			>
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
			className={cn("leading-snug font-semibold tracking-tight", className)}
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
