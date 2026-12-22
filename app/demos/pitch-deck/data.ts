/**
 * Every number, name and sentence of fact in the Brindle pitch lives here.
 * Change a value, save, and the slide, the chart and the headline that quotes it
 * all update. Brindle, its customers and its people are invented for this demo.
 */

/* -------------------------------------------------------------------------- */
/* Slide order                                                                */
/* -------------------------------------------------------------------------- */

/** The deck renders slides in this order. Agenda links look their target up here. */
export const slideOrder = [
	"title",
	"agenda",
	"problem",
	"solution",
	"product",
	"traction",
	"customers",
	"market",
	"business-model",
	"roadmap",
	"team",
	"ask",
] as const;

export type SlideId = (typeof slideOrder)[number];

/** Zero-based index of a slide, the number `useDeck().goTo()` takes. */
export function slideIndex(id: SlideId) {
	return slideOrder.indexOf(id);
}

/* -------------------------------------------------------------------------- */
/* Company                                                                    */
/* -------------------------------------------------------------------------- */

export const company = {
	name: "Brindle",
	tagline: "Keep main green.",
	pitch:
		"Brindle finds flaky tests, takes them out of the merge path and opens the fix. A red build means a real bug again.",
	round: "Seed round, January 2027",
	presenters: "Imani Okafor and Teodor Vance",
	contact: "imani@brindle.example",
};

/* -------------------------------------------------------------------------- */
/* Agenda                                                                     */
/* -------------------------------------------------------------------------- */

export type Section = {
	title: string;
	description: string;
	minutes: number;
	slide: SlideId;
};

export const sections: Section[] = [
	{ title: "The problem", description: "Why nobody believes a red build", minutes: 2, slide: "problem" },
	{ title: "The product", description: "How it works, then the real thing, live", minutes: 4, slide: "solution" },
	{ title: "Traction", description: "Revenue, customers and what they say", minutes: 3, slide: "traction" },
	{ title: "The market", description: "Counted bottom-up, with numbers you can change", minutes: 2, slide: "market" },
	{ title: "The business", description: "Pricing, unit economics and the roadmap", minutes: 2, slide: "business-model" },
	{ title: "Team and the ask", description: "Who we are and what we are raising", minutes: 2, slide: "team" },
];

/* -------------------------------------------------------------------------- */
/* Problem                                                                    */
/* -------------------------------------------------------------------------- */

export type ProblemStat = {
	value: number;
	prefix?: string;
	suffix?: string;
	format?: Intl.NumberFormatOptions;
	label: string;
	description: string;
};

export const problem = {
	headline: "A red build no longer means a bug.",
	stats: [
		{
			value: 17,
			suffix: "%",
			label: "of CI failures are flakes",
			description: "The same commit passes when someone presses retry.",
		},
		{
			value: 41,
			suffix: " min",
			label: "lost per engineer, per day",
			description: "Waiting on reruns and working out whether the failure is theirs.",
		},
		{
			value: 2.1,
			prefix: "$",
			suffix: "M",
			label: "a year for a 200-engineer team",
			description: "In engineering time alone, before the bugs that slip through.",
		},
	] as ProblemStat[],
	consequence: {
		title: "So teams learn to press retry.",
		body: "The flaky test stays, the queue gets longer, and the one failure that was real gets retried along with the rest.",
	},
	source: "Brindle analysis of 3.2 million CI runs across 38 customers, 2026",
};

/* -------------------------------------------------------------------------- */
/* Solution                                                                   */
/* -------------------------------------------------------------------------- */

export const solution = {
	headline: "Detect it, quarantine it, fix it.",
	steps: [
		{
			title: "Detect",
			body: "Brindle reads the CI history you already have and scores every test by how often it changes its mind on the same commit.",
		},
		{
			title: "Quarantine",
			body: "A flaky test keeps running, but it stops blocking merges. Main goes green without anybody deleting a test.",
		},
		{
			title: "Fix",
			body: "Brindle reproduces the flake, finds the race or the leaked state, and opens a pull request with the fix.",
		},
	],
	setup: {
		title: "Ten minutes to the first report.",
		body: "Connect a repository. There is no config file, no test annotations and nothing to change in the pipeline.",
	},
};

