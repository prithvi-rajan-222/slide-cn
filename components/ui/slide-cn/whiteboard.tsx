"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useOptionalDeck } from "@/components/ui/slide-cn/deck";

/**
 * Whiteboard
 *
 * An Excalidraw drawing on a slide.
 *
 * - By default it shows a saved `.excalidraw` scene as a static, sharp SVG that
 *   follows the light or dark scheme of the deck it is in. No editor is mounted.
 * - With `live` it mounts the Excalidraw editor, so you can draw on the slide
 *   during the talk. Give it a `name` and the drawing survives slide changes.
 *   Esc (with no tool, text box or menu open) or the "Done drawing" button hands the keyboard
 *   back to the deck.
 *
 * Excalidraw is large and browser-only. It is imported on demand, with its
 * stylesheet. Call `preloadWhiteboard()` when the deck starts so the slide does
 * not wait for it mid-talk.
 *
 * Usage:
 * ```tsx
 * import scene from "./architecture.excalidraw.json";
 *
 * <Whiteboard scene={scene} aria-label="Request flow" />
 * <Whiteboard live name="scratch" className="aspect-auto h-full" />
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
	/**
	 * Defaults to the scheme of the tokens around the whiteboard: dark when `--background`
	 * is darker than `--foreground`. A deck with its own tokens is followed, not the page.
	 */
	theme?: "light" | "dark";
	/** Live mode only. Called with the scene on every change, which is often: debounce before saving. */
	onSceneChange?: (scene: WhiteboardScene) => void;
};

const DEV = process.env.NODE_ENV !== "production";
const EXPORT_PADDING = 12;

let libraryPromise: Promise<ExcalidrawModule> | null = null;
let stylesPromise: Promise<unknown> | null = null;

/** One request for the library, shared by every Whiteboard. A failed request is not kept, so it can be retried. */
function loadExcalidraw(withStyles: boolean) {
	libraryPromise ??= import("@excalidraw/excalidraw").catch((error) => {
		libraryPromise = null;
		throw error;
	});
	if (!withStyles) return libraryPromise;
	stylesPromise ??= (
		// A stylesheet has types in some setups (Vite) and none in others (Next), so not @ts-expect-error.
		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-ignore
		import("@excalidraw/excalidraw/index.css") as Promise<unknown>
	).catch((error) => {
		stylesPromise = null;
		throw error;
	});
	return Promise.all([libraryPromise, stylesPromise]).then(([mod]) => mod);
}

/**
 * Start downloading Excalidraw now. Call it once when the deck starts (for example in
 * an effect next to `<Deck>`), so a whiteboard slide appears without a wait.
 */
function preloadWhiteboard() {
	if (typeof window === "undefined") return;
	loadExcalidraw(true).catch(() => {
		// The whiteboard itself reports the failure and offers a retry.
	});
}

function useExcalidraw(withStyles: boolean) {
	const [state, setState] = React.useState<{
		mod: ExcalidrawModule | null;
		failed: boolean;
	}>({ mod: null, failed: false });
	const [attempt, setAttempt] = React.useState(0);

	React.useEffect(() => {
		let current = true;
		loadExcalidraw(withStyles).then(
			(mod) => {
				if (current) setState({ mod, failed: false });
			},
			(error) => {
				if (DEV) console.error("Whiteboard: Excalidraw could not be loaded.", error);
				if (current) setState({ mod: null, failed: true });
			},
		);
		return () => {
			current = false;
		};
	}, [withStyles, attempt]);

	const retry = React.useCallback(() => {
		setState({ mod: null, failed: false });
		setAttempt((count) => count + 1);
	}, []);

	// Some bundlers remember a failed chunk, so a second failure needs a page reload.
	return { ...state, retry: attempt === 0 ? retry : undefined };
}

type Scheme = "light" | "dark";

const luminanceCache = new Map<string, number | null>();
let luminanceContext: CanvasRenderingContext2D | null | undefined;

/** Relative luminance of any CSS colour the browser can paint, or null when it is transparent. */
function luminance(color: string) {
	const cached = luminanceCache.get(color);
	if (cached !== undefined) return cached;
	if (luminanceContext === undefined) {
		const canvas = document.createElement("canvas");
		canvas.width = canvas.height = 1;
		luminanceContext = canvas.getContext("2d", { willReadFrequently: true });
	}
	let value: number | null = null;
	const context = luminanceContext;
	if (context) {
		// The canvas does the colour maths, so oklch, color-mix and the rest all work.
		context.clearRect(0, 0, 1, 1);
		context.fillStyle = color;
		context.fillRect(0, 0, 1, 1);
		const [r, g, b, alpha] = context.getImageData(0, 0, 1, 1).data;
		if (alpha > 0) {
			const linear = (channel: number) => {
				const c = channel / 255;
				return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
			};
			value = 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
		}
	}
	luminanceCache.set(color, value);
	return value;
}

