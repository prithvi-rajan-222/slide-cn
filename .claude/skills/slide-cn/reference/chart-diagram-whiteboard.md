# SlideChart, Diagram, Whiteboard

None of the three is in `slide-cn-default`. Each wraps a library and installs separately:

```bash
pnpm dlx shadcn@latest add @slide-cn/slide-chart   # shadcn chart + recharts
pnpm dlx shadcn@latest add @slide-cn/diagram       # @xyflow/react
pnpm dlx shadcn@latest add @slide-cn/whiteboard    # @excalidraw/excalidraw
```

Files that use them start with `"use client"`.

Which one: a **chart** shows the shape of numbers. A **diagram** shows boxes and arrows in the deck's theme and can build up step by step. A **whiteboard** shows a hand-drawn Excalidraw sketch, or lets the presenter draw live. When one number tells the story, use a `Stat` and no chart.

## SlideChart

A frame that puts a shadcn chart on a slide. It draws nothing itself: you write Recharts inside `SlideChartContent`, exactly as inside shadcn's `ChartContainer`. The frame makes the plot fill the space it is given, scales ticks, legend and tooltip with the slide, and adds a title and a source line.

```tsx
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from "@/components/ui/chart";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartDescription,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";

// Placeholder data: replace before presenting
const revenue = [
	{ quarter: "Q1", selfServe: 120, enterprise: 80 },
	{ quarter: "Q2", selfServe: 180, enterprise: 110 },
	{ quarter: "Q3", selfServe: 240, enterprise: 190 },
	{ quarter: "Q4", selfServe: 310, enterprise: 280 },
];

const revenueConfig = {
	selfServe: { label: "Self-serve", color: "var(--chart-1)" },
	enterprise: { label: "Enterprise", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function RevenueChart() {
	return (
		<SlideChart>
			<SlideChartHeader>
				<SlideChartTitle>Enterprise nearly caught self-serve in Q4</SlideChartTitle>
				<SlideChartDescription>New revenue by quarter, $k</SlideChartDescription>
			</SlideChartHeader>
			<SlideChartContent config={revenueConfig}>
				<BarChart accessibilityLayer data={revenue}>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="quarter" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis tickLine={false} axisLine={false} width="auto" />
					<ChartTooltip cursor={false} content={<ChartTooltipContent />} />
					<ChartLegend itemSorter={null} content={<ChartLegendContent />} />
					<Bar dataKey="selfServe" fill="var(--color-selfServe)" radius={4} />
					<Bar dataKey="enterprise" fill="var(--color-enterprise)" radius={4} />
				</BarChart>
			</SlideChartContent>
			<SlideChartCaption>Source: billing data, FY25</SlideChartCaption>
		</SlideChart>
	);
}
```

| Part | Element | Notes |
| --- | --- | --- |
| `SlideChart` | `figure` | `h-full`: takes its parent's height. Named by its title for screen readers; with no title, pass `aria-label` |
| `SlideChartHeader` | `div` | Optional wrapper for title and description |
| `SlideChartTitle` | `div` | The claim the chart makes, as a sentence |
| `SlideChartDescription` | `div` | What is plotted, and the unit |
| `SlideChartContent` | shadcn `ChartContainer` | `config: ChartConfig` (required). Its one child is a Recharts chart (`BarChart`, `LineChart`, `AreaChart`, `PieChart`) |
| `SlideChartCaption` | `figcaption` | The source |

Only `SlideChartContent` is required inside `SlideChart`.

### Config and colours

`ChartConfig` maps each series key to `{ label, color }`. Inside the chart the colour is then `var(--color-<key>)`. Use `var(--chart-1)` to `var(--chart-5)` in order; they follow the theme. Five series is the ceiling.

`var(--chart-muted)` is defined inside `SlideChartContent`: a quiet grey for everything you are not talking about. A slide chart makes one point, so colour the one bar or line that matters and mute the rest:

