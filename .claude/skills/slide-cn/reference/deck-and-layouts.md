# Deck, Slide, steps and layouts

All imports are from `@/components/ui/slide-cn/<file>`. Every part takes `className` and the props of the element it renders unless noted.

## Deck

```tsx
import { Deck, useDeck } from "@/components/ui/slide-cn/deck";
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `children` | nodes | | Each direct child is one slide |
| `keyboard` | `"window" \| "focus" \| false` | `"window"` | `"focus"` for a deck embedded in a page |
| `className` | string | | For an embedded deck, the height: `className="h-96"` |
| `showNavigationToast` | boolean | `true` | The "Use arrow keys to navigate" hint on first load. It hides after 3 seconds or on the first slide change |
| `navigationToastProps` | `{ duration?: number; desktopMessage?: string; mobileMessage?: string; dismissLabel?: string; className?: string }` | | `duration` is milliseconds, default `3000` |
| `slideNavProps` | `{ prevLabel?: ReactNode; nextLabel?: ReactNode; prevAriaLabel?: string; nextAriaLabel?: string }` | `"Prev"`, `"Next"` | Text of the edge buttons, for translation |
| `aria-label` | string | `"Slide deck"` | Name the talk |

`Deck` is `absolute inset-0`, so its parent decides its box:

```tsx
// Full screen
<div className="fixed inset-0">
	<Deck>...</Deck>
</div>

// Embedded in a longer page
<div className="relative h-96 w-full">
	<Deck keyboard="focus" className="h-96" showNavigationToast={false}>...</Deck>
</div>
```

Keys: right arrow and Space go forward, left arrow goes back. The deck ignores a key pressed inside an `input`, `textarea`, `select`, a `contenteditable` element or a slider, ignores Space on a button or link, and ignores keys held with Shift, Ctrl, Alt or Cmd. So forms and buttons on a slide work without extra code.

One deck per page region. Do not nest a `Deck` inside a `Deck`.

### Presenting: notes, presenter view, slide links, PDF

These work on a full-screen deck (`keyboard="window"`, the default), not on an embedded one.

- **Speaker notes**: `<Slide notes="What to say here">`. A string or JSX. Never drawn on the slide. Notes are read from the `<Slide>` elements passed directly to `<Deck>`, so keep `<Slide>` in the deck file.
- **Presenter view**: the P key opens a second window (the same URL with `?presenter`) showing the current slide, the next slide, the notes and a timer. The two windows stay on the same slide and step. State inside a slide (a clicked button, typed text) is not shared between them.
- **F** toggles full screen.
- **`<Deck hash>`** keeps the position in the URL: `#/3` is slide three, `#/3/2` its second step. Add it to a standalone deck. One deck per page.
- **PDF**: opening the URL with `?print` lays out every slide as a 1280 x 720 page with all steps revealed; the user prints that to PDF. In a still (a PDF page, the next-slide preview) `useDeck().static` is `true`: a custom component that animates in should render its final state when it is.

When the user asks for speaker notes, write them as `notes` on each slide: what to say, not what is on the slide.

### useDeck

`useDeck()` returns `{ index, total, step, stepCount, next, prev, goTo, setStep, static }`. It throws outside a `Deck`; `useOptionalDeck()` returns `null` there instead.

- `index` is zero-based; `total` is the number of slides.
- `goTo(n)` takes a zero-based slide index and lands with no steps revealed. `goTo(n, step)` lands on a step.
- `setStep(n)` jumps to a step on the current slide, for example from a button on the slide. Display the current step as `Math.min(step, stepCount)`.
- `next()` and `prev()` walk steps first, then slides, exactly like the keys.

```tsx
"use client";

import { useDeck } from "@/components/ui/slide-cn/deck";

export function BackToStart() {
	const deck = useDeck();
	return (
		<button type="button" onClick={() => deck.goTo(0)} className="text-xl underline">
			Back to the start ({deck.index + 1} of {deck.total})
		</button>
	);
}
```

## Slide

