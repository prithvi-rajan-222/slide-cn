"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { RotateCcw } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { useOptionalDeck } from "@/components/ui/slide-cn/deck"

/**
 * Terminal
 *
 * A terminal window that plays a CLI session when the slide appears: each
 * `TerminalCommand` is typed out, then the `TerminalOutput` after it is shown,
 * then the next command starts.
 *
 * - Steps run in the order they appear in the document. Nothing is passed down
 *   by index, so steps can be wrapped in fragments or your own components.
 * - Steps that have not run yet are invisible but keep their space, so the
 *   window does not grow or jump while it plays.
 * - `animate={false}`, `prefers-reduced-motion`, printing and a slide drawn as a
 *   still by the deck (print view, presenter preview) all render the finished
 *   session straight away.
 *
 * Usage:
 * ```tsx
 * <Terminal>
 * 	<TerminalHeader>
 * 		<TerminalTitle>zsh</TerminalTitle>
 * 	</TerminalHeader>
 * 	<TerminalContent>
 * 		<TerminalCommand>pnpm dlx shadcn@latest add @slide-cn/terminal</TerminalCommand>
 * 		<TerminalOutput>Done in 2.1s</TerminalOutput>
 * 	</TerminalContent>
 * </Terminal>
 * ```
 */

type StepStatus = "pending" | "running" | "done"

type SequenceState = {
	steps: HTMLElement[]
	active: number
	run: number
	ready: boolean
}

type SequenceAction =
	| { type: "register"; el: HTMLElement }
	| { type: "unregister"; el: HTMLElement }
	| { type: "complete"; el: HTMLElement }
	| { type: "ready" }
	| { type: "replay" }

function byDocumentOrder(a: HTMLElement, b: HTMLElement) {
	if (a === b) return 0
	return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
}

function sequenceReducer(state: SequenceState, action: SequenceAction): SequenceState {
	switch (action.type) {
		case "register": {
			if (state.steps.includes(action.el)) return state
			const steps = [...state.steps, action.el].sort(byDocumentOrder)
			// A step that mounts above the one that is playing counts as already played,
			// so the steps after it do not run again.
			const active = steps.indexOf(action.el) < state.active ? state.active + 1 : state.active
			return { ...state, steps, active }
		}
		case "unregister": {
			const index = state.steps.indexOf(action.el)
			if (index === -1) return state
			return {
				...state,
				steps: state.steps.filter((el) => el !== action.el),
				active: index < state.active ? state.active - 1 : state.active,
			}
		}
		case "complete": {
			if (state.steps[state.active] !== action.el) return state
			return { ...state, active: state.active + 1 }
		}
		case "ready":
			return state.ready ? state : { ...state, ready: true }
		case "replay":
			return { ...state, active: 0, run: state.run + 1 }
	}
}

type TerminalContextValue = {
	animated: boolean
	speed: number
	run: number
	state: "playing" | "done"
	steps: HTMLElement[]
	active: number
	dispatch: React.Dispatch<SequenceAction>
	contentRef: React.RefObject<HTMLDivElement | null>
	replay: () => void
}

const TerminalContext = React.createContext<TerminalContextValue | null>(null)

function useTerminalContext(part: string) {
	const ctx = React.useContext(TerminalContext)
	if (!ctx) throw new Error(`${part} must be used inside Terminal`)
	return ctx
}

/** Replay the session, or read whether it is still playing, from inside a `Terminal`. */
function useTerminal() {
	const { replay, state } = useTerminalContext("useTerminal")
	return { replay, state }
}

const STATIC_QUERY = "(prefers-reduced-motion: reduce), print"

function subscribeStatic(onChange: () => void) {
	const query = window.matchMedia(STATIC_QUERY)
	query.addEventListener("change", onChange)
	return () => query.removeEventListener("change", onChange)
}

/** True when the session should not animate: reduced motion, or the page is being printed. */
function usePrefersStatic() {
	return React.useSyncExternalStore(
		subscribeStatic,
		() => window.matchMedia(STATIC_QUERY).matches,
		() => false
	)
}

