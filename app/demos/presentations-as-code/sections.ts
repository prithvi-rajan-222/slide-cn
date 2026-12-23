/**
 * Zero-based slide positions, in the order deck.tsx renders them.
 * Agenda items jump with these, so the two lists cannot drift apart.
 */
export const SLIDES = {
	title: 0,
	agenda: 1,
	component: 2,
	theme: 3,
	audience: 4,
	liveData: 5,
	product: 6,
	sequence: 7,
	review: 8,
	agent: 9,
	whiteboard: 10,
	start: 11,
} as const;

export const DEMO_PATH = "/demos/presentations-as-code";
export const INSTALL_COMMAND = "pnpm dlx shadcn@latest add @slide-cn/slide-cn-default";
export const SKILL_COMMAND = "npx skills add prithvi-rajan-222/slide-cn";
