import type * as React from "react";

/**
 * The Brindle look: a pine-green ground (the product keeps main green), warm paper
 * type and one marigold accent. It is a token set, the same shape as the themes in
 * `registry.json`, applied to the deck's wrapper so it does not depend on the site.
 *
 * The deck is always dark. The wrapper also carries the `dark` class, so components
 * with a `dark:` variant (Callout, StatDelta) pick the right one on a light site.
 */
const paper = "oklch(0.955 0.025 95)";
const pine = "oklch(0.255 0.04 168)";
const marigold = "oklch(0.84 0.15 86)";

export const brindleTheme = {
	"--background": pine,
	"--background-2": "oklch(0.31 0.058 158)",
	"--background-3": "oklch(0.215 0.04 205)",
	"--foreground": paper,
	"--card": "oklch(0.29 0.04 168)",
	"--card-foreground": paper,
	"--popover": "oklch(0.31 0.04 168)",
	"--popover-foreground": paper,
	"--muted": "oklch(0.315 0.042 168)",
	"--muted-foreground": "oklch(0.955 0.025 95 / 70%)",
	"--primary": marigold,
	"--primary-foreground": "oklch(0.2 0.04 168)",
	"--secondary": "oklch(0.34 0.045 168)",
	"--secondary-foreground": paper,
	"--accent": "oklch(0.34 0.045 168)",
	"--accent-foreground": paper,
	"--destructive": "oklch(0.7 0.18 28)",
	"--border": "oklch(0.955 0.025 95 / 14%)",
	"--input": "oklch(0.955 0.025 95 / 18%)",
	"--ring": marigold,
	// One accent. The second chart colour is the "passing" mint used by the test dots.
	"--chart-1": marigold,
	"--chart-2": "oklch(0.82 0.11 165)",
	"--chart-3": "oklch(0.78 0.09 230)",
	"--chart-4": "oklch(0.8 0.1 40)",
	"--chart-5": "oklch(0.86 0.06 120)",
	"--slide-glow-opacity": "0.22",
	"--slide-noise-opacity": "0.05",
	// Deck-local: test results.
	"--pitch-pass": "oklch(0.82 0.11 165)",
	"--pitch-fail": "oklch(0.72 0.18 28)",
} as React.CSSProperties;

/** Headline face. The font itself is loaded in `page.tsx` and passed down as a CSS variable. */
export const display = "font-[family-name:var(--font-pitch-display)] font-medium tracking-[-0.015em]";
