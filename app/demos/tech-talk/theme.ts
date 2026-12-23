import type * as React from "react";

/**
 * The deck's own look: deep ink blue, warm paper-white text, one amber accent
 * (the colour of a trace on an instrument). It is a full token set, applied to the
 * deck's wrapper together with the `dark` class, so the deck looks the same whether
 * the site around it is in light or dark mode.
 */
export const deckTheme = {
	"--radius": "0.5rem",
	"--background": "oklch(0.215 0.035 258)",
	"--background-2": "oklch(0.25 0.05 262)",
	"--background-3": "oklch(0.2 0.03 250)",
	"--foreground": "oklch(0.955 0.012 85)",
	"--card": "oklch(0.262 0.038 258)",
	"--card-foreground": "oklch(0.955 0.012 85)",
	"--popover": "oklch(0.29 0.04 258)",
	"--popover-foreground": "oklch(0.955 0.012 85)",
	"--primary": "oklch(0.84 0.15 82)",
	"--primary-foreground": "oklch(0.2 0.03 258)",
	"--secondary": "oklch(0.3 0.04 258)",
	"--secondary-foreground": "oklch(0.955 0.012 85)",
	"--muted": "oklch(0.3 0.04 258)",
	"--muted-foreground": "oklch(0.82 0.025 258)",
	"--accent": "oklch(0.32 0.045 258)",
	"--accent-foreground": "oklch(0.955 0.012 85)",
	"--destructive": "oklch(0.7 0.19 25)",
	"--border": "oklch(0.955 0.012 85 / 16%)",
	"--input": "oklch(0.955 0.012 85 / 20%)",
	"--ring": "oklch(0.84 0.15 82)",
	// chart-1 is the accent. The rest are quiet, and only colour code syntax.
	"--chart-1": "oklch(0.84 0.15 82)",
	"--chart-2": "oklch(0.83 0.09 200)",
	"--chart-3": "oklch(0.8 0.1 330)",
	"--chart-4": "oklch(0.87 0.09 150)",
	"--chart-5": "oklch(0.8 0.1 285)",
} as React.CSSProperties;
