import * as React from "react";

import { cn } from "@/lib/utils";

export type RunStatus = "pass" | "fail" | "flaky" | "running";

// Opacity only, so the flicker runs on the compositor. React de-duplicates the tag.
const KEYFRAMES = `
@keyframes pitch-flake { 0%, 58% { opacity: 1; } 62%, 86% { opacity: 0; } 90%, 100% { opacity: 1; } }
@keyframes pitch-running { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
`;

/**
 * One CI run, drawn as a dot. A flaky run is a failing dot with a passing dot on top
 * that blinks out now and then. Under reduced motion it stays half-covered.
 */
export function RunDot({
	status,
	delay = 0,
	className,
	...props
}: React.ComponentProps<"span"> & { status: RunStatus; delay?: number }) {
	return (
		<span
			data-status={status}
			className={cn(
				"relative block aspect-square rounded-full",
				status === "pass" && "bg-(--pitch-pass)",
				status === "fail" && "bg-(--pitch-fail)",
				status === "flaky" && "bg-(--pitch-fail)",
				status === "running" && "bg-foreground/40 motion-safe:animate-[pitch-running_0.9s_ease-in-out_infinite]",
				className
			)}
			{...props}
		>
			{status === "flaky" && (
				<span
					className="absolute inset-0 rounded-full bg-(--pitch-pass) motion-safe:animate-[pitch-flake_var(--flake-duration)_steps(1)_infinite] motion-reduce:opacity-50"
					style={
						{
							"--flake-duration": `${3.2 + (delay % 5) * 0.7}s`,
							animationDelay: `${-delay * 0.37}s`,
						} as React.CSSProperties
					}
				/>
			)}
		</span>
	);
}

/** A small deterministic generator, so the server and the browser draw the same strip. */
function statusAt(i: number): RunStatus {
	const n = (i * 2654435761) >>> 0;
	const roll = (n % 1000) / 1000;
	if (roll < 0.13) return "flaky";
	if (roll < 0.16) return "fail";
	return "pass";
}

/**
 * A field of CI runs. Most pass, a few fail, and some cannot make up their mind.
 * Decorative: the caption next to it says what it shows.
 */
export function RunField({
	count = 120,
	className,
	...props
}: React.ComponentProps<"div"> & { count?: number }) {
	return (
		<div
			aria-hidden
			className={cn(
				"grid w-full min-w-0 grid-cols-[repeat(var(--run-columns,24),minmax(0,1fr))] gap-(--run-gap,0.5rem)",
				className
			)}
			{...props}
		>
			<style href="pitch-deck-run-dots" precedence="default">
				{KEYFRAMES}
			</style>
			{Array.from({ length: count }, (_, i) => (
				<RunDot key={i} status={statusAt(i + 7)} delay={i} />
			))}
		</div>
	);
}

export function RunDotStyles() {
	return (
		<style href="pitch-deck-run-dots" precedence="default">
			{KEYFRAMES}
		</style>
	);
}
