# Content components

All of these are in `slide-cn-default`. Imports are from `@/components/ui/slide-cn/<file>`. Every part takes `className` and the props of the element it renders. Every component fills the width it is given, has no outer margin, and steps its type up with the slide, so on a full slide the defaults are already readable from the back of a room.

Sizes quoted as "on a full slide" are at `@5xl/slide` (1024px) and wider.

Contents: [Stat](#stat) · [Quote](#quote) · [Callout](#callout) · [Timeline](#timeline) · [Agenda](#agenda) · [LogoCloud](#logocloud) · [SlideImage](#slideimage) · [CodeBlock](#codeblock) · [Terminal](#terminal) · [BrowserFrame](#browserframe) · [Reveal](#reveal) · [Card](#card-shadcn)

## Stat

One number and what it means.

```tsx
import {
	Stat,
	StatLabel,
	StatValue,
	StatDescription,
	StatDelta,
	StatNumber,
	StatGroup,
} from "@/components/ui/slide-cn/stat";
```

| Part | Element | Props |
| --- | --- | --- |
| `Stat` | `dl` | `size?: "sm" \| "default" \| "lg" \| "xl"` (default `"default"`), `align?: "start" \| "center"` (default `"start"`) |
| `StatLabel` | `dt` | What the number is |
| `StatValue` | `dd` | The number. Any text, or a `StatNumber` |
| `StatDescription` | `dd` | Optional context line. Holds a `StatDelta` |
| `StatDelta` | `span` | `trend?: "up" \| "down" \| "neutral"` (default `"neutral"`) picks the arrow; neutral draws a dash. `tone?: "positive" \| "negative" \| "neutral"` picks the colour and defaults from the trend (up is positive) |
| `StatNumber` | `span` | `value: number` (required), `duration?: number` seconds (default `1.2`), `delay?: number` seconds (default `0`), `locale?: string` (default `"en-US"`), `format?: Intl.NumberFormatOptions`. Counts up when the slide appears. Takes no children |
| `StatGroup` | `div` | A grid of stats in equal columns that wrap by themselves |

- Write `StatLabel` before `StatValue` (valid `dl` markup). The value is still displayed above the label.
- Value size on a full slide: `sm` 48px, `default` 60px, `lg` 96px, `xl` 128px. Use `xl` for a slide that is only the number, `lg` for a headline number beside other content, the default for a row of three or four, `sm` inside cards.
- When a falling number is good news (latency, churn), set the tone yourself: `<StatDelta trend="down" tone="positive">`.
- Units go next to the number as text (`<StatNumber value={38} /> s` renders at the value's size), or through `format`.
- Label and description are 18px to 30px on a full slide depending on `size`; `sm` is 18px.

```tsx
<StatGroup>
	<Stat>
		<StatLabel>Annual recurring revenue</StatLabel>
		<StatValue>
			<StatNumber value={1200000} format={{ style: "currency", currency: "USD", notation: "compact" }} />
		</StatValue>
		<StatDescription>
			<StatDelta trend="up">38%</StatDelta> year on year
		</StatDescription>
	</Stat>
	<Stat>
		<StatLabel>Paying teams</StatLabel>
		<StatValue><StatNumber value={640} /></StatValue>
	</Stat>
	<Stat>
		<StatLabel>p95 latency</StatLabel>
		<StatValue><StatNumber value={84} /> ms</StatValue>
		<StatDescription>
			<StatDelta trend="down" tone="positive">41%</StatDelta> since March
		</StatDescription>
	</Stat>
</StatGroup>
```

A hero number: `<Stat size="xl" align="center">` inside a wrapper with `flex h-full items-center justify-center p-12`.

`StatGroup` works out its columns from its own width. For a fixed grid, set it with a slide variant: `<StatGroup className="@2xl/slide:grid-cols-2">`. Wrap each stat in a `Card` with `CardContent` for a grid of cards, and use `size="sm"` there.

## Quote

A testimonial or pull quote.

```tsx
import {
	Quote,
	QuoteMark,
	QuoteContent,
	QuoteAuthor,
	QuoteName,
	QuoteRole,
} from "@/components/ui/slide-cn/quote";
```

| Part | Element | Props |
| --- | --- | --- |
| `Quote` | `figure` | `size?: "sm" \| "default" \| "lg"` (default `"default"`), `align?: "start" \| "center"` (default `"start"`) |
| `QuoteMark` | `svg` | Optional. One large decorative mark above the text. When present, the inline marks turn off |
| `QuoteContent` | `blockquote` | The words, written without quote marks. Wraps at about 34 characters a line |
| `QuoteAuthor` | `figcaption` | Lays out an optional avatar, `QuoteName` and `QuoteRole` |
| `QuoteName`, `QuoteRole` | `div` | |

- Text size on a full slide: `sm` 20px, `default` 30px, `lg` 48px, and 60px once the slide is wider than 1280px (a full-screen laptop). Use `lg` when the quote is the whole slide, the default in half a split, `sm` in a card.
- For a face, put a shadcn `Avatar` (install `avatar`) as the first child of `QuoteAuthor`. The avatar is sized for you, beside the name and role, or above them when the quote is centred. Initials in an `AvatarFallback` stay at shadcn's 14px, so raise them: `<AvatarFallback className="text-lg">`.
- `QuoteMark` goes first, before `QuoteContent`.
- For a quote in another language, set `lang` on `Quote` and the marks follow it.

```tsx
<div className="flex h-full items-center justify-center p-12">
	<Quote size="lg" align="center">
		<QuoteContent>We rebuilt the whole sales deck in an afternoon.</QuoteContent>
		<QuoteAuthor>
			<QuoteName>Ada Park</QuoteName>
			<QuoteRole>Head of Sales, Northwind</QuoteRole>
		</QuoteAuthor>
	</Quote>
</div>
```

## Callout

A static highlighted box: a caveat, a takeaway, a warning.

```tsx
import { Callout, CalloutTitle, CalloutDescription } from "@/components/ui/slide-cn/callout";
```

| Part | Props |
| --- | --- |
| `Callout` | `variant?: "info" \| "success" \| "warning" \| "error"` (default `"info"`), `title?: ReactNode` (shorthand for a `CalloutTitle`), `icon?: ReactNode` (replaces the variant's icon; `null` removes it) |
| `CalloutTitle`, `CalloutDescription` | `div` props |

```tsx
<Callout variant="warning" title="Heads up">This action cannot be undone.</Callout>

<Callout variant="success">
	<CalloutTitle>Rollback is one command</CalloutTitle>
	<CalloutDescription>The previous build stays warm for 24 hours.</CalloutDescription>
</Callout>
```

Text is 24px on a full slide. A size class on `Callout` rescales text, padding and icon together. Constrain a lone callout with `max-w-3xl`. One per slide.

## Timeline

Ordered points joined by a line.

```tsx
import { Timeline, TimelineItem } from "@/components/ui/slide-cn/timeline";
```

| Part | Props |
| --- | --- |
| `Timeline` | `orientation?: "horizontal" \| "vertical"` (default `"horizontal"`), `align?: "left" \| "center"` (default `"left"`; vertical only, `"center"` alternates sides) |
| `TimelineItem` | `label?: ReactNode` (date or step name), `marker?: ReactNode` (an icon or number in place of the dot; it is put in a 36px circle and an icon is sized for you), `children` (the description) |

- A horizontal timeline stacks by itself when it is narrower than 576px.
- Horizontal suits 3 to 5 items with short text and belongs in a wide area (full width, or the bottom of a `VerticalSplit`). Use `orientation="vertical"` in half a `HorizontalSplit`.
- Items take nothing from the parent, so mapping over data is fine.
- Text is 20px on a full slide. A size class on `Timeline` replaces it.

```tsx
const milestones = [
	{ label: "Q1", text: "Prototype" },
	{ label: "Q2", text: "Private beta" },
	{ label: "Q3", text: "Launch" },
];

<Timeline>
	{milestones.map((m) => (
		<TimelineItem key={m.label} label={m.label}>{m.text}</TimelineItem>
	))}
</Timeline>
```

## Agenda

A numbered outline. Show it once near the start, and again between sections with the current one marked.

```tsx
import {
	Agenda,
	AgendaItem,
	AgendaItemTitle,
	AgendaItemDescription,
	AgendaItemMeta,
} from "@/components/ui/slide-cn/agenda";
```

| Part | Element | Props |
| --- | --- | --- |
| `Agenda` | `ol` | `size?: "sm" \| "default" \| "lg"` (default `"default"`) |
| `AgendaItem` | `li` | `state?: "done" \| "current" \| "upcoming"`, `slide?: number` |
| `AgendaItemTitle` | `div` | The name of the section. Put one in every item |
| `AgendaItemDescription` | `div` | Optional second line |
| `AgendaItemMeta` | `div` | Optional right-hand note, such as "5 min" |

- Items are numbered automatically. A `done` item shows a tick, the `current` one is filled.
- Leave `state` off every item for a plain outline.
- `slide` works with or without `state`. It is the zero-based index of the slide to jump to when the item is clicked (the same number `useDeck().goTo()` takes). Count from the `page.tsx` slide order, and update it when slides move.
- Title size on a full slide: `sm` 18px, `default` 28px, `lg` 36px. `lg` suits three to five items that own the slide; the default fits about eight under a header.

Define the sections once and reuse them for the outline and the section dividers:

```tsx
"use client";

import {
	Agenda,
	AgendaItem,
	AgendaItemMeta,
	AgendaItemTitle,
} from "@/components/ui/slide-cn/agenda";

const sections = [
	{ title: "The problem", slide: 2, time: "5 min" },
	{ title: "The approach", slide: 5, time: "10 min" },
	{ title: "Results", slide: 9, time: "5 min" },
];

export function TalkAgenda({ current }: { current?: number }) {
	return (
		<Agenda size="lg" className="mx-auto max-w-4xl">
			{sections.map((section, i) => (
				<AgendaItem
					key={section.title}
					slide={section.slide}
					state={current === undefined ? undefined : i < current ? "done" : i === current ? "current" : "upcoming"}
				>
					<AgendaItemTitle>{section.title}</AgendaItemTitle>
					<AgendaItemMeta>{section.time}</AgendaItemMeta>
				</AgendaItem>
			))}
		</Agenda>
	);
}
```

## LogoCloud

Logos fitted to one height, as a grid or a marquee.

```tsx
import {
	LogoCloud,
	LogoCloudTitle,
	LogoCloudList,
	LogoCloudMarquee,
	LogoCloudItem,
} from "@/components/ui/slide-cn/logo-cloud";
```

| Part | Element | Props |
| --- | --- | --- |
| `LogoCloud` | `div` | `tone?: "default" \| "mono"` (default `"default"`), `size?: "sm" \| "default" \| "lg"` (default `"default"`) |
| `LogoCloudTitle` | `p` | Optional line above, such as "Trusted by teams at" |
| `LogoCloudList` | `ul` | A wrapping grid, up to four columns |
| `LogoCloudMarquee` | `div` | A scrolling row. `duration?: number` seconds for one loop (default `30`) |
| `LogoCloudItem` | `li` | One logo: an inline `<svg>`, an `<img>`, or an icon followed by a name |

- Put `LogoCloudItem`s inside either a `LogoCloudList` or a `LogoCloudMarquee` (the marquee renders its own list around them).
- Logo height on a full slide: `sm` 32px, `default` 40px, `lg` 56px. An icon beside a name is fitted to that height and the name is sized from it.
- `tone="mono"` paints every logo in the text colour, which makes mismatched logos look like a set. Inline SVGs must draw with `currentColor`.
- Every `<img>` needs `alt` with the company name. Mark a decorative icon beside a written name `aria-hidden`.
- More than four columns: `<LogoCloudList className="[--logo-cloud-columns:6]">`.
- A marquee renders its children twice. Keep `id` attributes out of marquee items.
- With no real logo files, use an icon plus the name. Do not draw or guess a company's logo.

```tsx
import { Cloud, Database, Layers } from "lucide-react";

<LogoCloud tone="mono" size="lg">
	<LogoCloudTitle>Built on proven parts</LogoCloudTitle>
	<LogoCloudList>
		<LogoCloudItem><Database aria-hidden /> Postgres</LogoCloudItem>
		<LogoCloudItem><Layers aria-hidden /> Redis</LogoCloudItem>
		<LogoCloudItem><Cloud aria-hidden /> Workers</LogoCloudItem>
		<LogoCloudItem><img src="/logos/acme.svg" alt="Acme" /></LogoCloudItem>
	</LogoCloudList>
</LogoCloud>
```

## SlideImage

A framed image with an optional caption.

```tsx
import { SlideImage, SlideImageImage, SlideImageCaption } from "@/components/ui/slide-cn/slide-image";
```

| Part | Element | Props |
| --- | --- | --- |
| `SlideImage` | `figure` | |
| `SlideImageImage` | The frame: a `div` (where `className` lands) holding the `img` | Either `src: string` and `alt: string` (both required together), or `children` (your own image element) and no `src`. Also `aspectRatio?: number` (default `16 / 9`), `objectFit?: "contain" \| "cover" \| "fill" \| "none" \| "scale-down"` (default `"cover"`), `priority?: boolean` (default `false`; set it on the first slide), `fillContainer?: boolean` (default `false`) |
| `SlideImageCaption` | `figcaption` | |

- It renders a plain `<img>`, so `src` is a URL or a path under `public/`. To use `next/image`, pass it as the child: `<SlideImageImage><Image src={photo} alt="..." fill className="object-cover" /></SlideImageImage>`.
- By default the frame keeps `aspectRatio`. To fill the height of a pane instead, set `fillContainer` and stretch the figure: `<SlideImage className="h-full">` inside a pane with `flex`.
- Use `objectFit="contain"` for screenshots and diagrams that must not be cropped.

```tsx
<SlideImage className="mx-auto max-w-4xl">
	<SlideImageImage src="/talk/dashboard.png" alt="The dashboard after the redesign" />
	<SlideImageCaption>The dashboard after the redesign</SlideImageCaption>
</SlideImage>
```

## CodeBlock

Static, syntax-highlighted code.

```tsx
import { CodeBlock } from "@/components/ui/slide-cn/code-block";
```

| Prop | Type | Default |
| --- | --- | --- |
| `code` | `string` (required) | |
| `language` | `string` | `"javascript"` |
| `showLineNumbers` | `boolean` | `true` |
| `title` | `ReactNode` | none. A file name in a header bar |
| `highlightLines` | `(number \| [start, end])[]` | none. 1-based. Listed lines stay bright and the rest dim |

It takes no children. Declare the code as a template-string constant above the component.

```tsx
const code = `export function add(a: number, b: number) {
  return a + b;
}`;

<CodeBlock title="math.ts" language="typescript" code={code} highlightLines={[2]} />
```

- Text is 18px on a full slide, which suits about 12 lines. For a snippet of a few lines, enlarge it: `className="text-2xl"`.
- It is never taller than its parent. In a parent with a real height (a pane with `min-h-0`), long code scrolls inside the block.
- Use `highlightLines` to point at the lines you are talking about. To walk through code, show the same block on consecutive slides with different lines highlighted.

## Terminal

A terminal window that types its commands when the slide appears.

```tsx
import {
	Terminal,
	TerminalHeader,
	TerminalTitle,
	TerminalReplay,
	TerminalContent,
	TerminalCommand,
	TerminalOutput,
} from "@/components/ui/slide-cn/terminal";
```

| Part | Props |
| --- | --- |
| `Terminal` | `variant?: "default" \| "dark"` (default `"default"`; `"dark"` keeps the window dark on any deck, tinted from the deck's own `--background`), `animate?: boolean` (default `true`; `false` shows the finished session), `speed?: number` milliseconds per typed character (default `45`) |
| `TerminalHeader` | Optional title bar. Draws the three window dots itself |
| `TerminalTitle` | Text in the middle of the header |
| `TerminalReplay` | Optional replay button at the right of the header |
| `TerminalContent` | Required. Holds the commands and output |
| `TerminalCommand` | `prompt?: ReactNode` (default `"$"`), `delay?: number` milliseconds before typing starts (default `400`). Plain-text children are typed out |
| `TerminalOutput` | `variant?: "default" \| "success" \| "error"` (default `"default"`), `delay?: number` milliseconds before it appears (default `200`) |

- Commands and outputs play top to bottom, one after another. Each `TerminalOutput` is one beat, so several outputs appear in sequence.
- Lines that have not played yet keep their space, so the window does not grow.
- Write the command without the prompt. Output keeps line breaks: `<TerminalOutput>{"line one\nline two"}</TerminalOutput>`.
- The window is as tall as its content and never taller than its parent. For a long session, put `className="h-full"` on `Terminal` in a parent with a real height; the body then scrolls to follow the output.
- Text is 20px on a full slide (24px past 1280px). Keep a session to about six lines.
- `useTerminal()` (same file), called inside a `Terminal`, returns `{ replay, state }` where `state` is `"playing"` or `"done"`.

```tsx
<Terminal variant="dark" className="mx-auto max-w-4xl">
	<TerminalHeader>
		<TerminalTitle>zsh</TerminalTitle>
		<TerminalReplay />
	</TerminalHeader>
	<TerminalContent>
		<TerminalCommand>pnpm dlx shadcn@latest add @slide-cn/slide-cn-default</TerminalCommand>
		<TerminalOutput>Installing 24 components ...</TerminalOutput>
		<TerminalOutput variant="success">Done in 4.2s</TerminalOutput>
		<TerminalCommand>pnpm dev</TerminalCommand>
		<TerminalOutput>Ready on http://localhost:3000</TerminalOutput>
	</TerminalContent>
</Terminal>
```

## BrowserFrame

Browser chrome around a screenshot, a live React component or an `<iframe>`.

```tsx
import {
	BrowserFrame,
	BrowserFrameBar,
	BrowserFrameUrl,
	BrowserFrameContent,
} from "@/components/ui/slide-cn/browser-frame";
```

| Part | Props |
| --- | --- |
| `BrowserFrame` | `div` props |
| `BrowserFrameBar` | The top bar. Draws the three window dots itself |
| `BrowserFrameUrl` | The address pill, inside the bar. `truncate?: "end" \| "start"` (default `"end"`) picks which end of a long address is cut; use `"start"` when the query string must stay visible |
| `BrowserFrameContent` | `ratio?: number`, width divided by height of the page area, such as `16 / 9` |

Size it one of two ways, not both:

- **Fixed shape**: pass `ratio` to `BrowserFrameContent`. The frame is as tall as its width needs. Good for screenshots.
- **Fill the space**: put `className="h-full"` on `BrowserFrame` in a parent with a real height. The page area takes what is left and scrolls. Good for live components and iframes.

A direct `<img>`, `<video>` or `<iframe>` child fills the page area with no extra classes. Give an iframe a `title`. In a Next.js project the raw `<img>` triggers the `@next/next/no-img-element` lint warning; that is expected here (and in `LogoCloudItem`), so silence it with an `eslint-disable-next-line` comment.

A `ratio` frame is as tall as its width demands, so cap the width (`max-w-4xl` under a slide header) or it can run past the bottom of the slide. In fill mode `BrowserFrameContent` is a block with a real height, so layout classes on it (`flex flex-col justify-center p-8`) are safe. Anything else is ordinary children, so a working component can run inside the frame; pad it yourself.

```tsx
<BrowserFrame className="mx-auto max-w-5xl">
	<BrowserFrameBar>
		<BrowserFrameUrl>app.acme.dev/dashboard</BrowserFrameUrl>
	</BrowserFrameBar>
	<BrowserFrameContent ratio={16 / 9}>
		<img src="/talk/dashboard.png" alt="The dashboard" />
	</BrowserFrameContent>
</BrowserFrame>

<HeaderWithContentContent className="min-h-0">
	<BrowserFrame className="h-full">
		<BrowserFrameBar>
			<BrowserFrameUrl>localhost:3000</BrowserFrameUrl>
		</BrowserFrameBar>
		<BrowserFrameContent className="p-8">
			<LiveCounter />
		</BrowserFrameContent>
	</BrowserFrame>
</HeaderWithContentContent>
```

## Reveal

Hides its children behind a cover until the cover is clicked, then flips it away. It does not follow the deck's next key and does not close again. For points that appear as you press next, use `Step`.

```tsx
import { Reveal } from "@/components/ui/slide-cn/reveal";
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `ReactNode` | `"Click to reveal"`. The text on the cover |
| `defaultRevealed` | `boolean` | `false` |
| `onReveal` | `() => void` | Called once when it opens |

The cover is exactly the size of the content it hides, and the content can be any block: a `Card`, a `Stat`, an image. Lay several out with a grid on the parent. Good for a quiz, a guess-the-number or a before-and-after.

```tsx
<HeaderWithContentContent className="grid content-center gap-6 @3xl/slide:grid-cols-3">
	<Reveal label="Fastest">
		<Card>
			<CardHeader>
				<CardTitle className="text-2xl @5xl/slide:text-3xl">Rust</CardTitle>
			</CardHeader>
		</Card>
	</Reveal>
	{/* two more */}
</HeaderWithContentContent>
```

## Card (shadcn)

Slide-CN does not wrap shadcn's `Card`. Use it directly for a few short titled blocks in a grid.

```tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
```

Card text is sized for an app, not a slide: the title has no size of its own (it inherits, usually 16px) and the description is fixed at 14px. On a slide, set both:

```tsx
<div className="grid gap-6 @3xl/slide:grid-cols-3">
	<Card>
		<CardHeader>
			<CardTitle className="text-2xl @5xl/slide:text-3xl">Build</CardTitle>
			<CardDescription className="text-lg @5xl/slide:text-xl">Six weeks, full control</CardDescription>
		</CardHeader>
	</Card>
	{/* two more */}
</div>
```

Slide-CN components placed inside a card (`Stat size="sm"`, `Quote size="sm"`, `LogoCloud size="sm"`) go in `CardContent`.

The preset also installs shadcn's `accordion`. It is shadcn's own component with its own API; read `components/ui/accordion.tsx` before using it.
