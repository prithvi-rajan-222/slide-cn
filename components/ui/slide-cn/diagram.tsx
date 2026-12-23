"use client";

import * as React from "react";
// Imported statically on purpose: about 51 KB gzip, and it lets the server render the
// figure, its label, its size and the node text instead of an empty box.
import {
	BaseEdge,
	Handle,
	MarkerType,
	Position,
	ReactFlow,
	type Edge,
	type EdgeProps,
	type Node,
	type NodeProps,
	type ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { useSlideSteps } from "@/components/ui/slide-cn/slide";

/**
 * Diagram
 *
 * Architecture diagrams declared as data: boxes (`nodes`) and arrows (`edges`).
 * A thin adapter over React Flow (`@xyflow/react`) that:
 * - lays nodes out on a column/row grid, so there is no pixel maths. Columns are
 *   worked out from the edges when you leave them off
 * - scales the diagram to fill the space the slide gives it, and refits on resize
 * - takes every colour from the theme tokens
 * - is a picture by default: nothing can be dragged, selected or focused
 * - builds up, or walks through, step by step with the deck's own next / previous keys
 *
 * - uses the height it has: a wide, shallow graph (a pipeline of four boxes) switches
 *   to taller cards with larger type instead of sitting in a thin band
 *
 * Size limit: text stays readable from the back of a room up to 4 columns by 4 rows
 * on a full slide (2 columns in half a split). Past that it warns in development.
 *
 * It does not wrap React Flow's API. For draggable editors, custom node types or
 * minimaps, use `<ReactFlow>` directly.
 *
 * Usage:
 * ```tsx
 * <Diagram
 * 	aria-label="Web app calls the API, which reads from Postgres"
 * 	nodes={[
 * 		{ id: "web", title: "Web app" },
 * 		{ id: "api", title: "API" },
 * 		{ id: "db", title: "Postgres" },
 * 	]}
 * 	edges={[
 * 		{ from: "web", to: "api" },
 * 		{ from: "api", to: "db" },
 * 	]}
 * />
 * ```
 */

type DiagramNode = {
	id: string;
	title: React.ReactNode;
	description?: React.ReactNode;
	/** Any element, usually an icon. Sized and tinted by the node. */
	icon?: React.ReactNode;
	/** Position along the direction of flow. Worked out from the edges when omitted. */
	column?: number;
	/** Position across the flow. Defaults to declaration order within the column. Halves are fine. */
	row?: number;
	/** The step at which this node appears (`stepMode="build"`) or is highlighted (`stepMode="spotlight"`). */
	step?: number;
	variant?: VariantProps<typeof diagramNodeVariants>["variant"];
};

type DiagramEdge = {
	from: string;
	to: string;
	label?: string;
	/** Moving dashes, for data that flows. */
	animated?: boolean;
	dashed?: boolean;
	/** Draw arrowheads at both ends. */
	bidirectional?: boolean;
	/** See `DiagramNode.step`. In build mode an edge appears with the later of its two nodes by default. */
	step?: number;
};

type DiagramProps = Omit<React.ComponentProps<"div">, "children"> & {
	nodes: DiagramNode[];
	edges?: DiagramEdge[];
	/** Direction of flow. By default it runs left to right and turns top to bottom when that reads larger. */
	orientation?: "horizontal" | "vertical";
	/**
	 * "build": nodes and edges appear at their `step`.
	 * "spotlight": everything is visible and each step highlights its nodes and edges.
	 */
	stepMode?: "build" | "spotlight";
	/**
	 * Drive the step yourself. Leave it off and the deck does it: the next and previous
	 * keys walk through the diagram's steps before changing slide.
	 */
	step?: number;
	/** Let the presenter pan and zoom, for a system map too big to read at once. */
	interactive?: boolean;
};

// Flow units. At zoom 1 a title is 20px and a description or label 18px, and four
// columns are about as wide as a full slide, so smaller diagrams zoom in past that.
const NODE_WIDTH = 228;
const NODE_HEIGHT = 80;
// The space between two columns is what the arrow needs, or what its label needs.
const COLUMN_SPACE = 84;
const COLUMN_SPACE_MAX = 240;
const ROW_SPACE = 44;
// A graph that is much wider than it is tall would leave most of the slide empty. When
// there is height to spare its nodes become cards: icon above the text, larger type.
// Width stays the same, so the zoom does too and the type gains a fifth.
const CARD = { title: 24, description: 21, label: 21, icon: 48, padding: 18, gap: 12 };
const CARD_FILL = 0.85;
const CARD_MAX_ZOOM = 1.5;
const VERTICAL_COLUMN_GAP = NODE_HEIGHT + 84;
const VERTICAL_ROW_GAP = NODE_WIDTH + 28;
// Skip and back edges travel in a lane outside the rows they would otherwise cross.
const LANE_GAP = 40;
const LANE_STEP = 18;
const MARGIN = 10;
const MAX_ZOOM = 2;
const MAX_COLUMNS = 4;
const MAX_ROWS = 4;
const ATTRIBUTION_ROOM = 20;
const NODE_ORIGIN: [number, number] = [0.5, 0.5];
// React Flow asks projects without a Pro subscription to keep its attribution, so it stays.
const PRO_OPTIONS = { hideAttribution: false };
const DEV = process.env.NODE_ENV !== "production";

type ItemState = "hidden" | "dim" | "shown" | "active";

type FlowNode = Node<
	{ node: DiagramNode; state: ItemState; card: boolean; minHeight?: number },
	"diagram"
>;
type LaneEdge = Edge<{ lane: number; vertical: boolean }, "lane">;

const diagramNodeVariants = cva(
	"group/diagram-node flex w-[228px] items-center gap-3 rounded-xl border px-4 py-3.5 text-left shadow-sm data-[density=card]:flex-col data-[density=card]:items-start data-[density=card]:justify-center data-[density=card]:p-[18px] transition-[opacity,visibility,box-shadow,border-color] duration-500 motion-reduce:transition-none data-[state=active]:border-primary data-[state=active]:ring-[3px] data-[state=active]:ring-primary/40 data-[state=dim]:opacity-35 data-[state=hidden]:invisible data-[state=hidden]:opacity-0",
	{
		variants: {
			variant: {
				default: "bg-card text-card-foreground",
				primary: "border-primary bg-primary text-primary-foreground",
				muted: "border-dashed bg-muted text-muted-foreground shadow-none",
			},
		},
		defaultVariants: { variant: "default" },
	},
);

const HANDLE_SIDES = [Position.Top, Position.Right, Position.Bottom, Position.Left];

function DiagramNodeCard({ data }: NodeProps<FlowNode>) {
	const { node, state, card, minHeight } = data;
	const variant = node.variant ?? "default";
	return (
		<div
			data-slot="diagram-node"
			data-variant={variant}
			data-state={state}
			data-density={card ? "card" : "row"}
			style={minHeight ? { minHeight } : undefined}
			aria-hidden={state === "hidden" ? true : undefined}
			className={diagramNodeVariants({ variant })}
		>
			{node.icon ? (
				<span
					data-slot="diagram-node-icon"
					aria-hidden
					className={cn(
						"flex size-10 shrink-0 items-center justify-center rounded-lg group-data-[density=card]/diagram-node:size-12 [&_svg]:size-5.5 group-data-[density=card]/diagram-node:[&_svg]:size-6.5",
						variant === "primary" && "bg-primary-foreground/15",
						variant === "default" && "bg-muted text-foreground",
						variant === "muted" && "bg-background",
					)}
				>
					{node.icon}
				</span>
			) : null}
			<span className="flex min-w-0 flex-col gap-1">
				<span
					data-slot="diagram-node-title"
					className="text-xl leading-tight font-semibold group-data-[density=card]/diagram-node:text-2xl"
				>
					{node.title}
				</span>
				{node.description ? (
					<span
						data-slot="diagram-node-description"
						className={cn(
							"text-lg leading-tight group-data-[density=card]/diagram-node:text-[21px]",
							variant === "primary"
								? "text-primary-foreground/80"
								: "text-muted-foreground",
						)}
					>
						{node.description}
					</span>
				) : null}
			</span>
			{/* Invisible anchors. Each edge picks the pair that faces its other end. */}
			{HANDLE_SIDES.map((side) => (
				<React.Fragment key={side}>
					<Handle
						type="source"
						id={`source-${side}`}
						position={side}
						isConnectable={false}
						className="opacity-0"
					/>
					<Handle
						type="target"
						id={`target-${side}`}
						position={side}
						isConnectable={false}
						className="opacity-0"
					/>
				</React.Fragment>
			))}
		</div>
	);
}

type Point = [number, number];

/** A corner of a lane edge, rounded without overshooting a short segment. */
function roundCorner(from: Point, at: Point, to: Point) {
	const toward = (point: Point): Point => {
		const length = Math.hypot(point[0] - at[0], point[1] - at[1]) || 1;
		const reach = Math.min(14, length / 2);
		return [
			at[0] + ((point[0] - at[0]) / length) * reach,
			at[1] + ((point[1] - at[1]) / length) * reach,
		];
	};
	const start = toward(from);
	const end = toward(to);
	return `L ${start[0]} ${start[1]} Q ${at[0]} ${at[1]} ${end[0]} ${end[1]}`;
}

/** An edge that leaves its row, runs along a lane and comes back in: out, across, in. */
function DiagramLaneEdge({
	sourceX,
	sourceY,
	targetX,
	targetY,
	data,
	label,
	labelStyle,
	labelShowBg,
	labelBgStyle,
	labelBgPadding,
	labelBgBorderRadius,
	style,
	markerEnd,
	markerStart,
}: EdgeProps<LaneEdge>) {
	const lane = data?.lane ?? 0;
	const a: Point = [sourceX, sourceY];
	const b: Point = data?.vertical ? [lane, sourceY] : [sourceX, lane];
	const c: Point = data?.vertical ? [lane, targetY] : [targetX, lane];
	const d: Point = [targetX, targetY];
	const path = `M ${a[0]} ${a[1]} ${roundCorner(a, b, c)} ${roundCorner(b, c, d)} L ${d[0]} ${d[1]}`;

	return (
		<BaseEdge
			path={path}
			labelX={(b[0] + c[0]) / 2}
			labelY={(b[1] + c[1]) / 2}
			label={label}
			labelStyle={labelStyle}
			labelShowBg={labelShowBg}
			labelBgStyle={labelBgStyle}
			labelBgPadding={labelBgPadding}
			labelBgBorderRadius={labelBgBorderRadius}
			style={style}
			markerEnd={markerEnd}
			markerStart={markerStart}
			interactionWidth={0}
		/>
	);
}

const NODE_TYPES = { diagram: DiagramNodeCard };
const EDGE_TYPES = { lane: DiagramLaneEdge };

type Cell = { column: number; row: number };

/**
 * Longest-path layering: a node sits one column after its furthest upstream node.
 * Edges that close a cycle are found first and read backwards for layout only, so a
 * loop lays out as a line with one return edge.
 */
function resolveGrid(nodes: DiagramNode[], edges: DiagramEdge[]) {
	const valid = edges.filter((edge) => edge.from !== edge.to);

	const visiting = new Set<string>();
	const done = new Set<string>();
	const backward = new Set<DiagramEdge>();
	const visit = (id: string) => {
		visiting.add(id);
		for (const edge of valid) {
			if (edge.from !== id) continue;
			if (visiting.has(edge.to)) backward.add(edge);
			else if (!done.has(edge.to)) visit(edge.to);
		}
		visiting.delete(id);
		done.add(id);
	};
	for (const node of nodes) if (!done.has(node.id)) visit(node.id);

	const column = new Map<string, number>();
	for (const node of nodes) column.set(node.id, node.column ?? 0);
	const fixed = new Set(
		nodes.filter((node) => node.column !== undefined).map((node) => node.id),
	);
	for (let pass = 0; pass < nodes.length; pass++) {
		let changed = false;
		for (const edge of valid) {
			const [from, to] = backward.has(edge) ? [edge.to, edge.from] : [edge.from, edge.to];
			if (fixed.has(to)) continue;
			const next = (column.get(from) ?? 0) + 1;
			if (next > (column.get(to) ?? 0)) {
				column.set(to, next);
				changed = true;
			}
		}
		if (!changed) break;
	}

	const byColumn = new Map<number, DiagramNode[]>();
	for (const node of nodes) {
		const key = column.get(node.id) ?? 0;
		byColumn.set(key, [...(byColumn.get(key) ?? []), node]);
	}
	const tallest = Math.max(1, ...[...byColumn.values()].map((list) => list.length));

	const cells = new Map<string, Cell>();
	for (const [key, list] of byColumn) {
		// Columns laid out automatically are centred against the tallest one.
		const auto = list.every((node) => node.row === undefined);
		const offset = auto ? (tallest - list.length) / 2 : 0;
		list.forEach((node, index) => {
			cells.set(node.id, { column: key, row: node.row ?? index + offset });
		});
	}

	const all = [...cells.values()];
	const span = (pick: (cell: Cell) => number) =>
		all.length ? Math.max(...all.map(pick)) - Math.min(...all.map(pick)) : 0;

	return { cells, columnSpan: span((c) => c.column), rowSpan: span((c) => c.row) };
}

/** Does a straight edge between two cells run through another node? */
function isBlocked(from: Cell, to: Cell, cells: Cell[]) {
	const lowColumn = Math.min(from.column, to.column);
	const highColumn = Math.max(from.column, to.column);
	const lowRow = Math.min(from.row, to.row);
	const highRow = Math.max(from.row, to.row);
	return cells.some((cell) => {
		if (cell === from || cell === to) return false;
		if (lowColumn === highColumn) {
			return cell.column === lowColumn && cell.row > lowRow && cell.row < highRow;
		}
		return (
			cell.column > lowColumn &&
			cell.column < highColumn &&
			cell.row > lowRow - 0.75 &&
			cell.row < highRow + 0.75
		);
	});
}

function subscribeToReducedMotion(onChange: () => void) {
	const query = window.matchMedia("(prefers-reduced-motion: reduce)");
	query.addEventListener("change", onChange);
	return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
	return React.useSyncExternalStore(
		subscribeToReducedMotion,
		() => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
		() => false,
	);
}

function Diagram({
	nodes: nodesProp,
	edges: edgesProp,
	orientation,
	step: stepProp,
	stepMode = "build",
	interactive = false,
	className,
	style,
	...props
}: DiagramProps) {
	const rootRef = React.useRef<HTMLDivElement>(null);
	const flowRef = React.useRef<ReactFlowInstance<FlowNode, Edge> | null>(null);
	const [box, setBox] = React.useState<{ width: number; room: number } | null>(null);
	const [ready, setReady] = React.useState(false);
	const [cramped, setCramped] = React.useState("");
	const reducedMotion = usePrefersReducedMotion();

	// Bad input is dropped here, with a warning in development, so nothing downstream sees it.
	const { nodes, edges } = React.useMemo(() => {
		const seen = new Set<string>();
		const nodes = nodesProp.filter((node) => {
			if (!seen.has(node.id)) {
				seen.add(node.id);
				return true;
			}
			if (DEV) console.warn(`Diagram: two nodes share the id "${node.id}". The second one is ignored.`);
			return false;
		});
		const edges = (edgesProp ?? []).filter((edge) => {
			const missing = [edge.from, edge.to].find((id) => !seen.has(id));
			if (missing === undefined) return true;
			if (DEV) console.warn(`Diagram: an edge points at "${missing}", which is not a node id. The edge is ignored.`);
			return false;
		});
		return { nodes, edges };
	}, [nodesProp, edgesProp]);

	const grid = React.useMemo(() => resolveGrid(nodes, edges), [nodes, edges]);

	React.useEffect(() => {
		if (!DEV || interactive) return;
		const columns = Math.ceil(grid.columnSpan) + 1;
		const rows = Math.ceil(grid.rowSpan) + 1;
		if (columns > MAX_COLUMNS || rows > MAX_ROWS) {
			console.warn(
				`Diagram: ${columns} columns by ${rows} rows is past the ${MAX_COLUMNS} by ${MAX_ROWS} that stays readable on a full slide. Split it across slides, or set \`interactive\`.`,
			);
		}
	}, [grid, interactive]);

	// Left to right, each gap between two columns is as wide as its widest edge label
	// needs, so a graph without labels is not spread out for nothing.
	const columns = React.useMemo(() => {
		const all = [...grid.cells.values()].map((cell) => cell.column);
		const first = all.length ? Math.floor(Math.min(...all)) : 0;
		const last = all.length ? Math.ceil(Math.max(...all)) : 0;
		const longest = new Map<number, number>();
		for (const edge of edges) {
			const from = grid.cells.get(edge.from)?.column;
			const to = grid.cells.get(edge.to)?.column;
			if (!edge.label || from === undefined || to === undefined) continue;
			if (Math.abs(from - to) !== 1 || !Number.isInteger(Math.min(from, to))) continue;
			const key = Math.min(from, to);
			longest.set(key, Math.max(longest.get(key) ?? 0, edge.label.length));
		}
		/** The x of a column, for a given label size. */
		const offsets = (labelSize: number) => {
			const starts = new Map<number, number>();
			let x = 0;
			for (let column = first; column <= last; column++) {
				starts.set(column, x);
				const chars = longest.get(column) ?? 0;
				const space = chars ? chars * labelSize * 0.54 + 44 : COLUMN_SPACE;
				x += NODE_WIDTH + Math.min(Math.max(space, COLUMN_SPACE), COLUMN_SPACE_MAX);
			}
			const at = (column: number) => {
				const low = Math.floor(column);
				const start = starts.get(low) ?? 0;
				const next = starts.get(low + 1) ?? start + NODE_WIDTH + COLUMN_SPACE;
				return start + (column - low) * (next - start);
			};
			const width = all.length ? at(Math.max(...all)) - at(Math.min(...all)) + NODE_WIDTH : NODE_WIDTH;
			return { at, width };
		};
		return { row: offsets(18), card: offsets(CARD.label) };
	}, [grid, edges]);

	// What a card holds decides how tall every card is, so a row of them lines up.
	const cardHeight = React.useMemo(() => {
		const icon = nodes.some((node) => node.icon) ? CARD.icon + CARD.gap : 0;
		const description = nodes.some((node) => node.description) ? 4 + CARD.description * 1.25 : 0;
		return Math.round(CARD.padding * 2 + icon + CARD.title * 1.25 + description + 2);
	}, [nodes]);

	const horizontalSize = {
		width: columns.row.width,
		height: grid.rowSpan * (NODE_HEIGHT + ROW_SPACE) + NODE_HEIGHT,
	};
	const cardSize = {
		width: columns.card.width,
		height: grid.rowSpan * (cardHeight + ROW_SPACE) + cardHeight,
	};
	const verticalSize = {
		width: grid.rowSpan * VERTICAL_ROW_GAP + NODE_WIDTH,
		height: grid.columnSpan * VERTICAL_COLUMN_GAP + NODE_HEIGHT,
	};
	// Left to right is the default. Turn the flow top to bottom only when left to right
	// would fall under the readable size and top to bottom draws clearly larger.
	const fitZoom = (size: { width: number; height: number }) =>
		box ? Math.min(box.width / size.width, box.room / size.height, MAX_ZOOM) : 1;
	const vertical =
		orientation !== undefined
			? orientation === "vertical"
			: grid.columnSpan > 0 &&
				fitZoom(horizontalSize) < 0.9 &&
				fitZoom(verticalSize) > fitZoom(horizontalSize) * 1.15;
	// Cards when the graph, drawn as cards at the width it has, still leaves room above
	// and below. `cramped` remembers a box where the parent turned out to give less
	// height than that, and cards came out smaller than rows would have.
	const boxKey = box ? `${Math.round(box.width)}x${Math.round(box.room)}` : "";
	const card =
		!vertical &&
		!interactive &&
		box !== null &&
		cramped !== boxKey &&
		Math.min(box.width / (cardSize.width + MARGIN * 2), CARD_MAX_ZOOM) *
			(cardSize.height + MARGIN * 2 + ATTRIBUTION_ROOM) <=
			box.room * CARD_FILL;
	const nodeHeight = card ? cardHeight : NODE_HEIGHT;
	const columnAt = card ? columns.card.at : columns.row.at;
	const maxZoom = card ? CARD_MAX_ZOOM : MAX_ZOOM;

	// Steps. Any numbers work: they are walked in order, so 1 and 3 is two steps, not three.
	const stepValues = React.useMemo(
		() =>
			[...new Set([...nodes, ...edges].map((item) => item.step ?? 0))]
				.filter((value) => value > 0)
				.sort((a, b) => a - b),
		[nodes, edges],
	);
	const controlled = stepProp !== undefined;
	const revealed = useSlideSteps(controlled ? 0 : stepValues.length);
	const step = controlled ? stepProp : revealed === 0 ? 0 : stepValues[revealed - 1];
	const position = stepValues.filter((value) => value <= step).length;

	const { flowNodes, flowEdges, lanes } = React.useMemo(() => {
		const positions = new Map<string, { x: number; y: number }>();
		for (const [id, cell] of grid.cells) {
			positions.set(
				id,
				vertical
					? { x: cell.row * VERTICAL_ROW_GAP, y: cell.column * VERTICAL_COLUMN_GAP }
					: { x: columnAt(cell.column), y: cell.row * (nodeHeight + ROW_SPACE) },
			);
		}
		const nodeStep = new Map(nodes.map((node) => [node.id, node.step]));
		const spotlight = stepMode === "spotlight";

		const edgeStates = edges.map((edge): ItemState => {
			if (spotlight) {
				if (step === 0) return "shown";
				return edge.step === step ? "active" : "dim";
			}
			const appearsAt =
				edge.step ??
				Math.max(nodeStep.get(edge.from) ?? 0, nodeStep.get(edge.to) ?? 0);
			return appearsAt > step ? "hidden" : "shown";
		});
		// In spotlight mode the two ends of a highlighted edge light up with it.
		const lit = new Set<string>();
		edges.forEach((edge, index) => {
			if (edgeStates[index] === "active") lit.add(edge.from).add(edge.to);
		});

		const flowNodes: FlowNode[] = nodes.map((node) => {
			let state: ItemState = "shown";
			if (spotlight) {
				if (step > 0) state = node.step === step || lit.has(node.id) ? "active" : "dim";
			} else if ((node.step ?? 0) > step) {
				state = "hidden";
			}
			return {
				id: node.id,
				type: "diagram",
				position: positions.get(node.id) ?? { x: 0, y: 0 },
				data: { node, state, card, minHeight: card ? cardHeight : undefined },
			};
		});

		const allCells = [...grid.cells.values()];
		// Across the flow: rows run down the page (horizontal) or across it (vertical).
		const crossPitch = vertical ? VERTICAL_ROW_GAP : nodeHeight + ROW_SPACE;
		const crossHalf = (vertical ? NODE_WIDTH : nodeHeight) / 2;
		const lanes = { before: 0, after: 0 };
		const used = { before: 0, after: 0 };

		const flowEdges: Edge[] = [];
		edges.forEach((edge, index) => {
			const from = grid.cells.get(edge.from);
			const to = grid.cells.get(edge.to);
			if (!from || !to || from === to) return;
			const state = edgeStates[index];
			const color = state === "active" ? "var(--primary)" : "var(--muted-foreground)";
			const marker = { type: MarkerType.ArrowClosed, color, width: 14, height: 14 };
			const moving = Boolean(edge.animated || state === "active") && state !== "hidden";

			let sourceSide: Position;
			let targetSide: Position;
			let lane: number | undefined;
			if (isBlocked(from, to, allCells)) {
				// Go round the side with fewer nodes stacked in the way of the two ends. On a
				// tie, forward edges take the near side (top or left) and return edges the far side.
				const stacked = (end: Cell, sign: number) =>
					allCells.filter(
						(cell) => cell.column === end.column && (cell.row - end.row) * sign > 0,
					).length;
				const costBefore = stacked(from, -1) + stacked(to, -1);
				const costAfter = stacked(from, 1) + stacked(to, 1);
				const side =
					costBefore === costAfter
						? to.column > from.column ? "before" : "after"
						: costBefore < costAfter ? "before" : "after";
				const low = Math.min(from.column, to.column);
				const high = Math.max(from.column, to.column);
				const rows = allCells
					.filter((cell) => cell.column >= low && cell.column <= high)
					.map((cell) => cell.row);
				// Half of the label chip, measured across the lane. Sideways lanes carry the
				// label's width, so they sit further out to keep it clear of the nodes.
				const labelHalf = !edge.label ? 4 : vertical ? edge.label.length * 5.4 + 14 : 20;
				const offset =
					crossHalf + Math.max(LANE_GAP, vertical ? labelHalf + 12 : 0) + used[side] * LANE_STEP;
				used[side] += 1;
				lane =
					side === "before"
						? Math.min(...rows) * crossPitch - offset
						: Math.max(...rows) * crossPitch + offset;
				lanes[side] = Math.max(lanes[side], offset - crossHalf + labelHalf);
				if (side === "before") sourceSide = targetSide = vertical ? Position.Left : Position.Top;
				else sourceSide = targetSide = vertical ? Position.Right : Position.Bottom;
			} else {
				const sameColumn = to.column === from.column;
				const forward = sameColumn ? to.row > from.row : to.column > from.column;
				// Along the page's x axis: between columns when horizontal, between rows when vertical.
				const alongX = sameColumn === vertical;
				if (alongX) {
					sourceSide = forward ? Position.Right : Position.Left;
					targetSide = forward ? Position.Left : Position.Right;
				} else {
					sourceSide = forward ? Position.Bottom : Position.Top;
					targetSide = forward ? Position.Top : Position.Bottom;
				}
			}

			flowEdges.push({
				id: `${edge.from}-${edge.to}-${index}`,
				source: edge.from,
				target: edge.to,
				sourceHandle: `source-${sourceSide}`,
				targetHandle: `target-${targetSide}`,
				type: lane === undefined ? "default" : "lane",
				data: lane === undefined ? undefined : { lane, vertical },
				// React Flow forces the label visible, so a hidden edge carries none.
				label: state === "hidden" ? undefined : edge.label,
				// Under reduced motion a flow edge is a still dashed line.
				animated: moving && !reducedMotion,
				markerEnd: marker,
				markerStart: edge.bidirectional ? marker : undefined,
				className: cn(
					"transition-[opacity,visibility] duration-500 motion-reduce:transition-none",
					state === "hidden" && "invisible opacity-0",
					state === "dim" && "opacity-35",
				),
				style: {
					stroke: color,
					strokeWidth: state === "active" ? 3 : 2,
					strokeDasharray:
						(edge.dashed && !moving) || (moving && reducedMotion) ? "7 6" : undefined,
				},
				// The label is a chip with its own surface, so it reads on any background.
				labelStyle: { fill: "var(--foreground)", fontSize: card ? CARD.label : 18, fontWeight: 500 },
				labelBgStyle: { fill: "var(--muted)", stroke: "var(--border)", strokeWidth: 1 },
				labelBgPadding: [10, 5],
				labelBgBorderRadius: 8,
			} as Edge);
		});

		return { flowNodes, flowEdges, lanes };
	}, [nodes, edges, grid, vertical, step, stepMode, reducedMotion, card, cardHeight, nodeHeight, columnAt]);

	const laneBefore = lanes.before;
	const laneAfter = lanes.after;
	// The same graph drawn as rows, to compare against when cards are in use.
	const rowsWidth = horizontalSize.width + MARGIN * 2;
	const rowsHeight = horizontalSize.height + MARGIN * 2 + laneBefore + laneAfter;

	// Scale the drawing (nodes plus lanes) to the box. Returns false until nodes are measured.
	const fit = React.useCallback(() => {
		const instance = flowRef.current;
		const root = rootRef.current;
		if (!instance || !root) return false;
		const all = instance.getNodes().map((node) => node.id);
		if (all.length === 0) return true;
		if (all.some((id) => !instance.getInternalNode(id)?.measured.width)) return false;
		const bounds = instance.getNodesBounds(all);
		const before = laneBefore + MARGIN;
		const after = laneAfter + MARGIN;
		const rect = vertical
			? { x: bounds.x - before, y: bounds.y - MARGIN, width: bounds.width + before + after, height: bounds.height + MARGIN * 2 }
			: { x: bounds.x - MARGIN, y: bounds.y - before, width: bounds.width + MARGIN * 2, height: bounds.height + before + after };
		const width = root.clientWidth;
		const height = root.clientHeight - ATTRIBUTION_ROOM;
		if (width <= 0 || height <= 0) return false;
		const zoom = Math.max(0.05, Math.min(width / rect.width, height / rect.height, maxZoom));
		if (card) {
			// Cards were chosen for their larger type. If the parent gave less height than
			// expected and rows would now read larger, go back to rows for this box.
			const rows = Math.min(width / rowsWidth, height / rowsHeight, MAX_ZOOM);
			if (CARD.title * zoom < 20 * rows) {
				setCramped(boxKey);
				return false;
			}
		}
		void instance.setViewport({
			x: (width - rect.width * zoom) / 2 - rect.x * zoom,
			y: (height - rect.height * zoom) / 2 - rect.y * zoom,
			zoom,
		});
		return true;
	}, [laneBefore, laneAfter, vertical, card, maxZoom, rowsWidth, rowsHeight, boxKey]);

	// Fit once the nodes are measured, then show. Until then the canvas is transparent,
	// so there is no frame at the wrong size or in the wrong direction.
	React.useEffect(() => {
		let frame = 0;
		let tries = 0;
		let settled = 0;
		const attempt = () => {
			if (fit()) {
				setReady(true);
				// Nodes are measured a frame after they change shape, so fit twice more.
				if (settled++ < 2) frame = requestAnimationFrame(attempt);
			} else if (tries++ < 60) frame = requestAnimationFrame(attempt);
		};
		frame = requestAnimationFrame(attempt);
		return () => cancelAnimationFrame(frame);
	}, [fit, grid]);

	React.useLayoutEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		let frame = 0;
		const measure = (width: number) => {
			// Height to compare the two directions against: the slide's, not our own,
			// because our own height follows from the direction we pick.
			const slide = root.closest<HTMLElement>("[data-slot='slide-content']");
			const room = (slide?.clientHeight ?? window.innerHeight) * 0.8;
			setBox((box) => (box && box.width === width && box.room === room ? box : { width, room }));
		};
		// Once before the first paint, so the slide does not open on one shape and
		// jump to another.
		measure(root.clientWidth);
		const observer = new ResizeObserver(([entry]) => {
			measure(entry.contentRect.width);
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(fit);
		});
		observer.observe(root);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [fit]);

	const natural = vertical ? verticalSize : card ? cardSize : horizontalSize;
	const laneRoom = laneBefore + laneAfter;
	const naturalWidth = natural.width + MARGIN * 2 + (vertical ? laneRoom : 0);
	const naturalHeight = natural.height + MARGIN * 2 + (vertical ? 0 : laneRoom) + ATTRIBUTION_ROOM;

	return (
		<div
			ref={rootRef}
			data-slot="diagram"
			data-orientation={vertical ? "vertical" : "horizontal"}
			data-density={card ? "card" : "row"}
			data-step={stepValues.length > 0 ? step : undefined}
			// A figure, not an image: the attribution inside it is a real link.
			role="figure"
			className={cn("relative isolate max-h-full min-h-0 w-full min-w-0", className)}
			// With no height from the parent, take the shape of the graph.
			style={{ aspectRatio: `${naturalWidth} / ${naturalHeight}`, ...style }}
			{...props}
		>
			<div
				data-slot="diagram-canvas"
				data-no-swipe={interactive ? "" : undefined}
				className={cn(
					"size-full transition-opacity duration-200 motion-reduce:transition-none",
					ready ? "opacity-100" : "opacity-0",
					!interactive && "pointer-events-none",
				)}
			>
				<ReactFlow
					nodes={flowNodes}
					edges={flowEdges}
					nodeTypes={NODE_TYPES}
					edgeTypes={EDGE_TYPES}
					nodeOrigin={NODE_ORIGIN}
					onInit={(instance) => {
						flowRef.current = instance;
						// The picture ignores the pointer; the attribution link must not.
						rootRef.current
							?.querySelector<HTMLElement>(".react-flow__attribution")
							?.style.setProperty("pointer-events", "auto");
					}}
					minZoom={0.05}
					maxZoom={interactive ? MAX_ZOOM * 2 : maxZoom}
					// A picture by default: nothing can be dragged, selected, connected or focused.
					nodesDraggable={false}
					nodesConnectable={false}
					nodesFocusable={false}
					edgesFocusable={false}
					elementsSelectable={false}
					disableKeyboardA11y
					panOnDrag={interactive}
					zoomOnScroll={interactive}
					zoomOnPinch={interactive}
					zoomOnDoubleClick={false}
					preventScrolling={interactive}
					// React Flow's own shortcuts (Space to pan, Backspace to delete) are off,
					// so the deck's keys keep working.
					panActivationKeyCode={null}
					deleteKeyCode={null}
					selectionKeyCode={null}
					multiSelectionKeyCode={null}
					zoomActivationKeyCode={null}
					proOptions={PRO_OPTIONS}
					className="bg-transparent!"
					style={{ "--xy-attribution-background-color": "transparent" } as React.CSSProperties}
				/>
			</div>
			{stepValues.length > 0 ? (
				<span data-slot="diagram-status" aria-live="polite" className="sr-only">
					{position > 0 ? `Step ${position} of ${stepValues.length}` : ""}
				</span>
			) : null}
		</div>
	);
}

export { Diagram };
export type { DiagramNode, DiagramEdge, DiagramProps };