/* -------------------------------------------------------------------------- */
/* Product (the live demo inside the browser frame)                           */
/* -------------------------------------------------------------------------- */

export type DemoTest = {
	id: string;
	file: string;
	name: string;
	/** Share of runs where the test changed result on the same commit. */
	flakeRate: number;
	/** The test fails on every run whose number leaves this remainder. Null for a stable test. */
	failsEvery: { modulo: number; remainder: number } | null;
	fixPr: number | null;
};

export const product = {
	headline: "This is the product, not a screenshot.",
	url: "app.brindle.example/northlight",
	repo: "northlight / checkout",
	/** How many runs the strip shows, and how many one click of "Run main" adds. */
	runWindow: 16,
	script: [
		"Main is red about one run in three.",
		"Quarantine the two flaky tests.",
		"Run main again and watch the strip.",
	],
	tests: [
		{
			id: "promo",
			file: "checkout.spec.ts",
			name: "applies promo code after address change",
			flakeRate: 0.18,
			failsEvery: { modulo: 4, remainder: 1 },
			fixPr: 482,
		},
		{
			id: "inventory",
			file: "inventory.sync.test.ts",
			name: "retries on a 409 from the warehouse",
			flakeRate: 0.11,
			failsEvery: { modulo: 7, remainder: 3 },
			fixPr: 483,
		},
		{
			id: "session",
			file: "auth.session.test.ts",
			name: "rotates the refresh token",
			flakeRate: 0,
			failsEvery: null,
			fixPr: null,
		},
	] satisfies DemoTest[],
};

/* -------------------------------------------------------------------------- */
/* Traction                                                                   */
/* -------------------------------------------------------------------------- */

/** Monthly recurring revenue for 2026, in thousands of dollars. */
export const mrr = [
	{ month: "Jan", mrr: 2.1 },
	{ month: "Feb", mrr: 3.0 },
	{ month: "Mar", mrr: 4.2 },
	{ month: "Apr", mrr: 5.4 },
	{ month: "May", mrr: 6.6 },
	{ month: "Jun", mrr: 8.1 },
	{ month: "Jul", mrr: 9.6 },
	{ month: "Aug", mrr: 11.5 },
	{ month: "Sep", mrr: 15.2 },
	{ month: "Oct", mrr: 20.6 },
	{ month: "Nov", mrr: 27.1 },
	{ month: "Dec", mrr: 34.3 },
];

export const traction = {
	/** The month automatic quarantine shipped. Bars before it go quiet on the second step. */
	launchMonth: "Sep",
	launchLabel: "Auto-quarantine ships",
	titleBefore: "Revenue grew every month of 2026",
	titleAfter: "Revenue tripled in the four months after auto-quarantine shipped",
	chartDescription: "Monthly recurring revenue, $k",
	source: "Billing data, January to December 2026",
	payingTeams: 38,
	netRevenueRetention: 131,
	churnedTeams: 0,
};

/** Annual run rate in dollars, from the last month of MRR. */
export const arr = Math.round(mrr[mrr.length - 1].mrr * 12 * 1000);

/* -------------------------------------------------------------------------- */
/* Customers                                                                  */
/* -------------------------------------------------------------------------- */

export const testimonial = {
	quote:
		"We deleted the retry button. Time in the merge queue went from 47 minutes to 12, and when main goes red now, somebody actually looks.",
	name: "Dara Whitlock",
	role: "Staff engineer, Northlight",
	initials: "DW",
};

export const customersTitle = "38 engineering teams pay for Brindle, including";

/* -------------------------------------------------------------------------- */
/* Market                                                                     */
/* -------------------------------------------------------------------------- */

export type MarketKey = "companies" | "engineers" | "price" | "share";

export type MarketAssumption = {
	key: MarketKey;
	label: string;
	hint: string;
	min: number;
	max: number;
	step: number;
	value: number;
	format: (value: number) => string;
};

