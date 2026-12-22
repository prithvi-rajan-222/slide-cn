import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * SlideImage
 *
 * A framed image with an optional caption. Renders a plain `<img>`, so it works in
 * any React project.
 *
 * ```tsx
 * <SlideImage>
 * 	<SlideImageImage src="/chart.png" alt="Revenue by quarter" />
 * 	<SlideImageCaption>Revenue by quarter</SlideImageCaption>
 * </SlideImage>
 * ```
 *
 * To use a framework image component, pass it as the child instead of `src`:
 *
 * ```tsx
 * <SlideImageImage aspectRatio={4 / 3}>
 * 	<Image src="/chart.png" alt="Revenue by quarter" fill className="object-cover" />
 * </SlideImageImage>
 * ```
 */
function SlideImage({ className, ...props }: React.ComponentProps<"figure">) {
	return (
		<figure
			data-slot="slide-image"
			className={cn("flex w-full min-w-0 flex-col items-center gap-2", className)}
			{...props}
		/>
	)
}

type SlideImageImageProps = Omit<React.ComponentProps<"div">, "children"> & {
	/** Width divided by height of the frame. Ignored with `fillContainer`. */
	aspectRatio?: number
	objectFit?: "contain" | "cover" | "fill" | "none" | "scale-down"
	/** Load the image eagerly. Use it for the first slide. */
	priority?: boolean
	/** Fill the parent's height instead of keeping an aspect ratio. */
	fillContainer?: boolean
} & (
		| { src: string; alt: string; children?: never }
		| { children: React.ReactNode; src?: never; alt?: never }
	)

function SlideImageImage({
	src,
	alt,
	aspectRatio = 16 / 9,
	objectFit = "cover",
	priority = false,
	fillContainer = false,
	className,
	style,
	children,
	...props
}: SlideImageImageProps) {
	return (
		<div
			data-slot="slide-image-image"
			className={cn(
				"relative w-full min-w-0 overflow-hidden rounded-lg bg-muted",
				fillContainer && "h-full min-h-0 flex-1",
				className
			)}
			style={fillContainer ? style : { aspectRatio, ...style }}
			{...props}
		>
			{children ?? (
				// A plain img keeps the component free of any framework.
				// eslint-disable-next-line @next/next/no-img-element
				<img
					src={src}
					alt={alt}
					loading={priority ? "eager" : "lazy"}
					decoding="async"
					className="absolute inset-0 size-full"
					style={{ objectFit }}
				/>
			)}
		</div>
	)
}

function SlideImageCaption({ className, ...props }: React.ComponentProps<"figcaption">) {
	return (
		<figcaption
			data-slot="slide-image-caption"
			className={cn(
				"text-center text-[length:var(--slide-image-caption-size)] leading-normal text-muted-foreground",
				"[--slide-image-caption-size:0.875rem] @3xl/slide:[--slide-image-caption-size:1rem] @5xl/slide:[--slide-image-caption-size:1.25rem]",
				className
			)}
			{...props}
		/>
	)
}

// Dot-notation aliases, kept so existing decks keep compiling. Prefer the flat exports.
SlideImage.Image = SlideImageImage
SlideImage.Caption = SlideImageCaption

export { SlideImage, SlideImageImage, SlideImageCaption }
export type { SlideImageImageProps }