/**
 * Light or dark, as the whiteboard itself sees it. The probe is painted with the
 * `--background` and `--foreground` tokens in scope: when the background is the darker
 * of the two, the scheme is dark. That is true for a deck that sets its own tokens
 * whatever the page around it does. Without tokens it falls back to the nearest
 * `.dark` or `.light` ancestor.
 */
function readScheme(probe: HTMLElement | null): Scheme {
	if (probe) {
		const style = getComputedStyle(probe);
		const background = luminance(style.backgroundColor);
		const foreground = luminance(style.color);
		if (background !== null && foreground !== null && background !== foreground) {
			return background < foreground ? "dark" : "light";
		}
		const scoped = probe.closest(".dark, .light");
		if (scoped) return scoped.classList.contains("dark") ? "dark" : "light";
	}
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

const SCHEME_ATTRIBUTES = ["class", "style", "data-theme"];

function useScheme(probeRef: React.RefObject<HTMLElement | null>, theme?: Scheme) {
	const subscribe = React.useCallback(
		(onChange: () => void) => {
			// Tokens change when an ancestor changes its class or inline style. Watch only
			// those elements, and wait for a pause: motion rewrites an ancestor's style on
			// every frame of a slide transition.
			let timer: ReturnType<typeof setTimeout> | undefined;
			const observer = new MutationObserver(() => {
				clearTimeout(timer);
				timer = setTimeout(onChange, 80);
			});
			for (let el = probeRef.current?.parentElement; el; el = el.parentElement) {
				observer.observe(el, { attributes: true, attributeFilter: SCHEME_ATTRIBUTES });
			}
			return () => {
				clearTimeout(timer);
				observer.disconnect();
			};
		},
		[probeRef],
	);
	const scheme = React.useSyncExternalStore<Scheme>(
		subscribe,
		() => readScheme(probeRef.current),
		() => "light",
	);
	return theme ?? scheme;
}

/** The shape of the drawing, read from the scene itself so the box is the right size before the library arrives. */
function sceneRatio(scene?: WhiteboardScene) {
	if (!scene || !Array.isArray(scene.elements)) return undefined;
	let left = Infinity;
	let top = Infinity;
	let right = -Infinity;
	let bottom = -Infinity;
	for (const element of scene.elements as unknown[]) {
		if (!element || typeof element !== "object") continue;
		const { x, y, width, height, isDeleted } = element as Record<string, unknown>;
		if (isDeleted || typeof x !== "number" || typeof y !== "number") continue;
		const w = typeof width === "number" ? width : 0;
		const h = typeof height === "number" ? height : 0;
		left = Math.min(left, x, x + w);
		right = Math.max(right, x, x + w);
		top = Math.min(top, y, y + h);
		bottom = Math.max(bottom, y, y + h);
	}
	const width = right - left + EXPORT_PADDING * 2;
	const height = bottom - top + EXPORT_PADDING * 2;
	if (!Number.isFinite(width) || !Number.isFinite(height) || height <= 0 || width <= 0) return undefined;
	return `${Math.round(width)} / ${Math.round(height)}`;
}

/** Drawings made in live mode, kept for as long as the page is open. */
const drawings = new Map<string, WhiteboardScene>();

const messageButton =
	"rounded-md border bg-background px-3 py-1.5 text-sm font-medium text-foreground outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50";

function WhiteboardLoadError({ retry }: { retry?: () => void }) {
	return retry ? (
		<WhiteboardMessage onRetry={retry}>The whiteboard could not load.</WhiteboardMessage>
	) : (
		<WhiteboardMessage onRetry={() => window.location.reload()} action="Reload the page">
			The whiteboard still could not load.
		</WhiteboardMessage>
	);
}

function WhiteboardMessage({
	children,
	onRetry,
	action = "Try again",
}: {
	children: React.ReactNode;
	onRetry?: () => void;
	action?: string;
}) {
	return (
		<div
			data-slot="whiteboard-message"
			className="flex size-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-6 text-center text-base text-muted-foreground"
		>
			<p>{children}</p>
			{onRetry ? (
				<button type="button" onClick={onRetry} className={messageButton}>
					{action}
				</button>
			) : null}
		</div>
	);
}

function WhiteboardStatic({
	scene,
	theme,
}: {
	scene?: WhiteboardScene;
	theme: "light" | "dark";
}) {
	const { mod, failed, retry } = useExcalidraw(false);
	const hostRef = React.useRef<HTMLDivElement>(null);
	const [broken, setBroken] = React.useState<WhiteboardScene | null>(null);

	React.useEffect(() => {
		const host = hostRef.current;
		if (!mod || !host || !scene) return;
		let current = true;

		const draw = async () => {
			const elements = mod
				.restoreElements(scene.elements as ExcalidrawElements, null)
				.filter((element) => !element.isDeleted);
			const files = (scene.files ?? null) as ExcalidrawFiles;
			// Drawing the text to a canvas first makes Excalidraw register its fonts with the
			// page. The SVG can then use them by name instead of inlining them, which would
			// need a web worker that not every bundler can build.
			const text = elements.filter((element) => element.type === "text");
			if (text.length > 0) {
				await mod.exportToCanvas({ elements: text, files: null, maxWidthOrHeight: 64 });
			}
			const svg: SVGSVGElement = await mod.exportToSvg({
				elements,
				files,
				exportPadding: EXPORT_PADDING,
				skipInliningFonts: true,
				appState: {
					...scene.appState,
					// The slide is the background, so the drawing sits on any theme or gradient.
					exportBackground: false,
					exportWithDarkMode: theme === "dark",
				},
			});
			// Let the viewBox scale the drawing to the box, whatever size it was drawn at.
			svg.removeAttribute("width");
			svg.removeAttribute("height");
			svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
			svg.setAttribute("aria-hidden", "true");
			svg.style.width = "100%";
			svg.style.height = "100%";
			svg.style.display = "block";
			return svg;
		};

		draw().then(
			(svg) => {
				if (current) host.replaceChildren(svg);
			},
			(error) => {
				if (DEV) console.error("Whiteboard: this scene could not be drawn. Is it a valid .excalidraw file?", error);
				if (current) setBroken(scene);
			},
		);
		return () => {
			current = false;
		};
	}, [mod, scene, theme]);

	if (failed) {
		return <WhiteboardLoadError retry={retry} />;
	}
	if (scene && broken === scene) {
		return <WhiteboardMessage>This drawing could not be shown.</WhiteboardMessage>;
	}
	return <div ref={hostRef} data-slot="whiteboard-drawing" className="size-full" />;
}

/** Keeps a crash inside the editor from taking the deck down with it. */
class WhiteboardBoundary extends React.Component<
	{ children: React.ReactNode },
	{ failed: boolean }
> {
	state = { failed: false };

	static getDerivedStateFromError() {
		return { failed: true };
	}

	componentDidCatch(error: unknown) {
		if (DEV) console.error("Whiteboard: the editor crashed.", error);
	}

	render() {
		if (this.state.failed) {
			return (
				<WhiteboardMessage onRetry={() => this.setState({ failed: false })}>
					The whiteboard stopped working.
				</WhiteboardMessage>
			);
		}
		return this.props.children;
	}
}

function WhiteboardLive({
	scene,
	name,
	theme,
	onSceneChange,
	apiRef,
}: {
	scene?: WhiteboardScene;
	name?: string;
	theme: "light" | "dark";
	onSceneChange?: (scene: WhiteboardScene) => void;
	apiRef: React.RefObject<ExcalidrawApi | null>;
}) {
	const { mod, failed, retry } = useExcalidraw(true);
	// Read once: Excalidraw owns the scene after it mounts.
	const [initial] = React.useState(() => (name && drawings.get(name)) || scene);
	const [api, setApi] = React.useState<ExcalidrawApi | null>(null);

	// Check the scene before handing it over: a broken one starts an empty board instead of crashing.
	const initialData = React.useMemo(() => {
		if (!mod) return null;
		let elements: ReturnType<ExcalidrawModule["restoreElements"]> = [];
		try {
			elements = mod.restoreElements((initial?.elements ?? []) as ExcalidrawElements, null);
		} catch (error) {
			if (DEV) console.error("Whiteboard: this scene could not be opened. Starting with an empty board.", error);
		}
		return {
			elements,
			files: (initial?.files ?? undefined) as NonNullable<ExcalidrawFiles> | undefined,
			appState: { ...initial?.appState, viewBackgroundColor: "transparent" },
		};
	}, [mod, initial]);

	React.useEffect(() => {
		apiRef.current = api;
		return () => {
			apiRef.current = null;
		};
	}, [api, apiRef]);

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

	if (failed) {
		return <WhiteboardLoadError retry={retry} />;
	}
	if (!mod || !initialData) return null;
	const { Excalidraw } = mod;

	return (
		<WhiteboardBoundary>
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
		</WhiteboardBoundary>
	);
}

function Whiteboard({
	scene,
	live = false,
	name,
	theme: themeProp,
	onSceneChange,
	className,
	style,
	...props
}: WhiteboardProps) {
	const rootRef = React.useRef<HTMLDivElement>(null);
	const apiRef = React.useRef<ExcalidrawApi | null>(null);
	const probeRef = React.useRef<HTMLSpanElement>(null);
	const theme = useScheme(probeRef, themeProp);
	// A slide drawn as a still (a printed page, the presenter's next-slide preview) gets
	// a picture of the board, with what was drawn on it so far, and no editor.
	const still = useOptionalDeck()?.static === true;
	const editing = live && !still;
	const ratio = React.useMemo(() => (live ? undefined : sceneRatio(scene)), [live, scene]);

	/** Hand the keyboard back to the deck. */
	const leave = React.useCallback(() => {
		const root = rootRef.current;
		const deck = root?.closest<HTMLElement>("[data-slot='deck']");
		if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
		deck?.focus({ preventScroll: true });
	}, []);

	React.useEffect(() => {
		const root = rootRef.current;
		if (!editing || !root) return;
		const onKeyDown = (event: KeyboardEvent) => {
			const target = event.target as Element | null;
			const typing = Boolean(target?.closest("input, textarea, select, [contenteditable]"));

			if (event.key === "Escape") {
				// Esc first belongs to Excalidraw: it closes a menu, drops a tool, finishes a
				// line. With nothing left to cancel, it leaves the whiteboard.
				const state = apiRef.current?.getAppState();
				if (typing || !state) return;
				const idle =
					state.activeTool.type === "selection" &&
					!state.editingTextElement &&
					!state.newElement &&
					!state.multiElement &&
					!state.openMenu &&
					!state.openPopup &&
					!state.openDialog;
				// After Excalidraw has had the key: it puts focus back on its canvas.
				if (idle) window.setTimeout(leave, 0);
				return;
			}

			// Excalidraw uses the arrow keys (nudge a shape) and Space (pan). Mark those
			// presses as handled so the deck does not also change slide while you draw.
			if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== " ") return;
			// Typing a space into a text box or pressing a button must keep working.
			if (typing || target?.closest("button, a[href]")) return;
			event.preventDefault();
		};
		root.addEventListener("keydown", onKeyDown);
		return () => root.removeEventListener("keydown", onKeyDown);
	}, [editing, leave]);

	return (
		<div
			ref={rootRef}
			data-slot="whiteboard"
			data-mode={editing ? "live" : "static"}
			role={editing ? "group" : "img"}
			className={cn(
				"relative isolate max-h-full min-h-0 w-full min-w-0",
				live
					? "flex aspect-video flex-col overflow-hidden rounded-xl border"
					: "aspect-(--whiteboard-ratio,16/9)",
				className,
			)}
			style={
				ratio ? ({ "--whiteboard-ratio": ratio, ...style } as React.CSSProperties) : style
			}
			{...props}
		>
			{/* Never seen. It carries the tokens in scope, so the scheme can be read from them. */}
			<span
				ref={probeRef}
				aria-hidden
				data-slot="whiteboard-scheme"
				className="hidden bg-background text-foreground"
			/>
			{editing ? (
				<>
					<div data-slot="whiteboard-editor" data-no-swipe="" className="relative min-h-0 flex-1">
						<WhiteboardLive
							scene={scene}
							name={name}
							theme={theme}
							onSceneChange={onSceneChange}
							apiRef={apiRef}
						/>
					</div>
					{/* Outside the editor on purpose: a place to click, tap or swipe to get back to the slides. */}
					<div
						data-slot="whiteboard-bar"
						// Stepped through a variable, so a size class passed down still wins.
						className="flex items-center justify-between gap-3 border-t bg-background px-3 py-1.5 text-[length:var(--whiteboard-bar-size)] text-muted-foreground [--whiteboard-bar-size:1rem] @5xl/slide:[--whiteboard-bar-size:1.125rem]"
					>
						<span className="min-w-0 truncate">Esc returns to the slides.</span>
						<button
							type="button"
							onClick={leave}
							className="shrink-0 rounded-md border bg-background px-3 py-1 font-medium text-foreground outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
						>
							Done drawing
						</button>
					</div>
				</>
			) : (
				<WhiteboardStatic scene={(live && name && drawings.get(name)) || scene} theme={theme} />
			)}
		</div>
	);
}

export { Whiteboard, preloadWhiteboard };
export type { WhiteboardProps, WhiteboardScene };
