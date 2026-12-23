/**
 * Every number in the talk lives here, so the chart, the terminal session, the
 * simulation and the results slide cannot drift apart.
 *
 * The story is invented. Larkhollow and quote-api do not exist.
 */

export const TALK = {
	title: "The cache that made us slower",
	subtitle: "How quote-api went from a 900\u00a0ms p99 to 80\u00a0ms, and why our first fix only hid the problem",
	speaker: "Mira Okafor, staff engineer at Larkhollow",
	event: "Platform Day, 2026",
};

export const SYSTEM = {
	peakRps: 1600,
	pods: 12,
	/** Requests per second that one pod sees at peak. */
	podRps: 133,
	poolSize: 20,
	ttlSeconds: 30,
	rebuildMs: 450,
};

export const LATENCY = {
	p50: 38,
	p99Before: 900,
	p999Before: 1380,
	worstSecond: 1400,
	/** After raising the TTL to five minutes: the percentile moved, the stampede did not. */
	p99LongTtl: 82,
	p99After: 80,
	p999After: 96,
	/** Requests on one pod that miss together when the key expires: 133 rps for 450 ms. */
	missesPerExpiry: 60,
};

/** Zero-based slide positions, used by the agenda to jump. Keep in step with deck.tsx. */
export const SLIDES = {
	symptom: 2,
	investigation: 5,
	fix: 9,
	results: 11,
};

export const SECTIONS = [
	{
		id: "symptom",
		title: "The symptom",
		description: "A median of 38 ms and a tail of 900 ms",
		minutes: "5 min",
		slide: SLIDES.symptom,
	},
	{
		id: "investigation",
		title: "The investigation, and a wrong turn",
		description: "A slow query, a quick fix, and a number that lied to us",
		minutes: "10 min",
		slide: SLIDES.investigation,
	},
	{
		id: "fix",
		title: "The fix",
		description: "One rebuild per key, and nobody waits for it",
		minutes: "10 min",
		slide: SLIDES.fix,
	},
	{
		id: "results",
		title: "Rollout and results",
		description: "Three weeks behind a flag",
		minutes: "5 min",
		slide: SLIDES.results,
	},
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