```tsx
const rows = regions.map((row) => ({
	...row,
	fill: row.region === "APAC" ? "var(--color-growth)" : "var(--chart-muted)",
}));

<BarChart accessibilityLayer data={rows}>
	<XAxis dataKey="region" tickLine={false} axisLine={false} tickMargin={8} />
	<Bar dataKey="growth" radius={4} />
</BarChart>
```

### Props to copy into every slide chart

- `accessibilityLayer` on the chart.
- `width="auto"` on `YAxis`, so the axis grows with the larger type instead of clipping labels.
- `itemSorter={null}` on `ChartLegend`, so the legend keeps the order you declared.
- `strokeWidth={3}` or more on `Line` and `Area`, and `dot={false}`. Thin lines vanish on a projector.
- For a pie or donut, radii as percentages (`innerRadius="58%"`, `outerRadius="90%"`), each data row carrying its own `fill`, and `nameKey` on `Pie`, `ChartTooltipContent` and `ChartLegendContent`.
- A single series needs no legend.
- Text you add inside the plot is sized in `em` (`className="fill-foreground text-[1.2em]"`) so it follows the chart's scale.

### Sizing

A chart has no height of its own. `SlideChart` takes the full height of its parent, and the plot takes what the title and caption leave. With no height to take, the plot falls back to 16:9 and usually overflows the slide. So always give it a parent with a real height:

```tsx
// Full slide
<Slide>
	<div className="h-full w-full p-8 @3xl/slide:p-12">
		<RevenueChart />
	</div>
</Slide>

// Under a slide header: min-h-0 lets the chart shrink to fit
<HeaderWithContentContent className="min-h-0">
	<RevenueChart />
</HeaderWithContentContent>

// Beside a headline number
<HorizontalSplit ratio={0.35} className="gap-8 p-8 @3xl/slide:p-12">
	<HorizontalSplitLeft className="flex flex-col justify-center">
		<Stat size="lg">...</Stat>
	</HorizontalSplitLeft>
	<HorizontalSplitRight className="min-h-0">
		<RevenueChart />
	</HorizontalSplitRight>
</HorizontalSplit>
```

Under a `HeaderWithContentHeader`, drop the chart's own `SlideChartTitle` or the slide's header: one headline per slide.

Recharts animates on mount, so the chart draws each time the slide appears.

## Diagram

Boxes and arrows declared as data. It lays the nodes out on a grid, scales the drawing to the space it has, takes its colours from the theme, and is a picture: nothing is draggable or focusable.

```tsx
"use client";

import { Database, MonitorSmartphone, Server, Zap } from "lucide-react";

import { Diagram, type DiagramEdge, type DiagramNode } from "@/components/ui/slide-cn/diagram";

const nodes: DiagramNode[] = [
	{ id: "client", title: "Web app", description: "Next.js", icon: <MonitorSmartphone /> },
	{ id: "api", title: "API", description: "12 pods", icon: <Server />, variant: "primary", step: 1 },
	{ id: "db", title: "Postgres", description: "Primary", icon: <Database />, step: 2 },
	{ id: "cache", title: "Cache", description: "Redis", icon: <Zap />, step: 3 },
];

const edges: DiagramEdge[] = [
	{ from: "client", to: "api", label: "HTTPS" },
	{ from: "api", to: "db", label: "SQL" },
	{ from: "api", to: "cache", animated: true },
];

export function ArchitectureDiagram() {
	return <Diagram aria-label="Web app calls the API, which reads Postgres and a cache" nodes={nodes} edges={edges} />;
}
```

### Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `nodes` | `DiagramNode[]` (required) | | |
| `edges` | `DiagramEdge[]` | none | |
| `orientation` | `"horizontal" \| "vertical"` | automatic | Left to right, turning top to bottom by itself when that draws larger (a narrow pane) |
| `stepMode` | `"build" \| "spotlight"` | `"build"` | See Steps below |
| `step` | `number` | | Set it only to drive the step from your own state. The diagram then takes no part in the deck's steps |
| `interactive` | `boolean` | `false` | Lets the presenter pan and zoom |
| `aria-label` | string | | Always give one. Say what the diagram shows |

