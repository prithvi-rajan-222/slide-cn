/**
 * GradientBackground
 *
 * Site-only background used by the landing page demo. It is not in the registry:
 * decks should use `LinearGradient`, which reads the theme tokens.
 */
export function GradientBackground() {
	return (
		<div
			aria-hidden
			className="-z-10 h-full w-full bg-gradient-to-br from-muted via-background to-muted dark:from-zinc-900 dark:via-neutral-950 dark:to-black"
		/>
	);
}
