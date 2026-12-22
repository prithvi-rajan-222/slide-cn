"use client";

import * as React from "react";
import {
	Boxes,
	Database,
	Globe,
	HardDrive,
	Layers,
	MonitorSmartphone,
	Server,
	Zap,
} from "lucide-react";

import type { DiagramEdge, DiagramNode, DiagramProps } from "@/components/ui/slide-cn/diagram";
import type { WhiteboardProps, WhiteboardScene } from "@/components/ui/slide-cn/whiteboard";

/**
 * Sample data and lazy wrappers for the Diagram and Whiteboard docs and preview pages.
 * The wrappers keep React Flow and Excalidraw out of every other docs page: `mdx-components.tsx`
 * is shared by all of them.
 */

export const architectureNodes: DiagramNode[] = [
	{ id: "client", title: "Web app", description: "Next.js", icon: <MonitorSmartphone /> },
	{ id: "edge", title: "Edge", description: "CDN, auth", icon: <Globe /> },
	{ id: "api", title: "API", description: "12 pods", icon: <Server />, variant: "primary" },
	{ id: "cache", title: "Cache", description: "Redis", icon: <Zap /> },
	{ id: "db", title: "Postgres", description: "Primary", icon: <Database /> },
	{ id: "queue", title: "Queue", description: "Jobs", icon: <Layers /> },
];

export const architectureEdges: DiagramEdge[] = [
	{ from: "client", to: "edge", label: "HTTPS" },
	{ from: "edge", to: "api" },
	{ from: "api", to: "cache" },
	{ from: "api", to: "db", label: "SQL" },
	{ from: "api", to: "queue", animated: true },
];

/** The same system, revealed one layer at a time. */
export const buildNodes: DiagramNode[] = [
	{ id: "client", title: "Web app", description: "Next.js", icon: <MonitorSmartphone /> },
	{ id: "api", title: "API", description: "12 pods", icon: <Server />, variant: "primary", step: 1 },
	{ id: "cache", title: "Cache", description: "Redis", icon: <Zap />, step: 3 },
	{ id: "db", title: "Postgres", description: "Primary", icon: <Database />, step: 2 },
	{ id: "worker", title: "Workers", description: "Jobs", icon: <Boxes />, step: 4 },
	{ id: "storage", title: "Object storage", description: "Uploads", icon: <HardDrive />, column: 3, step: 4 },
];

export const buildEdges: DiagramEdge[] = [
	{ from: "client", to: "api", label: "HTTPS" },
	{ from: "api", to: "cache" },
	{ from: "api", to: "db", label: "SQL" },
	{ from: "api", to: "worker", animated: true },
	{ from: "worker", to: "storage" },
];

/** A request traced through the system: each step lights up one hop. */
export const requestNodes: DiagramNode[] = [
	{ id: "client", title: "Web app", description: "Next.js", icon: <MonitorSmartphone /> },
	{ id: "edge", title: "Edge", description: "CDN, auth", icon: <Globe /> },
	{ id: "api", title: "API", description: "12 pods", icon: <Server /> },
	{ id: "cache", title: "Cache", description: "Redis", icon: <Zap /> },
	{ id: "db", title: "Postgres", description: "Primary", icon: <Database /> },
];

export const requestEdges: DiagramEdge[] = [
	{ from: "client", to: "edge", label: "1. request", step: 1 },
	{ from: "edge", to: "api", label: "2. verified", step: 2 },
	{ from: "api", to: "cache", label: "3. miss", step: 3 },
	{ from: "api", to: "db", label: "4. query", step: 4 },
];

const LazyDiagram = React.lazy(() =>
	import("@/components/ui/slide-cn/diagram").then((mod) => ({ default: mod.Diagram })),
);

function DemoDiagram(props: DiagramProps) {
	return (
		<React.Suspense fallback={<div className="aspect-video w-full" />}>
			<LazyDiagram {...props} />
		</React.Suspense>
	);
}

// The docs demos run in a small embedded deck, so they stay at three columns.
const docsNodes: DiagramNode[] = [
	{ id: "client", title: "Web app", description: "Next.js", icon: <MonitorSmartphone /> },
	{ id: "api", title: "API", description: "12 pods", icon: <Server />, variant: "primary" },
	{ id: "cache", title: "Cache", description: "Redis", icon: <Zap /> },
	{ id: "db", title: "Postgres", description: "Primary", icon: <Database /> },
	{ id: "queue", title: "Queue", description: "Jobs", icon: <Layers /> },
];