`DiagramNode`:

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `string` (required) | Unique |
| `title` | `ReactNode` (required) | One to three words |
| `description` | `ReactNode` | A couple of words under the title |
| `icon` | `ReactNode` | Any element, usually a lucide icon. Sized and coloured by the node |
| `variant` | `"default" \| "primary" \| "muted"` | `"primary"` for the box the slide is about, `"muted"` (dashed) for things outside the system |
| `column` | `number` | Position along the flow. Worked out from the edges when omitted |
| `row` | `number` | Position across the flow. Defaults to declaration order within the column. Halves are allowed |
| `step` | `number` | When it appears or is highlighted |

`DiagramEdge`:

| Field | Type | Notes |
| --- | --- | --- |
| `from`, `to` | `string` (required) | Node ids |
| `label` | `string` | A short chip on the arrow |
| `animated` | `boolean` | Moving dashes, for data that flows |
| `dashed` | `boolean` | |
| `bidirectional` | `boolean` | Arrowheads at both ends |
| `step` | `number` | |

Layout is automatic: a node sits one column after the furthest node that points at it, and nodes sharing a column stack in the order listed. An edge that would cross a node routes around it, and a loop is drawn as a line with one return edge. Set `column` and `row` only when the automatic layout is not what you want.

### Steps

The deck's next key walks a diagram's steps before changing slide. No extra component is needed.

- **`stepMode="build"`** (default): put `step` on nodes. Nodes without one are there from the start; each press adds the nodes with the next step number. An edge appears with the later of its two nodes, unless it has its own `step`.
- **`stepMode="spotlight"`**: everything is visible. Put `step` on edges; at each press that edge and the two nodes it joins light up and the rest dims. Use it to trace a request hop by hop. A node can also carry a `step` to be lit on its own.

Step numbers only need to be in order: 1 and 3 is two presses. Items that share a number appear, or light up, together. In spotlight mode everything is at full strength before the first press, and an edge with no `step` simply dims during the walk.

```tsx
const traceEdges: DiagramEdge[] = [
	{ from: "client", to: "api", label: "1. request", step: 1 },
	{ from: "api", to: "cache", label: "2. miss", step: 2 },
	{ from: "api", to: "db", label: "3. query", step: 3 },
];

<Diagram stepMode="spotlight" aria-label="A request, hop by hop" nodes={nodes} edges={traceEdges} />
```

### Limits and sizing

- **At most 4 columns by 4 rows** on a full slide, and 2 columns in half a split. Past that the text is too small and a warning is logged in development. Split a larger system across slides.
- **Aim for 4 columns or fewer.** The drawing is scaled to fit, up to twice its base size. A wide, shallow graph (one or two rows) is drawn as cards when the slide has height to spare: icon above the text, about 24px titles and 21px descriptions at 4 columns on a 1280px slide. With 3 or 4 rows at 4 columns it stays in rows and the text is just under the floor on a 1280x720 slide (19px to 20px titles, 17px to 18px descriptions), so prefer one or two rows. Give every node an `icon` and a `description` so the cards have something to fill them. Keep edge labels to a word or two: the gap between two columns grows to fit its longest label, which shrinks everything else.
- Define `nodes` and `edges` as constants outside the component. Inline arrays make it lay out again on every render.
- The canvas is transparent, so a diagram sits on any slide background.
- A second node with an id already used, and an edge naming an id that does not exist, are dropped with a console warning.
- The diagram is as wide as its parent, takes its height from the shape of the graph, and never grows taller than its parent. Centre it in the space under a heading:

```tsx
<HeaderWithContent>
	<HeaderWithContentHeader>How a request is served</HeaderWithContentHeader>
	<HeaderWithContentContent className="flex min-h-0 items-center">
		<ArchitectureDiagram />
	</HeaderWithContentContent>
</HeaderWithContent>
```

To make it fill a region, give it a height: `className="h-full"`.

## Whiteboard

An Excalidraw drawing on a slide, in one of two modes.