/** Registers a step with the terminal and reports where it is in the sequence. */
function useTerminalStep(part: string, forwardedRef?: React.Ref<HTMLDivElement>) {
	const ctx = useTerminalContext(part)
	const { dispatch, contentRef, steps, active, animated } = ctx
	const [el, setEl] = React.useState<HTMLElement | null>(null)

	// Register from the ref callback so every step is known before the first effects run.
	const ref = React.useCallback(
		(node: HTMLElement | null) => {
			if (!node) return
			setEl(node)
			dispatch({ type: "register", el: node })
			return () => {
				dispatch({ type: "unregister", el: node })
				setEl(null)
			}
		},
		[dispatch]
	)

	// The consumer's ref is kept apart from the registration ref, so passing one
	// (even a new function each render) never re-registers the step.
	React.useEffect(() => {
		if (!el || !forwardedRef) return
		if (typeof forwardedRef === "function") {
			const cleanup = forwardedRef(el as HTMLDivElement)
			return typeof cleanup === "function" ? cleanup : () => void forwardedRef(null)
		}
		forwardedRef.current = el as HTMLDivElement
		return () => {
			forwardedRef.current = null
		}
	}, [el, forwardedRef])

	const index = el ? steps.indexOf(el) : -1
	let status: StepStatus = "pending"
	if (!animated) status = "done"
	else if (index !== -1 && index < active) status = "done"
	else if (index !== -1 && index === active) status = "running"

	const complete = React.useCallback(() => {
		if (el) dispatch({ type: "complete", el })
	}, [el, dispatch])

	// Keep the step in view by scrolling the terminal body only (never the slide).
	const reveal = React.useCallback(() => {
		const content = contentRef.current
		if (!content || !el) return
		const bottom =
			el.getBoundingClientRect().bottom -
			content.getBoundingClientRect().top +
			content.scrollTop +
			parseFloat(getComputedStyle(content).paddingBottom || "0")
		if (bottom > content.scrollTop + content.clientHeight) {
			content.scrollTop = bottom - content.clientHeight
		}
	}, [el, contentRef])

	return {
		ref,
		status,
		complete,
		reveal,
		animated,
		run: ctx.run,
		speed: ctx.speed,
		isLast: index !== -1 && index === steps.length - 1,
	}
}

