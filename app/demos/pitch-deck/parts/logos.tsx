import * as React from "react";

/**
 * Wordmarks for Brindle's customers. All six companies are invented. Each logo is one
 * inline SVG that draws with `currentColor`, so `LogoCloud tone="mono"` and the theme
 * colour them. `textLength` pins the width of the name, so the logo is the same size
 * whichever font the browser ends up with.
 */

type LogoProps = Omit<React.ComponentProps<"svg">, "width">;

function Wordmark({
	name,
	width,
	children,
	...props
}: Omit<React.ComponentProps<"svg">, "width"> & { name: string; width: number }) {
	return (
		<svg
			role="img"
			aria-label={name}
			viewBox={`0 0 ${width + 44} 32`}
			fill="currentColor"
			{...props}
		>
			{children}
			<text
				x="44"
				y="23.5"
				fontSize="23"
				fontWeight="600"
				letterSpacing="-0.3"
				textLength={width}
				lengthAdjust="spacingAndGlyphs"
				fontFamily="inherit"
			>
				{name}
			</text>
		</svg>
	);
}

export function NorthlightLogo(props: LogoProps) {
	return (
		<Wordmark name="Northlight" width={112} {...props}>
			<path d="M16 2 20 12 30 16 20 20 16 30 12 20 2 16 12 12Z" />
		</Wordmark>
	);
}

export function HalcyonLogo(props: LogoProps) {
	return (
		<Wordmark name="Halcyon" width={92} {...props}>
			<rect x="3" y="6" width="26" height="5" rx="1" />
			<rect x="3" y="13.5" width="18" height="5" rx="1" />
			<rect x="3" y="21" width="26" height="5" rx="1" />
		</Wordmark>
	);
}

export function MarrowLogo(props: LogoProps) {
	return (
		<Wordmark name="Marrow" width={84} {...props}>
			<circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeWidth="4" />
			<circle cx="16" cy="16" r="4.5" />
		</Wordmark>
	);
}

export function PelicanLogo(props: LogoProps) {
	return (
		<Wordmark name="Pelican Pay" width={124} {...props}>
			<path d="M4 4h14a10 10 0 0 1 0 20h-7v6H4Zm7 6.5v7h6.5a3.5 3.5 0 0 0 0-7Z" fillRule="evenodd" />
		</Wordmark>
	);
}

export function OstravaLogo(props: LogoProps) {
	return (
		<Wordmark name="Ostrava Labs" width={136} {...props}>
			<path d="M16 2 29 9.5v13L16 30 3 22.5v-13Zm0 7-6.5 3.7v6.6L16 23l6.5-3.7v-6.6Z" fillRule="evenodd" />
		</Wordmark>
	);
}

export function TindergridLogo(props: LogoProps) {
	return (
		<Wordmark name="Tindergrid" width={116} {...props}>
			<rect x="3" y="3" width="11" height="11" rx="2" />
			<rect x="18" y="3" width="11" height="11" rx="5.5" />
			<rect x="3" y="18" width="11" height="11" rx="5.5" />
			<rect x="18" y="18" width="11" height="11" rx="2" />
		</Wordmark>
	);
}

export const customerLogos = [
	{ name: "Northlight", Logo: NorthlightLogo },
	{ name: "Halcyon", Logo: HalcyonLogo },
	{ name: "Marrow", Logo: MarrowLogo },
	{ name: "Pelican Pay", Logo: PelicanLogo },
	{ name: "Ostrava Labs", Logo: OstravaLogo },
	{ name: "Tindergrid", Logo: TindergridLogo },
];

/** Brindle's own mark: four runs, one of them undecided. */
export function BrindleMark({ className, ...props }: React.ComponentProps<"svg">) {
	return (
		<svg viewBox="0 0 32 32" aria-hidden className={className} {...props}>
			<circle cx="9" cy="9" r="6" fill="var(--pitch-pass)" />
			<circle cx="23" cy="9" r="6" fill="var(--pitch-pass)" />
			<circle cx="9" cy="23" r="6" fill="var(--pitch-pass)" />
			<circle cx="23" cy="23" r="6" fill="var(--primary)" />
		</svg>
	);
}
