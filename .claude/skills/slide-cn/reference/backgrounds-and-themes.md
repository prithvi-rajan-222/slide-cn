# Backgrounds and themes

## Backgrounds

A background is a component passed to `<Slide background={...}>`. `Slide` places it behind the content, where it does not scroll and ignores the pointer.

```tsx
import { MeshGradient } from "@/components/ui/slide-cn/backgrounds/gradients/mesh";

<Slide background={<MeshGradient />}>...</Slide>
```

The install name, the import path and the export are all different. Imports are from `@/components/ui/slide-cn/backgrounds/<path>`.

| Export | Import path | Install item | In default preset | What it draws |
| --- | --- | --- | --- | --- |
| `LinearGradient` | `gradients/linear` | `gradient-linear` | yes | A diagonal gradient through the theme's three background colours |
| `RadialGradient` | `gradients/radial` | `gradient-radial` | yes | The same colours from the centre outward |
| `MeshGradient` | `gradients/mesh` | `gradient-mesh` | yes | Soft pools of the background colours with a glow of the primary colour |
| `Noise` | `noise` | `noise` | yes | Film grain. A layer for inside a gradient, not a background alone |
| `Aurora` | `aurora` | `aurora` | no | Slow drifting blurs. Animated; still under reduced motion |
| `GridPattern` | `patterns/grid` | `pattern-grid` | no | Thin grid lines, transparent in between |
| `DotPattern` | `patterns/dots` | `pattern-dots` | no | A field of dots, transparent in between |

Props: all seven take `className` and `style`. `GridPattern` and `DotPattern` also take `size?: number` (pixels between lines or dots; default `48` for the grid, `24` for dots) and `fade?: boolean` (default `true`; fades the pattern out towards the edges).

### Layering

The gradients, `Aurora` and the patterns draw their children on top of themselves, so backgrounds combine by nesting. Order: colour outside, pattern inside it, `Noise` last.

```tsx
import { LinearGradient } from "@/components/ui/slide-cn/backgrounds/gradients/linear";
import { Noise } from "@/components/ui/slide-cn/backgrounds/noise";
import { DotPattern } from "@/components/ui/slide-cn/backgrounds/patterns/dots";

<Slide
	background={
		<LinearGradient>
			<DotPattern />
			<Noise />
		</LinearGradient>
	}
>
	...
</Slide>
```

A pattern alone (`background={<GridPattern />}`) sits on the page's own background colour.

### Choosing

- Title and section slides can carry the strongest background (`MeshGradient`, `Aurora`, a gradient with a pattern).
- Slides with a chart, code, a diagram or a lot of text read best on no background, a `LinearGradient`, or a faint pattern.
- Pick one family for the deck. A different background on every slide looks like a template gallery.
- Animated backgrounds (`Aurora`) pull the eye. Keep them off slides the audience has to read.

### Outside a slide, and your own

A background fills its parent (`size-full`) and does not position itself. Behind other content outside a `Slide`, position it: `<RadialGradient className="absolute inset-0" />` in a `relative` parent.

Any component whose root is `size-full` can be a background:

```tsx
function Stripes() {
	return <div className="size-full bg-[repeating-linear-gradient(45deg,var(--muted)_0_12px,transparent_12px_24px)]" />;
}

<Slide background={<Stripes />}>...</Slide>
```

## Themes

The backgrounds are built from three colour tokens: `--background`, `--background-2` and `--background-3`, plus `--primary` for the glow. A theme defines them. Without a theme the second and third fall back to tints of `--primary` and `--muted`, so a gradient still renders, only quieter.

| Install item | Look |
| --- | --- |
| `sky-theme` | Cool blue and purple |
| `rose-theme` | Warm red and pink |
| `earth-theme` | Green and amber earth tones |

```bash
pnpm dlx shadcn@latest add @slide-cn/sky-theme
```

A theme is a set of CSS variables for light and dark mode: every shadcn colour token, the three background tokens, and five chart colours chosen to read on that theme. Installing one writes those variables into the project's global stylesheet, so it recolours the whole app, not only the deck. Ask the user before installing a theme into a project that has other pages.

Dark mode is the standard shadcn `dark` class on `<html>`. Components need no `dark:` classes when they use the tokens.

A deck can carry its own scheme, independent of the page: set the full set of colour tokens on the element that wraps the `Deck` (inline `style`, or a class that defines them) and give that element `bg-background text-foreground`. Every Slide-CN component follows the tokens in scope, including the success, warning and error colours of `Callout`, `StatDelta` and `TerminalOutput`, and `Whiteboard`, so a light deck stays light on a dark page. Do not write `dark:` classes inside such a deck: they follow the page's `dark` class, not the deck's tokens.

To change the gradient for one slide without a theme, set the tokens on the background:

```tsx
<LinearGradient
	style={{
		"--background-2": "oklch(0.37 0.08 250)",
		"--background-3": "oklch(0.36 0.08 210)",
	} as React.CSSProperties}
/>
```

For a new theme from the user's brand colours, use the `slide-cn-themes` skill if it is installed.