const terminalVariants = cva(
	[
		"isolate flex max-h-full min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-xl border bg-card text-left font-mono text-card-foreground shadow-xl",
		// The size steps through a variable, so a plain `text-*` class on the root or the content wins.
		"text-[length:var(--terminal-size)] [--terminal-size:0.875rem] @3xl/slide:[--terminal-size:1rem] @5xl/slide:[--terminal-size:1.25rem] @7xl/slide:[--terminal-size:1.5rem]",
	],
	{
		variants: {
			variant: {
				default: "",
				// A dark window on any deck. The surface tokens are redefined for this window
				// only, from the deck's own `--background` (so it keeps the deck's tint) and
				// not from the page's `.dark` block, which would bring the site's colours in.
				dark: [
					"[--card:color-mix(in_oklab,var(--background)_12%,oklch(0.17_0_0))]",
					"[--muted:color-mix(in_oklab,var(--background)_14%,oklch(0.28_0_0))]",
					"[--border:oklch(1_0_0/12%)] [--card-foreground:oklch(0.97_0_0)] [--foreground:oklch(0.97_0_0)] [--muted-foreground:oklch(0.97_0_0/65%)]",
				],
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
)

type TerminalProps = React.ComponentProps<"div"> &
	VariantProps<typeof terminalVariants> & {
		/** Play the session when the terminal mounts. `false` renders the finished session. */
		animate?: boolean
		/** Milliseconds per typed character. */
		speed?: number
	}

function Terminal({
	className,
	variant = "default",
	animate = true,
	speed = 45,
	...props
}: TerminalProps) {
	const prefersStatic = usePrefersStatic()
	// A slide drawn as a still (a printed page, the presenter's next-slide preview)
	// shows the finished session.
	const still = useOptionalDeck()?.static === true
	const animated = animate && !prefersStatic && !still
	const contentRef = React.useRef<HTMLDivElement | null>(null)
	const [sequence, dispatch] = React.useReducer(sequenceReducer, {
		steps: [],
		active: 0,
		run: 0,
		ready: false,
	})

	// Steps register from their ref callbacks, which run before this effect.
	React.useEffect(() => {
		dispatch({ type: "ready" })
	}, [])

	const replay = React.useCallback(() => {
		if (contentRef.current) contentRef.current.scrollTop = 0
		dispatch({ type: "replay" })
	}, [])

	const finished = sequence.ready && sequence.active >= sequence.steps.length
	const state = !animated || finished ? "done" : "playing"

	const value = React.useMemo<TerminalContextValue>(
		() => ({
			animated,
			speed,
			run: sequence.run,
			state,
			steps: sequence.steps,
			active: sequence.active,
			dispatch,
			contentRef,
			replay,
		}),
		[animated, speed, sequence.run, sequence.steps, sequence.active, state, replay]
	)

	return (
		<TerminalContext.Provider value={value}>
			<div
				data-slot="terminal"
				data-variant={variant}
				data-state={state}
				className={cn(terminalVariants({ variant }), className)}
				{...props}
			/>
		</TerminalContext.Provider>
	)
}

const terminalDotVariants = cva("size-2.5 rounded-full @5xl/slide:size-3.5", {
	variants: {
		tone: {
			close: "bg-red-400",
			minimize: "bg-yellow-400",
			zoom: "bg-green-400",
		},
	},
})

function TerminalHeader({ className, children, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="terminal-header"
			className={cn(
				"grid shrink-0 grid-cols-[1fr_minmax(0,auto)_1fr] items-center gap-3 border-b bg-muted/50 px-4 py-2.5 @5xl/slide:py-3",
				className
			)}
			{...props}
		>
			<div aria-hidden className="col-start-1 flex items-center gap-1.5 @5xl/slide:gap-2">
				<span className={terminalDotVariants({ tone: "close" })} />
				<span className={terminalDotVariants({ tone: "minimize" })} />
				<span className={terminalDotVariants({ tone: "zoom" })} />
			</div>
			{children}
		</div>
	)
}

function TerminalTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="terminal-title"
			className={cn(
				"col-start-2 truncate text-center text-[length:var(--terminal-title-size)] text-card-foreground/75 [--terminal-title-size:0.75rem] @3xl/slide:[--terminal-title-size:1rem] @5xl/slide:[--terminal-title-size:1.25rem]",
				className
			)}
			{...props}
		/>
	)
}

function TerminalReplay({ className, children, onClick, ...props }: React.ComponentProps<"button">) {
	const { replay } = useTerminalContext("TerminalReplay")
	return (
		<button
			type="button"
			data-slot="terminal-replay"
			aria-label="Replay"
			className={cn(
				"col-start-3 inline-flex size-6 items-center justify-center justify-self-end rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 @5xl/slide:size-8 [&_svg]:size-3.5 @5xl/slide:[&_svg]:size-5",
				className
			)}
			onClick={(event) => {
				onClick?.(event)
				if (event.defaultPrevented) return
				replay()
				// Give the keyboard back to the deck, so Space moves on and does not replay again.
				event.currentTarget.blur()
			}}
			{...props}
		>
			{children ?? <RotateCcw aria-hidden />}
		</button>
	)
}

function TerminalContent({ className, ref, ...props }: React.ComponentProps<"div">) {
	const { contentRef, steps } = useTerminalContext("TerminalContent")
	// Lines that do not wrap (`whitespace-pre` on a step) make the body scroll sideways.
	// Then a horizontal drag belongs to the terminal, not to the deck's swipe.
	const [scrollsX, setScrollsX] = React.useState(false)
	React.useEffect(() => {
		const content = contentRef.current
		if (!content) return
		const measure = () => setScrollsX(content.scrollWidth > content.clientWidth + 1)
		measure()
		const observer = new ResizeObserver(measure)
		observer.observe(content)
		for (const step of steps) observer.observe(step)
		return () => observer.disconnect()
	}, [contentRef, steps])
	const setRef = React.useCallback(
		(node: HTMLDivElement | null) => {
			contentRef.current = node
			if (typeof ref === "function") ref(node)
			else if (ref) ref.current = node
		},
		[contentRef, ref]
	)
	return (
		<div
			ref={setRef}
			data-slot="terminal-content"
			data-no-swipe={scrollsX ? "" : undefined}
			className={cn(
				"flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-4 leading-relaxed @5xl/slide:gap-1.5 @5xl/slide:p-6",
				scrollsX && "[touch-action:pan-x_pan-y]",
				className
			)}
			{...props}
		/>
	)
}

function TerminalCursor({ blink }: { blink: boolean }) {
	// A plain inline box with no width of its own (the border draws the block and
	// the negative margin gives the space back), so it never changes where the
	// command wraps.
	return (
		<motion.span
			aria-hidden
			data-slot="terminal-cursor"
			className="-mr-[1ch] border-l-[1ch] border-current"
			animate={blink ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }}
			transition={
				blink
					? { duration: 1.1, times: [0, 0.5, 0.5, 1], ease: "linear", repeat: Infinity }
					: { duration: 0 }
			}
		/>
	)
}

type TerminalCommandProps = React.ComponentProps<"div"> & {
	/** Shown before the command. */
	prompt?: React.ReactNode
	/** Milliseconds to wait before typing starts. */
	delay?: number
}