const docsEdges: DiagramEdge[] = [
	{ from: "client", to: "api", label: "HTTPS" },
	{ from: "api", to: "cache" },
	{ from: "api", to: "db", label: "SQL" },
	{ from: "api", to: "queue", animated: true },
];

const docsBuildSteps: Record<string, number> = { api: 1, db: 2, cache: 3, queue: 4 };

export function DiagramArchitectureDemo(props: Partial<DiagramProps>) {
	return (
		<DemoDiagram
			aria-label="Web app to API, which talks to a cache, Postgres and a queue"
			nodes={docsNodes}
			edges={docsEdges}
			{...props}
		/>
	);
}

const docsBuildNodes = docsNodes.map((node) => ({ ...node, step: docsBuildSteps[node.id] }));

export function DiagramBuildDemo(props: Partial<DiagramProps>) {
	return (
		<DemoDiagram
			aria-label="The system, built up one layer at a time"
			nodes={docsBuildNodes}
			edges={docsEdges}
			{...props}
		/>
	);
}

const docsTraceEdges: DiagramEdge[] = [
	{ from: "client", to: "api", label: "1. request", step: 1 },
	{ from: "api", to: "cache", label: "2. miss", step: 2 },
	{ from: "api", to: "db", label: "3. query", step: 3 },
];

export function DiagramSpotlightDemo(props: Partial<DiagramProps>) {
	return (
		<DemoDiagram
			aria-label="A request traced from the web app to Postgres"
			nodes={docsNodes.slice(0, 4)}
			edges={docsTraceEdges}
			stepMode="spotlight"
			{...props}
		/>
	);
}

/**
 * A small Excalidraw scene, as saved from excalidraw.com ("Save to..." writes this JSON).
 * In a real deck this lives in its own `.excalidraw` or `.json` file and is imported.
 */
