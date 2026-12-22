---
name: slide-cn
description: >
  Build and edit Slide-CN presentations: slide decks written as React components
  (Deck, Slide, layouts, stats, charts, diagrams, terminals) installed through the
  shadcn registry. Use when asked for a presentation, slide deck, pitch deck or talk
  in a React or Next.js project, when adding or changing a slide, or when a file
  imports from `@/components/ui/slide-cn/`.
version: 1.0.0
---

# Slide-CN

Slide-CN is a presentation framework where a deck is a React page. Components are copied into the project by the shadcn CLI and live in `components/ui/slide-cn/`. They are styled with Tailwind v4 and the shadcn theme tokens.

## Reference files

Read the one that covers the components you are about to use. Each lists exact imports, parts, props and defaults.

- [reference/deck-and-layouts.md](reference/deck-and-layouts.md): `Deck`, `Slide`, `SlideFooter`, `useDeck`, `Step`, `useSlideSteps`, and the four layouts. Read it before writing any deck.
- [reference/content.md](reference/content.md): `Stat`, `Quote`, `Callout`, `Timeline`, `Agenda`, `LogoCloud`, `SlideImage`, `CodeBlock`, `Terminal`, `BrowserFrame`, `Reveal`, and shadcn `Card` on a slide. Read the section for each component you place.
- [reference/chart-diagram-whiteboard.md](reference/chart-diagram-whiteboard.md): `SlideChart`, `Diagram`, `Whiteboard`. Read it before using any of the three. They install separately and have sizing rules.
- [reference/backgrounds-and-themes.md](reference/backgrounds-and-themes.md): the seven backgrounds, how to layer them, and the three themes. Read it when a slide gets a background or the deck gets a colour scheme.

## Install

The project needs shadcn/ui set up (`components.json` exists). Look in `components/ui/slide-cn/` first and install only what is missing.

```bash
pnpm dlx shadcn@latest add @slide-cn/slide-cn-default
```

Use `npx shadcn@latest add`, `yarn dlx shadcn@latest add` or `bunx --bun shadcn@latest add` for other package managers. If the `@slide-cn/` prefix does not resolve, use the URL form: `https://slide-cn.com/r/<item>.json`.

| Item | What it adds |
| --- | --- |
| `slide-cn-default` | Deck, Slide, footer, Step, all four layouts, every content component in `reference/content.md`, the `LinearGradient`, `RadialGradient`, `MeshGradient` and `Noise` backgrounds, and shadcn `card` and `accordion` |
| `slide-chart` | `SlideChart`, plus shadcn `chart` (Recharts) |
| `diagram` | `Diagram`, plus `@xyflow/react` |
| `whiteboard` | `Whiteboard`, plus `@excalidraw/excalidraw` (about 1 MB gzipped, loaded on demand) |
| `aurora`, `pattern-grid`, `pattern-dots` | The `Aurora`, `GridPattern` and `DotPattern` backgrounds |
| `sky-theme`, `rose-theme`, `earth-theme` | A colour theme (CSS variables for light and dark) |

Other shadcn components (`avatar`, `badge`, `button`, `table`) install with `pnpm dlx shadcn@latest add <name>` and work on a slide unchanged.

## File layout

One route per deck. `page.tsx` owns `<Deck>` and every `<Slide>` (with its background and footer). Each slide's content is one component in its own file in `slides/`.

- Name the component after the slide's topic, with a `Slide` suffix: `IntroSlide`, `TractionSlide`. Avoid names the library exports (`TitleSlide`, `TerminalContent`, `QuoteContent`).
- A helper used by one slide stays un-exported in that slide's file.
- Anything two slides share (an agenda component, a data file) goes beside `slides/`, in `components/` or `data.ts`.

```
app/talk/
  page.tsx
  slides/
    intro.tsx
    traction.tsx
    architecture.tsx
```

```tsx
// app/talk/page.tsx
"use client";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { MeshGradient } from "@/components/ui/slide-cn/backgrounds/gradients/mesh";

import { IntroSlide } from "./slides/intro";
import { TractionSlide } from "./slides/traction";

export default function TalkPage() {
	return (
		<div className="fixed inset-0">
			<Deck aria-label="Product update">
				<Slide background={<MeshGradient />}>
					<IntroSlide />
				</Slide>
				<Slide>
					<TractionSlide />
				</Slide>
			</Deck>
		</div>
	);
}
```

```tsx
// app/talk/slides/intro.tsx
"use client";

import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideMeta,
	TitleSlideSubHeading,
} from "@/components/ui/slide-cn/title-slide";

export function IntroSlide() {
	return (
		<TitleSlide>
			<TitleSlideHeading>Product update</TitleSlideHeading>
			<TitleSlideSubHeading>What shipped, and what is next</TitleSlideSubHeading>
			<TitleSlideMeta>Q3 review</TitleSlideMeta>
		</TitleSlide>
	);
}
```

Start the file that renders `<Deck>` and every slide file with `"use client"`. Slides use hooks, event handlers and browser-only libraries, and the directive makes all of that legal. If the route needs `metadata`, move the deck into `deck.tsx` (a client file) and keep `page.tsx` as a server component that exports `metadata` and renders it.