function TerminalCommand({
	className,
	children,
	prompt = "$",
	delay = 400,
	ref: forwardedRef,
	...props
}: TerminalCommandProps) {
	const { ref, status, complete, reveal, animated, run, speed, isLast } = useTerminalStep(
		"TerminalCommand",
		forwardedRef
	)

	// Only plain text can be typed out. Anything else appears in one go.
	const parts = React.Children.toArray(children)
	const text = parts.every((part) => typeof part === "string" || typeof part === "number")
		? parts.join("")
		: null
	const length = text?.length ?? 0

	const [typed, setTyped] = React.useState({ run: -1, count: 0 })

	React.useEffect(() => {
		if (status !== "running") return
		let count = 0
		let interval: ReturnType<typeof setInterval> | undefined
		let end: ReturnType<typeof setTimeout> | undefined
		const start = setTimeout(() => {
			reveal()
			if (length === 0) {
				complete()
				return
			}
			interval = setInterval(() => {
				count += 1
				setTyped({ run, count })
				if (count >= length) {
					clearInterval(interval)
					end = setTimeout(complete, 300)
				}
			}, speed)
		}, delay)
		return () => {
			clearTimeout(start)
			clearTimeout(end)
			clearInterval(interval)
		}
	}, [status, run, length, speed, delay, complete, reveal])

	let count = 0
	if (status === "done") count = length
	else if (status === "running" && typed.run === run) count = typed.count

	const showCursor = status === "running" || (status === "done" && isLast)

	// A step that has not played is transparent, not hidden: it keeps its space and
	// stays readable to assistive technology whatever the animation is doing.
	return (
		<div
			ref={ref}
			data-slot="terminal-command"
			data-state={status}
			className={cn("relative flex gap-[1ch]", className)}
			{...props}
		>
			<span
				data-slot="terminal-prompt"
				aria-hidden
				className={cn(
					"shrink-0 text-muted-foreground select-none",
					status === "pending" && "opacity-0"
				)}
			>
				{prompt}
			</span>
			{text === null ? (
				<span
					className={cn(
						"min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]",
						status === "pending" && "opacity-0"
					)}
				>
					{children}
					{showCursor && <TerminalCursor blink={animated} />}
				</span>
			) : (
				<>
					{/* The whole command, once, for screen readers. The typed copy is decoration. */}
					<span className="sr-only">{text}</span>
					<span aria-hidden className="min-w-0 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]">
						{text.slice(0, count)}
						{showCursor && <TerminalCursor blink={animated} />}
						<span className="opacity-0">{text.slice(count)}</span>
					</span>
				</>
			)}
		</div>
	)
}

const terminalOutputVariants = cva(
	"whitespace-pre-wrap transition-opacity duration-200 [overflow-wrap:anywhere] data-[state=done]:opacity-100 data-[state=pending]:opacity-0 data-[state=running]:opacity-0",
	{
		variants: {
			variant: {
				default: "text-card-foreground/75",
				// One hue mixed into the window's own text colour, so it follows the deck's
				// tokens (and the dark variant above) and stays readable on tinted theme cards.
				success: "text-[color-mix(in_oklab,oklch(0.78_0.3_150)_35%,var(--card-foreground))]",
				error: "text-[color-mix(in_oklab,oklch(0.82_0.3_25)_30%,var(--card-foreground))]",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
)

type TerminalOutputProps = React.ComponentProps<"div"> &
	VariantProps<typeof terminalOutputVariants> & {
		/** Milliseconds between the previous step finishing and this output appearing. */
		delay?: number
	}

function TerminalOutput({
	className,
	variant = "default",
	delay = 200,
	ref: forwardedRef,
	...props
}: TerminalOutputProps) {
	const { ref, status, complete, reveal, animated, run } = useTerminalStep(
		"TerminalOutput",
		forwardedRef
	)

	React.useEffect(() => {
		if (status !== "running") return
		const timer = setTimeout(complete, delay)
		return () => clearTimeout(timer)
	}, [status, run, delay, complete])

	React.useEffect(() => {
		if (animated && status === "done") reveal()
	}, [animated, status, reveal])

	return (
		<div
			ref={ref}
			data-slot="terminal-output"
			data-variant={variant}
			data-state={status}
			className={cn(terminalOutputVariants({ variant }), className)}
			{...props}
		/>
	)
}

export {
	Terminal,
	TerminalHeader,
	TerminalTitle,
	TerminalReplay,
	TerminalContent,
	TerminalCommand,
	TerminalOutput,
	useTerminal,
}