```tsx
import { Slide } from "@/components/ui/slide-cn/slide";
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `children` | nodes | | Any JSX. A layout is optional |
| `background` | node | none | Drawn behind the content, does not scroll, ignores the pointer |
| `footer` | node | `<SlideFooter />` | `null` removes it |
| `className` | string | | Applied to the content area. Plain classes only (`p-8`); `@.../slide:` variants do not work on this element |

`Slide` takes only these four props. It must be inside a `Deck`. It paints nothing of its own: with no `background`, the page's background colour shows through.

The content area is the `slide` container and fills the slide above the footer. A child with `h-full` gets that whole height. Content taller than the slide scrolls inside it, which on a projector means it is cut off: treat a scrolling slide as a slide with too much on it.

Touch: a horizontal swipe changes slide. Put `data-no-swipe` on anything inside a slide that needs its own horizontal drag (a carousel, a map).

A slide does not need a layout component. This is a complete slide:

```tsx
<Slide>
	<div className="grid h-full content-center gap-6 p-8 @3xl/slide:grid-cols-3 @3xl/slide:p-12">...</div>
</Slide>
```

## SlideFooter

```tsx
import { SlideFooter } from "@/components/ui/slide-cn/slide-footer";
```

`Slide` renders it by default: "Slide 3 / 12" on the left, arrow-key hint on the right. Pass your own only to change it.

| Prop | Type | Default |
| --- | --- | --- |
| `showProgress` | boolean | `true` |
| `showHint` | boolean | `true` |
| `showBranding` | boolean | `false`. Shows "Built with Slide-CN" in the middle column |
| `progressLabel` | string | `"Slide"`. Pass `""` for just "3 / 12" |
| `swipeLabel` | string | `"Swipe"`. The word shown in place of the key hint on small touch screens |

The footer text is 14px in a small embed and 18px on a full slide. A larger `text-*` class on `SlideFooter` wins at every width.

```tsx
<Slide footer={<SlideFooter showHint={false} progressLabel="" />}>...</Slide>
<Slide footer={null}>...</Slide>
```

A custom footer is any component; read the position with `useDeck()`.

## Step and useSlideSteps

```tsx
import { Step } from "@/components/ui/slide-cn/step";
import { useSlideSteps } from "@/components/ui/slide-cn/slide";
```

`Step` props: `asChild?: boolean` (default `false`), plus `div` props.

- Without `asChild` it wraps its children in a `div`. With `asChild` it must have exactly one element child and adds the behaviour to that element. Use `asChild` for `li`, table rows and grid cells, where an extra `div` would break the markup or the layout.
- A hidden step is invisible but keeps its space, cannot be focused, and is skipped by screen readers.
- Steps reveal in the order they appear on the slide. Outside a `Slide`, a step is always shown.
- The wrapping `div` stretches like any block, and what is inside keeps its own sizing.
- A step can wrap anything that is not itself stepped: a `Card`, a `Callout`, one pane of a split. A `Step` may also wrap stepped content (another `Step`, a `Diagram` with steps): the wrapper appears first, then the inner steps run.

```tsx
<HeaderWithContentContent className="grid content-center gap-6 @3xl/slide:grid-cols-3">
	<Card>...</Card>
	<Step asChild><Card>...</Card></Step>
	<Step asChild><Card>...</Card></Step>
</HeaderWithContentContent>
```

`useSlideSteps(count = 1)` claims `count` steps on the current slide and returns how many are revealed (`0` to `count`). Outside a `Slide`, and when the slide is reached by going back from the next one, it returns `count`.

```tsx
"use client";

import { useSlideSteps } from "@/components/ui/slide-cn/slide";

const stages = ["Draft", "Review", "Shipped"];

