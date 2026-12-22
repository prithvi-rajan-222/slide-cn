"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Whiteboard
 *
 * An Excalidraw drawing on a slide.
 *
 * - By default it shows a saved `.excalidraw` scene as a static, sharp SVG that
 *   follows the light or dark theme. No editor is mounted.
 * - With `live` it mounts the Excalidraw editor, so you can draw on the slide
 *   during the talk. Give it a `name` and the drawing survives slide changes.
 *
 * Excalidraw is large and browser-only. It is imported on demand, with its
 * stylesheet, the first time a Whiteboard is shown, so it costs nothing on
 * slides that do not use it.
 *
 * Usage:
 * ```tsx
 * import scene from "./architecture.excalidraw.json";
 *
 * <Whiteboard scene={scene} aria-label="Request flow" />
 * <Whiteboard live name="scratch" className="h-full" />
 * ```
 */

type ExcalidrawModule = typeof import("@excalidraw/excalidraw");
type ExcalidrawElements = Parameters<ExcalidrawModule["restoreElements"]>[0];
type ExcalidrawApi = Parameters<
	NonNullable<React.ComponentProps<ExcalidrawModule["Excalidraw"]>["excalidrawAPI"]>
>[0];
type ExcalidrawFiles = Parameters<ExcalidrawModule["exportToSvg"]>[0]["files"];

/** The contents of an `.excalidraw` file. Only `elements` is required. */
type WhiteboardScene = {
	elements: readonly object[];
	appState?: object | null;
	files?: object | null;
};

type WhiteboardProps = Omit<React.ComponentProps<"div">, "children"> & {
	/** A saved scene: the parsed JSON of an `.excalidraw` file. */
	scene?: WhiteboardScene;
	/** Mount the editor so the presenter can draw. Without it the scene is a static SVG. */
	live?: boolean;
	/**
	 * Live mode only. Keeps what was drawn while the page stays open, so moving to
	 * another slide and back does not wipe it. Use a different name per whiteboard.
	 */
	name?: string;
	/** Defaults to the page theme (a `dark` class on `<html>`). */
	theme?: "light" | "dark";
	/** Live mode only. Called with the scene whenever the drawing changes. */
	onSceneChange?: (scene: WhiteboardScene) => void;
};

let excalidrawPromise: Promise<ExcalidrawModule> | null = null;

/** One request for the library, shared by every Whiteboard in the deck. */
function loadExcalidraw(withStyles: boolean) {
	excalidrawPromise ??= import("@excalidraw/excalidraw");
	if (!withStyles) return excalidrawPromise;
	return Promise.all([
		excalidrawPromise,
		// A stylesheet has types in some setups (Vite) and none in others (Next), so not @ts-expect-error.
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-ignore
		import("@excalidraw/excalidraw/index.css"),
	]).then(([mod]) => mod);
}

function useExcalidraw(withStyles: boolean) {
	const [mod, setMod] = React.useState<ExcalidrawModule | null>(null);
	React.useEffect(() => {
		let current = true;
		loadExcalidraw(withStyles).then((loaded) => {
			if (current) setMod(loaded);
		});
		return () => {
			current = false;
		};
	}, [withStyles]);
	return mod;
}

function subscribeToTheme(onChange: () => void) {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["class"],
	});
	return () => observer.disconnect();
}

function usePageTheme(theme?: "light" | "dark") {
	const dark = React.useSyncExternalStore(
		subscribeToTheme,
		() => document.documentElement.classList.contains("dark"),
		() => false,
	);
	return theme ?? (dark ? "dark" : "light");
}

/** Drawings made in live mode, kept for as long as the page is open. */
const drawings = new Map<string, WhiteboardScene>();