## Deck and slide mechanics

- **`Deck` fills its parent** (`absolute inset-0`). Full screen: wrap it in `<div className="fixed inset-0">`. Embedded in a page: `<div className="relative h-96 w-full"><Deck keyboard="focus" className="h-96">...</Deck></div>`.
- **An embedded deck is small.** At `h-96` a slide has about 320px of height: room for a title, one stat row or a short code block. A slide laid out for full screen overflows there. Write padding that steps (`p-6 @3xl/slide:p-12`, never a bare `p-12`), put less on embedded slides, or give the deck more height (`h-[30rem]`).
- **`keyboard`**: `"window"` (default) listens for the arrow keys and Space page-wide, which is right for a full-screen deck. Use `"focus"` for an embedded deck so the page still scrolls with Space and the deck reacts only after it is clicked or tabbed into. `false` turns keys off.
- **Each direct child of `Deck` is one slide.** Arrays from `.map()` (with a `key`) are fine. A fragment holding several slides counts as one slide.
- **One slide is mounted at a time.** Mount-time animation (a `Terminal` typing, a `StatNumber` counting, a chart drawing) replays each time the slide is shown.
- **Presenting is built in** for a full-screen deck: `<Slide notes="...">` holds speaker notes, P opens the presenter view, F is full screen, `<Deck hash>` puts the slide in the URL, and `?print` lays the deck out for PDF. Use `<Deck hash>` on standalone decks. Details in `reference/deck-and-layouts.md`.
- **`Slide`** takes `background`, `footer`, `className` and `notes`. The footer (slide number and key hint) renders by default; pass `footer={null}` to remove it.
- **Navigation is built in**: arrow keys, Space, touch swipe, edge buttons and a first-load hint. Add none of it yourself.

### Steps

Steps make the next key reveal parts of a slide before it moves on. Going back hides them again. Arriving from the following slide shows them all.

```tsx
import { Step } from "@/components/ui/slide-cn/step";

<ul className="grid list-disc gap-4 pl-8">
	<li>Always visible</li>
	<Step asChild><li>Revealed on the first press</li></Step>
	<Step asChild><li>Revealed on the second press</li></Step>
</ul>
```

- `Step` renders a `div`; `asChild` puts the behaviour on its single child instead. A hidden step keeps its space, so the slide does not move.
- `useSlideSteps(count)` (from `slide`) is the hook underneath: it claims `count` steps and returns how many are revealed, `0` to `count`. Use it for a custom stepped component.
- `Diagram` builds up through the same mechanism when its nodes or edges have a `step`.
- Steps on one slide take their turns in the order they appear on it, whichever of the three mechanisms they come from.
- Steps run in tree order: a `Step` appears first, then any stepped content inside it (another `Step`, a stepped `Diagram`), then the next sibling. Prefer stepped things side by side; nest only when the wrapper should appear before its contents build.

Three things look similar and are not: `Step` follows the deck's next key, `Terminal` plays by itself when the slide appears, and `Reveal` opens only when clicked.

## Rules

1. **Flat named exports.** Every part is its own export: `TitleSlideHeading`, `HorizontalSplitLeft`, `TimelineItem`, `StatValue`. Import each part by name from the component's file. (Six older components, listed in deck-and-layouts, still accept `TitleSlide.Heading` style aliases. Leave them where you find them; write the flat names.)
2. **Size with the slide, not the window.** The slide content area is a container named `slide`. Write `@3xl/slide:grid-cols-3` where you would have written `md:grid-cols-3`, so the slide also works embedded. Widths: `@xl` 576px, `@2xl` 672px, `@3xl` 768px, `@5xl` 1024px, `@7xl` 1280px. A full-screen laptop slide is past `@7xl`.
3. **Container variants go on a descendant of `Slide`.** `Slide`'s own `className` lands on the container element, which cannot query itself: `<Slide className="@3xl/slide:p-12">` does nothing. Plain classes there (`className="p-8"`) work.
4. **Theme tokens for colour**: `bg-card`, `text-foreground`, `text-muted-foreground`, `border`, `bg-primary`, `text-primary`, `bg-muted`, `var(--chart-1)` to `var(--chart-5)`. They follow the theme and light and dark mode.
5. **Components fill the width they are given and have no outer margin.** Every root is already `w-full` (`Reveal` and `Step` are plain blocks). Position and size them from the parent with flex, grid, `gap` and padding, and narrow one with `mx-auto max-w-4xl` on the component itself, which works in any parent.
6. **A plain class overrides a built-in responsive size.** `className="text-7xl"` on `TitleSlideHeading`, or `className="text-xl"` on `Callout`, replaces the size at every slide width.

## Which component