export function StageLabel() {
	const revealed = useSlideSteps(stages.length - 1); // 0, 1 or 2
	return <p className="text-6xl font-bold">{stages[revealed]}</p>;
}
```

## Layouts

A layout fills the area it is given (`h-full w-full`) and arranges its parts. Layouts nest: a split inside `HeaderWithContentContent`, a `VerticalSplit` inside a split pane.

### TitleSlide

```tsx
import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideSubHeading,
	TitleSlideMeta,
} from "@/components/ui/slide-cn/title-slide";
```

| Part | Element | Notes |
| --- | --- | --- |
| `TitleSlide` | `div` | Centres its children both ways, `gap-4 p-6 text-center` |
| `TitleSlideHeading` | `h1` | Bold, 36px stepping to 60px |
| `TitleSlideSubHeading` | `p` | Muted, 18px stepping to 28px |
| `TitleSlideMeta` | `p` | Muted, 14px stepping to 20px. Speaker, date, event |

All parts are optional and other elements can sit between them. Because it centres its children, give a wide child (a `LogoCloud`, a `StatGroup`) an explicit width: `className="w-full max-w-4xl"`. Left-align with `<TitleSlide className="items-start text-left">`. A full-screen title can take a bigger heading: `<TitleSlideHeading className="text-7xl">`.

### HeaderWithContent

```tsx
import {
	HeaderWithContent,
	HeaderWithContentHeader,
	HeaderWithContentContent,
} from "@/components/ui/slide-cn/header-with-content";
```

| Part | Element | Notes |
| --- | --- | --- |
| `HeaderWithContent` | `div` | Column with `gap-4` and padding of 16px, 32px from `@3xl` |
| `HeaderWithContentHeader` | `h1` | Bold, 24px stepping to 60px on a full slide |
| `HeaderWithContentContent` | `div` | `flex-1`: takes the height left under the header. Text inside is muted and 14px stepping to 28px |

The content area is a plain block. Give it the layout the slide needs with classes:

```tsx
<HeaderWithContentContent className="flex flex-col justify-center gap-8">...</HeaderWithContentContent>
<HeaderWithContentContent className="grid content-center gap-6 @3xl/slide:grid-cols-3">...</HeaderWithContentContent>
<HeaderWithContentContent className="min-h-0">{/* a chart, a filled terminal or frame */}</HeaderWithContentContent>
```

Add `min-h-0` whenever the child must fit the remaining height instead of growing past it.

For more breathing room on a full slide, raise the padding there only: `<HeaderWithContent className="@5xl/slide:p-12">`. A bare `p-12` also applies in a small embedded deck, where it squeezes the content out.

### HorizontalSplit

```tsx
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
```

| Part | Props | Notes |
| --- | --- | --- |
| `HorizontalSplit` | `ratio?: number` (default `0.5`) | Share of the width for the left pane, clamped to 0.2 to 0.8. Panes stack when the slide is narrower than `@xl` |
| `HorizontalSplitLeft`, `HorizontalSplitRight` | `div` props | Empty boxes that fill their cell |

The split and its panes have no padding, no gap and no alignment. Say all three:

```tsx
<HorizontalSplit ratio={0.45} className="gap-8 p-8 @3xl/slide:gap-12 @3xl/slide:p-12">
	<HorizontalSplitLeft className="flex flex-col justify-center gap-4">
		<h2 className="text-3xl font-bold @3xl/slide:text-4xl @5xl/slide:text-6xl">Ship faster</h2>
		<p className="text-xl text-muted-foreground @5xl/slide:text-3xl">Every slide is a component.</p>
	</HorizontalSplitLeft>
	<HorizontalSplitRight className="flex min-h-0 items-center">
		<CodeBlock code={code} language="tsx" />
	</HorizontalSplitRight>
</HorizontalSplit>
```

Put the text in the narrow side and the visual in the wide side (`ratio={0.4}` with text on the left).

### VerticalSplit

```tsx
import {
	VerticalSplit,
	VerticalSplitTop,
	VerticalSplitBottom,
} from "@/components/ui/slide-cn/vertical-split";
```

| Part | Props | Notes |
| --- | --- | --- |
| `VerticalSplit` | `ratio?: number` (default `0.5`) | Share of the height for the top pane, clamped to 0.2 to 0.8 |
| `VerticalSplitTop`, `VerticalSplitBottom` | `div` props | Empty boxes that fill their row |

Same as the horizontal split: no padding, gap or alignment of its own, and `gap-*` and `p-*` on the split work the same way. A pane whose content is taller than its share grows, so keep both short.

```tsx
<VerticalSplit ratio={0.4} className="p-8 @3xl/slide:p-12">
	<VerticalSplitTop className="flex flex-col justify-center gap-2">
		<h2 className="text-3xl font-bold @5xl/slide:text-6xl">Roadmap</h2>
	</VerticalSplitTop>
	<VerticalSplitBottom className="flex items-center">
		<Timeline>...</Timeline>
	</VerticalSplitBottom>
</VerticalSplit>
```

## Older API

Six components keep dot-notation aliases of their flat exports: `TitleSlide` (`.Heading`, `.SubHeading`, `.Meta`), `HeaderWithContent` (`.Header`, `.Content`), `HorizontalSplit` (`.Left`, `.Right`), `VerticalSplit` (`.Top`, `.Bottom`), `SlideImage` (`.Image`, `.Caption`) and `Timeline` (`.Item`). No other component has them. `SlideFooter`'s `showAdd` is the old name of `showBranding`.
