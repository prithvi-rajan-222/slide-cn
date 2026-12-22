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
 * - Reflow the number of columns by the room it is given, so it works full-slide,
 *   in half of a split and in a narrow sidebar
 * - Optional single-colour treatment that follows the theme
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
 * - `tone="mono"` recolours `<img>` logos to the cloud's text colour with an SVG filter,
 *   so `className="text-muted-foreground"` gives a quieter cloud
 * - Needs React 19 (the marquee uses `<style href precedence>` and the `inert` prop)
 */

const logoCloudVariants = cva("flex w-full min-w-0 flex-col text-foreground", {
	variants: {
		tone: {
			// Logos keep their own colours.
			default: "",
			// One solid colour: the cloud's text colour. Inline SVGs get it from `currentColor`,
			// images from the filter that `LogoCloud` renders.
			mono: "[&_img]:[filter:var(--logo-cloud-mono)]",
		},
		size: {
			// Sizes step with the slide. On a full slide the label beside an icon
			// (0.6 of the logo height) is 19px, 24px and 34px.
			sm: "gap-4 [--logo-height:--spacing(6)] @5xl/slide:[--logo-height:--spacing(8)]",
			default:
				"gap-6 [--logo-height:--spacing(8)] @3xl/slide:gap-8 @3xl/slide:[--logo-height:--spacing(10)]",
			lg: "gap-8 [--logo-height:--spacing(10)] @3xl/slide:gap-10 @3xl/slide:[--logo-height:--spacing(14)]",
		},
	},
	defaultVariants: {
		tone: "default",
		size: "default",
	},
});

function LogoCloud({
	className,
	style,
	children,
	tone = "default",
	size = "default",
	...props
}: React.ComponentProps<"div"> & VariantProps<typeof logoCloudVariants>) {
	const filterId = `logo-cloud-mono-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
	const mono = tone === "mono";

	return (
		<div
			data-slot="logo-cloud"
			data-tone={tone}
			data-size={size}
			className={cn(logoCloudVariants({ tone, size }), className)}
			style={
				mono
					? ({
							"--logo-cloud-mono": `url(#${filterId})`,
							...style,
						} as React.CSSProperties)
					: style
			}
			{...props}
		>
			{children}
			{mono && (
				// Paints every opaque pixel of an image in `currentColor`. It lives inside the
				// cloud so that colour is the cloud's own text colour, whatever the theme is.
				<svg aria-hidden width="0" height="0" className="absolute">
					<filter id={filterId} colorInterpolationFilters="sRGB">
						<feFlood floodColor="currentColor" />
						<feComposite in2="SourceAlpha" operator="in" />
					</filter>
				</svg>
			)}
		</div>
	);
}

function LogoCloudTitle({ className, ...props }: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="logo-cloud-title"
			className={cn(
				"text-center text-[length:var(--logo-cloud-title-size)] font-medium text-balance text-muted-foreground [--logo-cloud-title-size:0.875rem] @3xl/slide:[--logo-cloud-title-size:1.125rem] @5xl/slide:[--logo-cloud-title-size:1.25rem]",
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
				// Equal cells keep columns aligned, and `justify-center` centres a short last row.
				"flex w-full min-w-0 list-none flex-wrap items-center justify-center gap-y-[calc(var(--logo-height)*1.25)]",
				// A cell is a share of the row (four columns at most), but never narrower than a
				// logo needs, so a narrow cloud drops to three or two columns with no container query.
				"[--logo-cell:max(calc(var(--logo-height)*5),calc(100%/var(--logo-cloud-columns,4)))]",
				"*:data-[slot=logo-cloud-item]:min-w-[calc(var(--logo-height)*5)] *:data-[slot=logo-cloud-item]:basis-(--logo-cell) *:data-[slot=logo-cloud-item]:px-[calc(var(--logo-height)*0.4)]",
				className
			)}
			{...props}
		/>
	);
}

const marqueeTrack =
	"flex min-w-full shrink-0 list-none items-center justify-around gap-(--logo-cloud-gap) pr-(--logo-cloud-gap) *:data-[slot=logo-cloud-item]:shrink-0 *:data-[slot=logo-cloud-item]:whitespace-nowrap animate-[slide-cn-logo-cloud-marquee_var(--logo-cloud-duration)_linear_infinite]";

function LogoCloudMarquee({
	className,
	style,
	children,
	duration = 30,
	...props
}: React.ComponentProps<"div"> & {
	/** Seconds for one full loop. */
	duration?: number;
}) {
	return (
		<div
			data-slot="logo-cloud-marquee"
			className={cn(
				"flex w-full min-w-0 overflow-hidden [--logo-cloud-gap:calc(var(--logo-height)*1.75)]",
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
			{/* Shipped with the component so a registry install needs no global CSS. React 19 dedupes it by href. */}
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
				// A name beside an icon is sized from the logo height. A long one wraps inside its
				// cell instead of running into the next logo.
				"flex min-h-(--logo-height) min-w-0 items-center justify-center gap-[0.4em] text-[length:calc(var(--logo-height)*0.6)] leading-[1.1] font-semibold tracking-tight text-balance wrap-break-word",
				// Whatever is inside is fitted to the logo height. Width follows the logo's own
				// aspect ratio, capped by the cell so a long wordmark shrinks instead of overflowing.
				"[&_svg]:h-(--logo-height) [&_svg]:w-auto [&_svg]:max-w-full [&_svg]:shrink-0",
				"[&_img]:h-(--logo-height) [&_img]:w-auto [&_img]:max-w-full [&_img]:object-contain",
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