export const marketAssumptions: MarketAssumption[] = [
	{
		key: "companies",
		label: "Companies with 50 or more engineers",
		hint: "Worldwide, running CI on every pull request",
		min: 20000,
		max: 90000,
		step: 1000,
		value: 52000,
		format: (v) => v.toLocaleString("en-US"),
	},
	{
		key: "engineers",
		label: "Engineers per company",
		hint: "Average across that group",
		min: 80,
		max: 400,
		step: 10,
		value: 190,
		format: (v) => v.toLocaleString("en-US"),
	},
	{
		key: "price",
		label: "Price per engineer, per month",
		hint: "Our Team plan is $24 today",
		min: 8,
		max: 48,
		step: 1,
		value: 24,
		format: (v) => `$${v}`,
	},
	{
		key: "share",
		label: "Share we win by year five",
		hint: "Of the part of the market we can serve",
		min: 1,
		max: 10,
		step: 0.5,
		value: 4,
		format: (v) => `${v}%`,
	},
];

export const market = {
	/** Share of the total that runs on a CI provider Brindle supports today. */
	serviceableShare: 0.35,
	serviceableNote: "35% of the total: teams on the three CI providers we support today",
	/** How year-five revenue is reached: the fraction of it booked in each year. */
	ramp: [0.03, 0.1, 0.27, 0.58, 1],
};

/* -------------------------------------------------------------------------- */
/* Business model                                                             */
/* -------------------------------------------------------------------------- */

export const plans = [
	{
		name: "Team",
		price: 24,
		detail: "Detection, quarantine and fix pull requests for hosted CI.",
	},
	{
		name: "Enterprise",
		price: 38,
		detail: "Adds single sign-on, self-hosted runners and an audit log.",
	},
];

export const unitEconomics = [
	{ label: "Gross margin", value: 86, suffix: "%" },
	{ label: "Median contract, a year", value: 31, prefix: "$", suffix: "K" },
	{ label: "Months to pay back CAC", value: 5 },
];

export const roi = {
	teamSizes: [50, 150, 500],
	defaultTeamSize: 150,
	/** Of the 41 minutes a day lost to flakes, the part Brindle gives back. */
	minutesSavedPerDay: 25,
	workingDays: 230,
	hourlyCost: 85,
};

/* -------------------------------------------------------------------------- */
/* Roadmap                                                                    */
/* -------------------------------------------------------------------------- */

export const roadmap = {
	headline: "Flaky tests first. Then the whole merge path.",
	milestones: [
		{
			when: "Today",
			title: "Quarantine and fix",
			body: "Three hosted CI providers. 38 paying teams.",
			now: true,
		},
		{
			when: "Q2 2027",
			title: "Test selection",
			body: "Run only the tests a change can break.",
			now: false,
		},
		{
			when: "Q4 2027",
			title: "Merge queue",
			body: "Order merges by how likely each one is to pass.",
			now: false,
		},
		{
			when: "2028",
			title: "Self-hosted",
			body: "The same product on a customer's own runners.",
			now: false,
		},
	],
	thread: {
		title: "One data set carries all four.",
		body: "Every step uses the history of every test run, which we already collect on day one.",
	},
};

/* -------------------------------------------------------------------------- */
/* Team                                                                       */
/* -------------------------------------------------------------------------- */

export const team = {
	headline: "We ran CI for 4,000 engineers. Then we left to fix it.",
	people: [
		{
			name: "Imani Okafor",
			initials: "IO",
			role: "Chief executive",
			past: "Led build infrastructure at Halden, where one flaky suite once held up a release for nine days.",
		},
		{
			name: "Teodor Vance",
			initials: "TV",
			role: "Chief technology officer",
			past: "Wrote the test scheduler at Corvid Systems. It still runs 60 million tests a day.",
		},
		{
			name: "Mei-Lin Castellanos",
			initials: "MC",
			role: "Founding designer",
			past: "Designed the incident tools at Halden. Makes failure readable at three in the morning.",
		},
	],
	note: "Six people today, four of them engineers. This round hires five more.",
};

/* -------------------------------------------------------------------------- */
/* The ask                                                                    */
/* -------------------------------------------------------------------------- */

export const ask = {
	/** In millions of dollars. */
	amount: 4.5,
	label: "Seed round",
	outcome: "Eighteen months of runway, to $3M in annual revenue and a merge queue in customers' hands.",
	useOfFunds: [
		{ label: "Engineering", share: 60 },
		{ label: "Sales and marketing", share: 25 },
		{ label: "Operations", share: 15 },
	],
	agendaTitle: "Questions? Jump back to any part.",
};