```tsx
import { Whiteboard, preloadWhiteboard, type WhiteboardScene } from "@/components/ui/slide-cn/whiteboard";
```

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `scene` | `WhiteboardScene` | | The parsed JSON of an `.excalidraw` file: `{ elements, appState?, files? }` |
| `live` | `boolean` | `false` | Mount the Excalidraw editor so the presenter can draw |
| `name` | `string` | | Live mode. Keeps the drawing in memory under this name, so leaving the slide and coming back does not wipe it. Use a different name per whiteboard |
| `theme` | `"light" \| "dark"` | the deck's scheme | Read from the tokens in scope: dark when `--background` is darker than `--foreground`. Only set it to override |
| `onSceneChange` | `(scene: WhiteboardScene) => void` | | Live mode. Called on every change; debounce before saving |
| `aria-label` | string | | Say what the drawing shows |

**Static** (no `live`): shows `scene` as a sharp SVG with no background, following the deck's light or dark scheme. It captures no keys.

**Live**: the real editor. While the presenter is drawing, the arrow keys and Space belong to Excalidraw. Esc (with no tool or menu open) or the "Done drawing" button under the board hands the keys back to the deck.

### Getting a scene

The user draws on excalidraw.com, saves to disk, and puts the file next to the deck with a `.json` extension:

```tsx
import scene from "./request-flow.excalidraw.json";

<Whiteboard scene={scene} aria-label="Request flow: browser, API, then cache and database" />
```

When there is no file, a simple scene can be written by hand. This minimal shape renders: every element needs `id`, `type`, `x`, `y`, `width` and `height`; a `text` element also needs `text` and `fontSize`; an `arrow` also needs `points` (relative to its `x`, `y`). `fontFamily: 5` is Excalidraw's hand-drawn font.

```tsx
const scene: WhiteboardScene = {
	elements: [
		{ id: "a", type: "rectangle", x: 0, y: 0, width: 200, height: 90, backgroundColor: "#a5d8ff" },
		{ id: "b", type: "rectangle", x: 340, y: 0, width: 200, height: 90, backgroundColor: "#b2f2bb" },
		{ id: "ab", type: "arrow", x: 200, y: 45, width: 140, height: 0, points: [[0, 0], [140, 0]] },
		{ id: "ta", type: "text", x: 55, y: 30, width: 90, height: 30, text: "Browser", fontSize: 24, fontFamily: 5 },
		{ id: "tb", type: "text", x: 420, y: 30, width: 40, height: 30, text: "API", fontSize: 24, fontFamily: 5 },
	],
};
```

Text is not centred in a box for you, so place it by its own `x` and `y`. Colours in a scene are Excalidraw's own hex values, not theme tokens; strokes and text default to dark and the whole drawing is inverted for dark mode. Keep hand-written scenes to a few shapes. For anything structured, a `Diagram` is the better tool, and a live whiteboard needs no scene at all.

### Sizing

- Static: as wide as its parent, with the shape of the drawing, never taller than its parent. To fill a region, `className="h-full"` in a parent with a real height.
- Live: 16:9 by default. To fill a region, `className="aspect-auto h-full"` or `className="aspect-auto flex-1"` in a flex column. The editor needs room: give it at least 730px by 500px.

```tsx
// A sketch under a heading
<HeaderWithContentContent className="flex min-h-0 items-center justify-center">
	<Whiteboard scene={scene} aria-label="Browser calls the API" className="h-full" />
</HeaderWithContentContent>

// A full-slide board to draw on
<Slide footer={null}>
	<Whiteboard live name="board" className="aspect-auto h-full rounded-none border-0" aria-label="Whiteboard" />
</Slide>
```

### Before a talk

Excalidraw is downloaded the first time a whiteboard is shown, so the slide waits. Start the download when the deck opens:

```tsx
// page.tsx
"use client";

import * as React from "react";

import { preloadWhiteboard } from "@/components/ui/slide-cn/whiteboard";

export default function TalkPage() {
	React.useEffect(() => preloadWhiteboard(), []);
	return (/* the deck */);
}
```

Text in a scene uses Excalidraw's fonts, which load from a CDN. Tell the user about this if the talk may be given offline.