function WhiteboardStatic({
	scene,
	theme,
}: {
	scene?: WhiteboardScene;
	theme: "light" | "dark";
}) {
	const mod = useExcalidraw(false);
	const hostRef = React.useRef<HTMLDivElement>(null);

	React.useEffect(() => {
		const host = hostRef.current;
		if (!mod || !host || !scene) return;
		let current = true;
		const elements = mod
			.restoreElements(scene.elements as ExcalidrawElements, null)
			.filter((element) => !element.isDeleted);
		mod
			.exportToSvg({
				elements,
				files: (scene.files ?? null) as ExcalidrawFiles,
				exportPadding: 12,
				appState: {
					...scene.appState,
					// The slide is the background, so the drawing sits on any theme or gradient.
					exportBackground: false,
					exportWithDarkMode: theme === "dark",
				},
			})
			.then((svg: SVGSVGElement) => {
				if (!current) return;
				// Let the viewBox scale the drawing to the box, whatever size it was drawn at.
				svg.removeAttribute("width");
				svg.removeAttribute("height");
				svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
				svg.setAttribute("aria-hidden", "true");
				svg.style.width = "100%";
				svg.style.height = "100%";
				svg.style.display = "block";
				host.replaceChildren(svg);
				const { width, height } = svg.viewBox.baseVal;
				// Without a height from the parent, take the drawing's own shape.
				if (width && height && host.parentElement) {
					host.parentElement.style.setProperty(
						"--whiteboard-ratio",
						`${width} / ${height}`,
					);
				}
			});
		return () => {
			current = false;
		};
	}, [mod, scene, theme]);

	return <div ref={hostRef} data-slot="whiteboard-drawing" className="size-full" />;
}

function WhiteboardLive({
	scene,
	name,
	theme,
	onSceneChange,
}: {
	scene?: WhiteboardScene;
	name?: string;
	theme: "light" | "dark";
	onSceneChange?: (scene: WhiteboardScene) => void;
}) {
	const mod = useExcalidraw(true);
	// Read once: Excalidraw owns the scene after it mounts.
	const [initial] = React.useState(() => (name && drawings.get(name)) || scene);
	const [initialData] = React.useState(() => ({
		elements: (initial?.elements ?? []) as ExcalidrawElements,
		files: (initial?.files ?? undefined) as NonNullable<ExcalidrawFiles> | undefined,
		appState: { ...initial?.appState, viewBackgroundColor: "transparent" },
	}));
	const [api, setApi] = React.useState<ExcalidrawApi | null>(null);

	// Fit the drawing to the frame once the editor has measured itself.
	React.useEffect(() => {
		if (!api) return;
		const frame = requestAnimationFrame(() => {
			if (api.getSceneElements().length === 0) return;
			api.scrollToContent(undefined, {
				fitToViewport: true,
				viewportZoomFactor: 0.8,
				maxZoom: 1.5,
				animate: false,
			});
		});
		return () => cancelAnimationFrame(frame);
	}, [api]);

	if (!mod) return null;
	const { Excalidraw } = mod;

	return (
		<Excalidraw
			initialData={initialData}
			excalidrawAPI={setApi}
			theme={theme}
			UIOptions={{
				canvasActions: {
					changeViewBackgroundColor: false,
					toggleTheme: false,
					loadScene: false,
					saveToActiveFile: false,
				},
			}}
			onChange={(elements, _appState, files) => {
				if (!name && !onSceneChange) return;
				const next: WhiteboardScene = { elements, files };
				if (name) drawings.set(name, next);
				onSceneChange?.(next);
			}}
		/>
	);
}

function Whiteboard({
	scene,
	live = false,
	name,
	theme: themeProp,
	onSceneChange,
	className,
	...props
}: WhiteboardProps) {
	const rootRef = React.useRef<HTMLDivElement>(null);
	const theme = usePageTheme(themeProp);

	// Excalidraw uses the arrow keys (nudge a shape) and Space (pan). Mark those
	// presses as handled so the deck does not also change slide while you draw.
	React.useEffect(() => {
		const root = rootRef.current;
		if (!live || !root) return;
		const claim = (event: KeyboardEvent) => {
			if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== " ") return;
			const target = event.target as Element | null;
			// Typing a space into a text box or pressing a button must keep working.
			if (target?.closest("input, textarea, select, button, a[href], [contenteditable]")) return;
			event.preventDefault();
		};
		root.addEventListener("keydown", claim);
		return () => root.removeEventListener("keydown", claim);
	}, [live]);

	return (
		<div
			ref={rootRef}
			data-slot="whiteboard"
			data-mode={live ? "live" : "static"}
			data-no-swipe={live ? "" : undefined}
			role={live ? "group" : "img"}
			className={cn(
				"relative isolate max-h-full min-h-0 w-full min-w-0",
				live
					? "aspect-video overflow-hidden rounded-xl border"
					: "aspect-(--whiteboard-ratio,16/9)",
				className,
			)}
			{...props}
		>
			{live ? (
				<WhiteboardLive
					scene={scene}
					name={name}
					theme={theme}
					onSceneChange={onSceneChange}
				/>
			) : (
				<WhiteboardStatic scene={scene} theme={theme} />
			)}
		</div>
	);
}

export { Whiteboard };
export type { WhiteboardProps, WhiteboardScene };
