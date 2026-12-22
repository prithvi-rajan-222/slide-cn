import registry from "@/registry.json";

type Vars = Record<string, string>;

export type DeckTheme = {
	id: string;
	title: string;
	/** Registry item to install, when the theme ships with Slide-CN. */
	registryName?: string;
	shared: Vars;
	light: Vars;
	dark: Vars;
};

type RegistryTheme = {
	name: string;
	title: string;
	type: string;
	cssVars: { theme?: Vars; light?: Vars; dark?: Vars };
};

/** This deck's own look: neutral surfaces, one cobalt accent. Same shape as a registry theme. */
const cobalt: DeckTheme = {
	id: "cobalt",
	title: "Cobalt",
	shared: {
		"--slide-glow-opacity": "0.35",
		"--slide-noise-opacity": "0.04",
	},
	light: {
		"--background": "oklch(0.985 0.004 262)",
		"--background-2": "oklch(0.925 0.045 262)",
		"--background-3": "oklch(0.955 0.025 300)",
		"--foreground": "oklch(0.17 0.02 265)",
		"--card": "oklch(1 0 0)",
		"--card-foreground": "oklch(0.17 0.02 265)",
		"--popover": "oklch(1 0 0)",
		"--popover-foreground": "oklch(0.17 0.02 265)",
		"--primary": "oklch(0.48 0.22 264)",
		"--primary-foreground": "oklch(0.985 0 0)",
		"--secondary": "oklch(0.95 0.012 262)",
		"--secondary-foreground": "oklch(0.2 0.02 265)",
		"--muted": "oklch(0.95 0.012 262)",
		"--muted-foreground": "oklch(0.45 0.025 265)",
		"--accent": "oklch(0.93 0.03 262)",
		"--accent-foreground": "oklch(0.2 0.02 265)",
		"--border": "oklch(0.2 0.03 265 / 14%)",
		"--input": "oklch(0.2 0.03 265 / 18%)",
		"--ring": "oklch(0.48 0.22 264)",
		"--chart-1": "oklch(0.48 0.22 264)",
		"--chart-2": "oklch(0.6 0.13 185)",
		"--chart-3": "oklch(0.62 0.19 330)",
		"--chart-4": "oklch(0.7 0.15 70)",
		"--chart-5": "oklch(0.4 0.12 290)",
	},
	dark: {
		"--background": "oklch(0.165 0.02 265)",
		"--background-2": "oklch(0.26 0.085 265)",
		"--background-3": "oklch(0.2 0.05 305)",
		"--foreground": "oklch(0.97 0.005 265)",
		"--card": "oklch(0.21 0.026 265)",
		"--card-foreground": "oklch(0.97 0.005 265)",
		"--popover": "oklch(0.23 0.028 265)",
		"--popover-foreground": "oklch(0.97 0.005 265)",
		"--primary": "oklch(0.74 0.15 262)",
		"--primary-foreground": "oklch(0.16 0.03 265)",
		"--secondary": "oklch(0.27 0.03 265)",
		"--secondary-foreground": "oklch(0.97 0.005 265)",
		"--muted": "oklch(0.26 0.03 265)",
		"--muted-foreground": "oklch(0.76 0.025 265)",
		"--accent": "oklch(0.3 0.05 265)",
		"--accent-foreground": "oklch(0.97 0.005 265)",
		"--border": "oklch(0.97 0.01 265 / 14%)",
		"--input": "oklch(0.97 0.01 265 / 18%)",
		"--ring": "oklch(0.74 0.15 262)",
		"--chart-1": "oklch(0.74 0.15 262)",
		"--chart-2": "oklch(0.78 0.13 180)",
		"--chart-3": "oklch(0.76 0.15 335)",
		"--chart-4": "oklch(0.83 0.14 80)",
		"--chart-5": "oklch(0.7 0.13 295)",
	},
};

const fromRegistry: DeckTheme[] = (registry.items as RegistryTheme[])
	.filter((item) => item.type === "registry:theme")
	.map((item) => ({
		id: item.name.replace(/-theme$/, ""),
		title: item.title.replace(/ Theme$/, ""),
		registryName: item.name,
		shared: item.cssVars.theme ?? {},
		light: item.cssVars.light ?? {},
		dark: item.cssVars.dark ?? {},
	}));

export const THEMES: DeckTheme[] = [cobalt, ...fromRegistry];
export const DEFAULT_THEME = cobalt.id;

const declarations = (vars: Vars) =>
	Object.entries(vars)
		.map(([name, value]) => `${name}:${value}`)
		.join(";");

/**
 * Every theme as scoped CSS. An element with `data-deck-theme="sky"` gets that theme's
 * variables, in the light or dark set that matches the site. Plain CSS, so there is no
 * flash and nothing to hydrate. The last selector keeps a nested `.dark` island (a dark
 * Terminal on a light slide) on the theme instead of the site's neutral dark tokens.
 */
export const THEME_CSS = THEMES.map((theme) => {
	const scope = `[data-deck-theme="${theme.id}"]`;
	return [
		`${scope}{${declarations({ ...theme.shared, ...theme.light })}}`,
		`.dark ${scope},${scope} .dark{${declarations({ ...theme.shared, ...theme.dark })}}`,
	].join("\n");
}).join("\n");