| When you need | Use | Reference |
| --- | --- | --- |
| Opening, section break, closing | `TitleSlide` | deck-and-layouts |
| A heading with a body under it (most slides) | `HeaderWithContent` | deck-and-layouts |
| Two things side by side | `HorizontalSplit` | deck-and-layouts |
| Two stacked bands, such as a statement above a timeline | `VerticalSplit` | deck-and-layouts |
| Points that appear one at a time | `Step` | deck-and-layouts |
| One big number, or a row of KPIs | `Stat`, `StatGroup` | content |
| The shape of data over time or across groups | `SlideChart` | chart-diagram-whiteboard |
| A testimonial or pull quote | `Quote` | content |
| Customer, partner or tech-stack logos | `LogoCloud` | content |
| The outline of the talk, re-shown between sections | `Agenda` | content |
| A roadmap, history or process | `Timeline` | content |
| One message that must stand out | `Callout` | content |
| Source code | `CodeBlock` | content |
| A CLI session that types itself | `Terminal` | content |
| A screenshot, live component or iframe in browser chrome | `BrowserFrame` | content |
| A photo or screenshot with a caption | `SlideImage` | content |
| An answer hidden until clicked | `Reveal` | content |
| A group of short titled blocks | shadcn `Card` in a grid | content |
| Boxes and arrows, built up or traced step by step | `Diagram` | chart-diagram-whiteboard |
| A hand-drawn sketch, or drawing live in the talk | `Whiteboard` | chart-diagram-whiteboard |
| Something behind the slide | a background | backgrounds-and-themes |

## Design judgement

A slide is read from across a room in a few seconds. Left alone, the tendency is to fill it. Aim for less.

- **One idea per slide.** If the heading needs "and", make two slides. Slides are free.
- **Say the point in the heading.** "Enterprise caught up in Q4", not "Revenue by quarter".
- **Budget**: at most 5 bullets of about 8 words, 4 stats, 3 cards, 8 agenda items, 12 lines of code, 6 terminal lines, and a diagram 3 columns wide (4 is the limit, and small). Past that, split the slide.
- **Type that reads from the back.** On a full slide, body text is at least 28px (`text-3xl`), secondary text at least 20px (`text-xl`), and nothing that carries meaning is under 18px (`text-lg`). The components already do this. For your own text, step it with the slide: `text-xl @3xl/slide:text-2xl @5xl/slide:text-3xl` for body, `text-3xl @3xl/slide:text-4xl @5xl/slide:text-6xl` for a heading.
- **One component does the talking.** A chart plus a stat is a pair. A chart, a callout, a quote and a timeline is a wall.
- **Use steps when order matters**: an argument that builds, a diagram introduced layer by layer, a punchline. A slide the audience should take in at a glance gets no steps. Three or four steps a slide is plenty.
- **Give content room.** Pad the slide (`p-8 @3xl/slide:p-12` on your wrapper) and centre short content vertically (`flex flex-col justify-center`) so it does not cling to the top.
- **Backgrounds are quiet.** One background family for the whole deck, with a stronger one for title and section slides at most. Put text-heavy slides on a plain or near-plain background.
- **Data lives in typed constants** above the component (`const revenue = [...]`, `const nodes: DiagramNode[] = [...]`, a `const code` template string), and the JSX maps over it. The numbers are then easy to find and change.
- **Mark invented content.** When the user has not supplied real numbers, names, quotes or logos, use obviously fictional ones (Acme, Northwind, "Jane Doe"), put a `// Placeholder data: replace before presenting` comment on the constant, and say so in your reply. Made-up figures and testimonials are always labelled as such.

## Mistakes that break decks

- **`Deck` with no positioned, sized parent.** It is `absolute inset-0`. Without `fixed inset-0` or a `relative` box with a height around it, the deck covers the page or collapses.
- **`md:` and `lg:` breakpoints inside a slide.** They measure the window. Use `@.../slide:` variants.
- **A chart, diagram or filled frame in a parent with no height.** "Never taller than its parent" only holds when the parent has a height. `SlideChart`, `Terminal className="h-full"`, `BrowserFrame className="h-full"` and a `Diagram` that should fill all need a parent with a real height. Under a header that means `<HeaderWithContentContent className="min-h-0">`; in a flex column it means `min-h-0 flex-1` on the wrapper.
- **Parts outside their parent.** `Slide`, `SlideFooter` and `useDeck()` throw outside a `Deck`. `TerminalContent`, `TerminalCommand`, `TerminalOutput` and `TerminalReplay` throw outside a `Terminal`.
- **Importing `SlideChart`, `Diagram`, `Whiteboard`, `Aurora`, `GridPattern` or `DotPattern` without installing them.** They are not in the default preset.
- **Typing quote marks inside `QuoteContent`.** It adds them itself.
- **Raw palette colours** (`text-blue-500`, `bg-zinc-900`). They ignore the theme and often fail in one of the two modes.
- **Hand-built navigation, progress bars or key handlers.** The deck already has them, and a second key handler fights the first.
- **Fixed pixel sizes on content** (`w-[900px]`, `h-[500px]`). They overflow an embedded or mobile slide. Let components fill, and constrain with `max-w-*`.

## Before you finish

Run the project's typecheck. Then open the deck and press the right arrow through every slide and every step: check that nothing overflows the slide, no text is small, and the browser console is clean.
