"use client";

import * as React from "react";
import {
	Handle,
	MarkerType,
	Position,
	ReactFlow,
	type Edge,
	type FitViewOptions,
	type Node,
	type NodeProps,
	type ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/base.css";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Diagram
 *
 * Architecture diagrams declared as data: boxes (`nodes`) and arrows (`edges`).
 * A thin adapter over React Flow (`@xyflow/react`) that:
 * - lays nodes out on a column/row grid, so there is no pixel maths. Columns are
 *   worked out from the edges when you leave them off
 * - fits the diagram to whatever space the slide gives it, and refits on resize
 * - takes every colour from the theme tokens
 * - is static by default (no pan, zoom or drag) so it behaves like a picture
 * - can be built up or walked through step by step with `step`
 *
 * It does not wrap React Flow's API. For draggable editors, custom node types or
 * minimaps, use `<ReactFlow>` directly.
 *
 * Usage:
 * ```tsx
 * <Diagram
 * 	aria-label="Request path"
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
	/** Direction of flow. By default it runs left to right and turns top to bottom when the space is narrow. */
	orientation?: "horizontal" | "vertical";
	/** Current step (controlled). Leave it off and the diagram keeps its own step. */
	step?: number;
	defaultStep?: number;
	onStepChange?: (step: number) => void;
	/**
	 * "build": nodes and edges appear at their `step`.
	 * "spotlight": everything is visible and each step highlights its nodes and edges.
	 */
	stepMode?: "build" | "spotlight";
	/** Let the audience pan and zoom. Off by default so the diagram behaves like a picture. */
	interactive?: boolean;
	/** Take keyboard focus when the slide appears, so the arrow keys step through the diagram first. */
	autoFocus?: boolean;
};

type ItemState = "hidden" | "dim" | "shown" | "active";

type FlowNodeData = {
	node: DiagramNode;
	state: ItemState;
};
type FlowNode = Node<FlowNodeData, "diagram">;

const COLUMN_GAP = 300;
const ROW_GAP = 124;
const NODE_WIDTH = 208;
const NODE_HEIGHT = 68;
const VERTICAL_COLUMN_GAP = 148;
const VERTICAL_ROW_GAP = 236;
// Room at the bottom keeps the React Flow attribution clear of the last row.
const ATTRIBUTION_ROOM = 22;
const FIT_VIEW: FitViewOptions<FlowNode> = {
	padding: { x: "6px", top: "6px", bottom: `${ATTRIBUTION_ROOM}px` },
	minZoom: 0.05,
	maxZoom: 4,
};
const NODE_ORIGIN: [number, number] = [0.5, 0.5];
const PRO_OPTIONS = { hideAttribution: false };

const diagramNodeVariants = cva(
	"flex w-52 items-center gap-3 rounded-xl border px-4 py-3 text-left shadow-sm transition-[opacity,box-shadow,border-color] duration-500 motion-reduce:transition-none data-[state=active]:border-primary data-[state=active]:ring-2 data-[state=active]:ring-primary/40 data-[state=dim]:opacity-35 data-[state=hidden]:opacity-0",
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
	const { node, state } = data;
	const variant = node.variant ?? "default";
	return (
		<div
			data-slot="diagram-node"
			data-variant={variant}
			data-state={state}
			className={diagramNodeVariants({ variant })}
		>
			{node.icon ? (
				<span
					data-slot="diagram-node-icon"
					aria-hidden
					className={cn(
						"flex size-9 shrink-0 items-center justify-center rounded-lg [&_svg]:size-5",
						variant === "primary"
							? "bg-primary-foreground/15"
							: "bg-muted text-foreground",
						variant === "muted" && "bg-background",
					)}
				>
					{node.icon}
				</span>
			) : null}
			<span className="flex min-w-0 flex-col gap-1">
				<span
					data-slot="diagram-node-title"
					className="text-sm leading-tight font-semibold"
				>
					{node.title}
				</span>
				{node.description ? (
					<span
						data-slot="diagram-node-description"
						className={cn(
							"text-xs leading-tight",
							variant === "primary"
								? "text-primary-foreground/75"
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

const NODE_TYPES = { diagram: DiagramNodeCard };

/** Longest-path layering: a node sits one column after its furthest upstream node. */
function resolveGrid(nodes: DiagramNode[], edges: DiagramEdge[]) {
	const ids = new Set(nodes.map((node) => node.id));
	const column = new Map<string, number>();
	for (const node of nodes) column.set(node.id, node.column ?? 0);

	const fixed = new Set(
		nodes.filter((node) => node.column !== undefined).map((node) => node.id),
	);
	// Relax at most n times, so a cycle cannot loop forever.
	for (let pass = 0; pass < nodes.length; pass++) {
		let changed = false;
		for (const edge of edges) {
			if (!ids.has(edge.from) || !ids.has(edge.to) || fixed.has(edge.to)) continue;
			if (edge.from === edge.to) continue;
			const next = (column.get(edge.from) ?? 0) + 1;
			if (next > (column.get(edge.to) ?? 0) && next < nodes.length) {
				column.set(edge.to, next);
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

	const cells = new Map<string, { column: number; row: number }>();
	for (const [key, list] of byColumn) {
		// Columns laid out automatically are centred against the tallest one.
		const auto = list.every((node) => node.row === undefined);
		const offset = auto ? (tallest - list.length) / 2 : 0;
		list.forEach((node, index) => {
			cells.set(node.id, { column: key, row: node.row ?? index + offset });
		});
	}

	const all = [...cells.values()];
	const span = (pick: (cell: { column: number; row: number }) => number) =>
		all.length ? Math.max(...all.map(pick)) - Math.min(...all.map(pick)) : 0;

	return { cells, columnSpan: span((c) => c.column), rowSpan: span((c) => c.row) };
}

function facingSides(
	from: { x: number; y: number },
	to: { x: number; y: number },
	vertical: boolean,
): [Position, Position] {
	const dx = to.x - from.x;
	const dy = to.y - from.y;
	const alongX = vertical ? dy === 0 : dx !== 0;
	if (alongX) {
		return dx >= 0 ? [Position.Right, Position.Left] : [Position.Left, Position.Right];
	}
	return dy >= 0 ? [Position.Bottom, Position.Top] : [Position.Top, Position.Bottom];
}

function Diagram({
	nodes,
	edges = [],
	orientation,
	step: stepProp,
	defaultStep = 0,
	onStepChange,
	stepMode = "build",
	interactive = false,
	autoFocus = false,
	className,
	style,
	onClick,
	onKeyDown,
	...props
}: DiagramProps) {
	const rootRef = React.useRef<HTMLDivElement>(null);
	const flowRef = React.useRef<ReactFlowInstance<FlowNode, Edge> | null>(null);
	const [width, setWidth] = React.useState<number | null>(null);
	const [internalStep, setInternalStep] = React.useState(defaultStep);

	const grid = React.useMemo(() => resolveGrid(nodes, edges), [nodes, edges]);
	const horizontalWidth = grid.columnSpan * COLUMN_GAP + NODE_WIDTH;
	// Too narrow to read left to right: turn the flow top to bottom.
	const vertical =
		orientation !== undefined
			? orientation === "vertical"
			: width !== null && grid.columnSpan > 0 && width / horizontalWidth < 0.6;

	const naturalWidth = vertical
		? grid.rowSpan * VERTICAL_ROW_GAP + NODE_WIDTH
		: horizontalWidth;
	const naturalHeight = vertical
		? grid.columnSpan * VERTICAL_COLUMN_GAP + NODE_HEIGHT
		: grid.rowSpan * ROW_GAP + NODE_HEIGHT;

	const lastStep = React.useMemo(
		() =>
			Math.max(
				0,
				...nodes.map((node) => node.step ?? 0),
				...edges.map((edge) => edge.step ?? 0),
			),
		[nodes, edges],
	);
	const step = Math.min(Math.max(stepProp ?? internalStep, 0), lastStep);
	const stepped = lastStep > 0;

	const setStep = (next: number) => {
		if (next < 0 || next > lastStep || next === step) return false;
		if (stepProp === undefined) setInternalStep(next);
		onStepChange?.(next);
		return true;
	};

	const { flowNodes, flowEdges } = React.useMemo(() => {
		const positions = new Map<string, { x: number; y: number }>();
		for (const [id, cell] of grid.cells) {
			positions.set(
				id,
				vertical
					? { x: cell.row * VERTICAL_ROW_GAP, y: cell.column * VERTICAL_COLUMN_GAP }
					: { x: cell.column * COLUMN_GAP, y: cell.row * ROW_GAP },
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
				data: { node, state },
			};
		});

		const flowEdges: Edge[] = [];
		edges.forEach((edge, index) => {
			const from = positions.get(edge.from);
			const to = positions.get(edge.to);
			if (!from || !to) return;
			const state = edgeStates[index];
			const [sourceSide, targetSide] = facingSides(from, to, vertical);
			const color = state === "active" ? "var(--primary)" : "var(--muted-foreground)";
			const marker = { type: MarkerType.ArrowClosed, color, width: 16, height: 16 };
			flowEdges.push({
				id: `${edge.from}-${edge.to}-${index}`,
				source: edge.from,
				target: edge.to,
				sourceHandle: `source-${sourceSide}`,
				targetHandle: `target-${targetSide}`,
				label: edge.label,
				animated: (edge.animated || state === "active") && state !== "hidden",
				markerEnd: marker,
				markerStart: edge.bidirectional ? marker : undefined,
				className: cn(
					"transition-opacity duration-500 motion-reduce:transition-none",
					state === "hidden" && "opacity-0",
					state === "dim" && "opacity-35",
				),
				style: {
					stroke: color,
					strokeWidth: state === "active" ? 2 : 1.5,
					strokeDasharray: edge.dashed && !edge.animated ? "6 5" : undefined,
				},
				labelStyle: { fill: "var(--muted-foreground)", fontSize: 12, fontWeight: 500 },
				labelBgStyle: { fill: "var(--diagram-surface, var(--background))" },
				labelBgPadding: [6, 3],
				labelBgBorderRadius: 6,
			} as Edge);
		});

		return { flowNodes, flowEdges };
	}, [nodes, edges, grid, vertical, step, stepMode]);

	// Refit whenever the box changes size or the flow turns.
	React.useEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		let frame = 0;
		const observer = new ResizeObserver(([entry]) => {
			setWidth(entry.contentRect.width);
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				void flowRef.current?.fitView(FIT_VIEW);
			});
		});
		observer.observe(root);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, []);

	React.useEffect(() => {
		const frame = requestAnimationFrame(() => {
			void flowRef.current?.fitView(FIT_VIEW);
		});
		return () => cancelAnimationFrame(frame);
	}, [vertical, grid]);

	React.useEffect(() => {
		const root = rootRef.current;
		if (!autoFocus || !root) return;
		// Focus taken for the presenter is not shown as a ring; focus reached with Tab still is.
		root.dataset.autofocused = "";
		root.focus({ preventScroll: true });
		const clear = () => delete root.dataset.autofocused;
		root.addEventListener("blur", clear, { once: true });
		return () => root.removeEventListener("blur", clear);
	}, [autoFocus]);

	return (
		<div
			ref={rootRef}
			data-slot="diagram"
			data-orientation={vertical ? "vertical" : "horizontal"}
			data-step={stepped ? step : undefined}
			data-no-swipe={interactive ? "" : undefined}
			role={stepped || interactive ? "group" : "img"}
			tabIndex={stepped ? 0 : undefined}
			className={cn(
				"relative max-h-full min-h-0 w-full min-w-0 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 data-autofocused:ring-0",
				stepped && step < lastStep && !interactive && "cursor-pointer",
				// The moving dashes are decoration. Without motion a flow edge is a dashed line.
				"motion-reduce:[&_.react-flow__edge.animated_path]:animate-none",
				className,
			)}
			style={{ aspectRatio: `${naturalWidth} / ${naturalHeight + ATTRIBUTION_ROOM}`, ...style }}
			onClick={(event) => {
				onClick?.(event);
				if (!event.defaultPrevented && !interactive) setStep(step + 1);
			}}
			onKeyDown={(event) => {
				onKeyDown?.(event);
				if (event.defaultPrevented || !stepped) return;
				if (event.metaKey || event.ctrlKey || event.altKey) return;
				// Only claim the key while there is a step left, so the next press reaches the deck.
				const moved =
					event.key === "ArrowRight" || event.key === " " || event.key === "Enter"
						? setStep(step + 1)
						: event.key === "ArrowLeft"
							? setStep(step - 1)
							: false;
				if (moved) event.preventDefault();
			}}
			{...props}
		>
			<ReactFlow
				nodes={flowNodes}
				edges={flowEdges}
				nodeTypes={NODE_TYPES}
				nodeOrigin={NODE_ORIGIN}
				onInit={(instance) => {
					flowRef.current = instance;
				}}
				fitView
				fitViewOptions={FIT_VIEW}
				minZoom={0.05}
				maxZoom={4}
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
				// The attribution stays, as React Flow asks of projects without a Pro subscription.
				proOptions={PRO_OPTIONS}
				className={cn("bg-transparent!", !interactive && "pointer-events-none")}
				style={
					{
						"--xy-edge-stroke": "var(--muted-foreground)",
						"--xy-edge-label-color": "var(--muted-foreground)",
						"--xy-attribution-background-color": "transparent",
					} as React.CSSProperties
				}
			/>
		</div>
	);
}

export { Diagram, diagramNodeVariants };
export type { DiagramNode, DiagramEdge, DiagramProps };