export const sampleScene: WhiteboardScene = {
	elements: [
		{"id": "browser", "type": "rectangle", "x": 0, "y": 100, "width": 200, "height": 90, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "#a5d8ff", "fillStyle": "hachure", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a0", "roundness": {"type": 3}, "seed": 1650020353, "isDeleted": false, "boundElements": [{"type": "text", "id": "pnuRk4kKueWVrnuFI29bD"}, {"id": "a1", "type": "arrow"}]},
		{"id": "api", "type": "rectangle", "x": 340, "y": 100, "width": 200, "height": 90, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "#b2f2bb", "fillStyle": "hachure", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a1", "roundness": {"type": 3}, "seed": 111438991, "isDeleted": false, "boundElements": [{"type": "text", "id": "_UCAFC3mMXVV1YxzWkJMU"}, {"id": "a1", "type": "arrow"}, {"id": "a2", "type": "arrow"}, {"id": "a3", "type": "arrow"}]},
		{"id": "db", "type": "rectangle", "x": 680, "y": 0, "width": 200, "height": 90, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "#ffec99", "fillStyle": "hachure", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a2", "roundness": {"type": 3}, "seed": 1972479969, "isDeleted": false, "boundElements": [{"type": "text", "id": "few4Un2ynEvfk0pUbsYQJ"}, {"id": "a2", "type": "arrow"}]},
		{"id": "cache", "type": "rectangle", "x": 680, "y": 200, "width": 200, "height": 90, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "#ffc9c9", "fillStyle": "hachure", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a3", "roundness": {"type": 3}, "seed": 598082223, "isDeleted": false, "boundElements": [{"type": "text", "id": "AQtdIeggjHpQMPUwscVoS"}, {"id": "a3", "type": "arrow"}]},
		{"id": "a1", "type": "arrow", "x": 200, "y": 145, "width": 140, "height": 0, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a4", "roundness": null, "seed": 1404306369, "isDeleted": false, "boundElements": [{"type": "text", "id": "_MzUiWPemIMBgP4YRnb7v"}], "points": [[0.5, 0], [139.5, 0]], "lastCommittedPoint": null, "startBinding": {"elementId": "browser", "focus": 0, "gap": 1}, "endBinding": {"elementId": "api", "focus": 0, "gap": 1}, "startArrowhead": null, "endArrowhead": "arrow", "elbowed": false},
		{"id": "a2", "type": "arrow", "x": 540, "y": 130, "width": 140, "height": 85, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a5", "roundness": null, "seed": 1951388879, "isDeleted": false, "boundElements": null, "points": [[0.5, -0.5], [139.5, -84.5]], "lastCommittedPoint": null, "startBinding": {"elementId": "api", "focus": 0.432432432432433, "gap": 1}, "endBinding": {"elementId": "db", "focus": 0.5743243243243239, "gap": 1}, "startArrowhead": null, "endArrowhead": "arrow", "elbowed": false},
		{"id": "a3", "type": "arrow", "x": 540, "y": 160, "width": 140, "height": 85, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a6", "roundness": null, "seed": 417325985, "isDeleted": false, "boundElements": null, "points": [[0.5, 0.5], [139.5, 84.5]], "lastCommittedPoint": null, "startBinding": {"elementId": "api", "focus": -0.43243243243243235, "gap": 1}, "endBinding": {"elementId": "cache", "focus": -0.574324324324324, "gap": 1}, "startArrowhead": null, "endArrowhead": "arrow", "elbowed": false},
		{"id": "note", "type": "text", "x": 330, "y": 290, "width": 314, "height": 50, "angle": 0, "strokeColor": "#e03131", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a7", "roundness": null, "seed": 1346003695, "isDeleted": false, "boundElements": null, "text": "check the cache first,\nthen fall back to the database", "fontSize": 20, "fontFamily": 5, "textAlign": "left", "verticalAlign": "top", "containerId": null, "originalText": "check the cache first,\nthen fall back to the database", "autoResize": true, "lineHeight": 1.25},
		{"id": "ring", "type": "ellipse", "x": 650, "y": 175, "width": 260, "height": 140, "angle": 0, "strokeColor": "#e03131", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "dashed", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a8", "roundness": null, "seed": 826591105, "isDeleted": false, "boundElements": null},
		{"id": "pnuRk4kKueWVrnuFI29bD", "type": "text", "x": 59.341796875, "y": 130, "width": 81.31640625, "height": 30, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "a9", "roundness": null, "seed": 1047721697, "isDeleted": false, "boundElements": null, "text": "Browser", "fontSize": 24, "fontFamily": 5, "textAlign": "center", "verticalAlign": "middle", "containerId": "browser", "originalText": "Browser", "autoResize": true, "lineHeight": 1.25},
		{"id": "_UCAFC3mMXVV1YxzWkJMU", "type": "text", "x": 420.6640625, "y": 130, "width": 38.671875, "height": 30, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "aA", "roundness": null, "seed": 831746753, "isDeleted": false, "boundElements": null, "text": "API", "fontSize": 24, "fontFamily": 5, "textAlign": "center", "verticalAlign": "middle", "containerId": "api", "originalText": "API", "autoResize": true, "lineHeight": 1.25},
		{"id": "few4Un2ynEvfk0pUbsYQJ", "type": "text", "x": 739.330078125, "y": 30, "width": 81.33984375, "height": 30, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "aB", "roundness": null, "seed": 117011105, "isDeleted": false, "boundElements": null, "text": "Postgres", "fontSize": 24, "fontFamily": 5, "textAlign": "center", "verticalAlign": "middle", "containerId": "db", "originalText": "Postgres", "autoResize": true, "lineHeight": 1.25},
		{"id": "AQtdIeggjHpQMPUwscVoS", "type": "text", "x": 752.666015625, "y": 230, "width": 54.66796875, "height": 30, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "aC", "roundness": null, "seed": 1666479745, "isDeleted": false, "boundElements": null, "text": "Redis", "fontSize": 24, "fontFamily": 5, "textAlign": "center", "verticalAlign": "middle", "containerId": "cache", "originalText": "Redis", "autoResize": true, "lineHeight": 1.25},
		{"id": "_MzUiWPemIMBgP4YRnb7v", "type": "text", "x": 248.4931640625, "y": 133.75, "width": 43.013671875, "height": 22.5, "angle": 0, "strokeColor": "#1e1e1e", "backgroundColor": "transparent", "fillStyle": "solid", "strokeWidth": 2, "strokeStyle": "solid", "roughness": 1, "opacity": 100, "groupIds": [], "frameId": null, "index": "aD", "roundness": null, "seed": 694419041, "isDeleted": false, "boundElements": null, "text": "JSON", "fontSize": 18, "fontFamily": 5, "textAlign": "center", "verticalAlign": "middle", "containerId": "a1", "originalText": "JSON", "autoResize": true, "lineHeight": 1.25},
	],
	appState: { viewBackgroundColor: "#ffffff" },
	files: {},
};

const LazyWhiteboard = React.lazy(() =>
	import("@/components/ui/slide-cn/whiteboard").then((mod) => ({ default: mod.Whiteboard })),
);

export function WhiteboardDemo(props: WhiteboardProps) {
	return (
		<React.Suspense fallback={<div className="aspect-video w-full" />}>
			<LazyWhiteboard
				aria-label="Hand-drawn sketch: browser to API, then Postgres and Redis"
				scene={sampleScene}
				{...props}
			/>
		</React.Suspense>
	);
}
