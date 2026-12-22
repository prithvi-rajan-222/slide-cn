import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * LogoCloud
 *
 * A row or grid of logos: customers, integrations, a tech stack.
 *
 * Responsibilities:
 * - Normalise mismatched logos (inline `<svg>`, `<img>`, lucide icons, icon + name)
 *   to one height, without distorting them
 * - Reflow the number of columns by the cloud's own width, so it works full-slide,
 *   in half of a split and in a narrow sidebar
 * - Optional monochrome treatment that follows the theme
 * - Optional marquee (pure CSS, falls back to a static row for reduced motion)
 *
 * Usage:
 * ```tsx
 * <LogoCloud tone="mono">
 * 	<LogoCloudTitle>Trusted by teams at</LogoCloudTitle>
 * 	<LogoCloudList>
 * 		<LogoCloudItem><AcmeLogo /></LogoCloudItem>
 * 		<LogoCloudItem><img src="/logos/globex.svg" alt="Globex" /></LogoCloudItem>
 * 		<LogoCloudItem><Database aria-hidden /> Postgres</LogoCloudItem>
 * 	</LogoCloudList>
 * </LogoCloud>
 * ```
 *
 * Notes:
 * - Inline SVGs should draw with `currentColor` so they follow the theme and the `tone`
 * - Logo height is the `--logo-height` CSS variable. Set it on the root, or on one item
 *   to correct a logo that looks optically small or large next to the others
 */

const logoCloudVariants = cva(
	"@container/logo-cloud flex w-full min-w-0 flex-col text-foreground",
	{
		variants: {
			tone: {
				// Logos keep their own colours.
				default: "",
				// One solid colour. Images are flattened to a silhouette, which needs
				// the one `dark:` override: an inverted silhouette for dark themes.
				mono: "[&_img]:brightness-0 dark:[&_img]:invert",
				// Same as mono, but quieter, for a cloud that supports other content.
				muted:
					"text-muted-foreground [&_img]:opacity-60 [&_img]:brightness-0 dark:[&_img]:invert",
			},
			size: {
				sm: "gap-4 [--logo-height:--spacing(6)]",
				default:
					"gap-6 [--logo-height:--spacing(8)] @3xl/slide:gap-8 @3xl/slide:[--logo-height:--spacing(10)]",
				lg: "gap-8 [--logo-height:--spacing(10)] @3xl/slide:gap-10 @3xl/slide:[--logo-height:--spacing(14)]",
			},
		},
		defaultVariants: {
			tone: "default",
			size: "default",
		},
	}
);

function LogoCloud({
	className,
	tone = "default",
	size = "default",
	...props
}: React.ComponentProps<"div"> & VariantProps<typeof logoCloudVariants>) {
	return (
		<div
			data-slot="logo-cloud"
			data-tone={tone}
			data-size={size}
			className={cn(logoCloudVariants({ tone, size }), className)}
			{...props}
		/>
	);
}

function LogoCloudTitle({ className, ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="logo-cloud-title"
			className={cn(
				"text-center text-sm font-medium text-balance text-muted-foreground @3xl/slide:text-lg",
				className
			)}
			{...props}
		/>
	);
}

function LogoCloudList({ className, ...props }: React.ComponentProps<"ul">) {
	return (
		<ul
			role="list"
			data-slot="logo-cloud-list"
			className={cn(
				// Fixed-fraction cells keep columns aligned; `justify-center` centres a short last row.
				"flex w-full min-w-0 list-none flex-wrap items-center justify-center gap-y-[calc(var(--logo-height)*1.25)]",
				// Column count follows the cloud's own width. Set `--logo-cloud-columns` to force one.
				"[--logo-cloud-auto-columns:2] @md/logo-cloud:[--logo-cloud-auto-columns:3] @2xl/logo-cloud:[--logo-cloud-auto-columns:4]",
				"*:data-[slot=logo-cloud-item]:basis-[calc(100%/var(--logo-cloud-columns,var(--logo-cloud-auto-columns)))] *:data-[slot=logo-cloud-item]:px-[calc(var(--logo-height)*0.4)]",
				className
			)}
			{...props}
		/>
	);
}

const marqueeTrack =
	"flex min-w-full shrink-0 list-none items-center justify-around gap-(--logo-cloud-gap) pr-(--logo-cloud-gap) *:data-[slot=logo-cloud-item]:shrink-0 animate-[slide-cn-logo-cloud-marquee_var(--logo-cloud-duration)_linear_infinite] group-data-[reverse=true]/logo-cloud-marquee:[animation-direction:reverse]";

function LogoCloudMarquee({
	className,
	style,
	children,
	duration = 30,
	reverse = false,
	...props
}: React.ComponentProps<"div"> & {
	/** Seconds for one full loop. */
	duration?: number;
	/** Scroll left to right instead of right to left. */
	reverse?: boolean;
}) {
	return (
		<div
			data-slot="logo-cloud-marquee"
			data-reverse={reverse}
			className={cn(
				"group/logo-cloud-marquee flex w-full min-w-0 overflow-hidden [--logo-cloud-gap:calc(var(--logo-height)*1.75)]",
				"[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
				// Reduced motion: no scrolling, so show every logo as a static wrapped row.
				"motion-reduce:[mask-image:none]",
				className
			)}
			style={
				{
					"--logo-cloud-duration": `${duration}s`,
					...style,
				} as React.CSSProperties
			}
			{...props}
		>
			{/* Shipped with the component so a registry install needs no global CSS. React dedupes it by href. */}
			<style href="slide-cn-logo-cloud-marquee" precedence="default">
				{`@keyframes slide-cn-logo-cloud-marquee{to{transform:translateX(-100%)}}`}
			</style>
			<ul
				role="list"
				data-slot="logo-cloud-marquee-track"
				className={cn(
					marqueeTrack,
					"motion-reduce:min-w-0 motion-reduce:shrink motion-reduce:grow motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-(--logo-height) motion-reduce:pr-0"
				)}
			>
				{children}
			</ul>
			{/* Second copy makes the loop seamless. Hidden from assistive tech and from reduced motion. */}
			<ul
				aria-hidden
				inert
				data-slot="logo-cloud-marquee-track"
				className={cn(marqueeTrack, "motion-reduce:hidden")}
			>
				{children}
			</ul>
		</div>
	);
}

function LogoCloudItem({ className, ...props }: React.ComponentProps<"li">) {
	return (
		<li
			data-slot="logo-cloud-item"
			className={cn(
				"flex h-(--logo-height) min-w-0 items-center justify-center gap-[0.4em] text-[calc(var(--logo-height)*0.6)] leading-none font-semibold tracking-tight whitespace-nowrap",
				// Whatever is inside is fitted to the row height. Width follows the logo's own
				// aspect ratio, capped by the cell so a long wordmark shrinks instead of overflowing.
				"[&_svg]:h-full [&_svg]:w-auto [&_svg]:max-w-full [&_svg]:shrink-0",
				"[&_img]:h-full [&_img]:w-auto [&_img]:max-w-full [&_img]:object-contain",
				className
			)}
			{...props}
		/>
	);
}

export {
	LogoCloud,
	LogoCloudTitle,
	LogoCloudList,
	LogoCloudMarquee,
	LogoCloudItem,
	logoCloudVariants,
};
