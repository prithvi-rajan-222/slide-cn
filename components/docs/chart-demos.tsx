"use client";

import {
	Area,
	AreaChart,
	Bar,
	BarChart,
	CartesianGrid,
	Label,
	LabelList,
	Line,
	LineChart,
	Pie,
	PieChart,
	XAxis,
	YAxis,
} from "recharts";

import {
	ChartContainer,
	ChartLegend,
	ChartLegendContent,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from "@/components/ui/chart";
import {
	SlideChart,
	SlideChartCaption,
	SlideChartContent,
	SlideChartDescription,
	SlideChartHeader,
	SlideChartTitle,
} from "@/components/ui/slide-cn/slide-chart";

/* -------------------------------------------------------------------------- */
/* Bar                                                                        */
/* -------------------------------------------------------------------------- */

const revenue = [
	{ quarter: "Q1", selfServe: 120, enterprise: 80 },
	{ quarter: "Q2", selfServe: 180, enterprise: 110 },
	{ quarter: "Q3", selfServe: 240, enterprise: 190 },
	{ quarter: "Q4", selfServe: 310, enterprise: 280 },
];

const revenueConfig = {
	selfServe: { label: "Self-serve", color: "var(--chart-1)" },
	enterprise: { label: "Enterprise", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function ChartBarDemo() {
	return (
		<SlideChart>
			<SlideChartHeader>
				<SlideChartTitle>Enterprise nearly caught self-serve in Q4</SlideChartTitle>
				<SlideChartDescription>New revenue by quarter, $k</SlideChartDescription>
			</SlideChartHeader>
			<SlideChartContent config={revenueConfig}>
				<BarChart accessibilityLayer data={revenue}>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="quarter" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis tickLine={false} axisLine={false} width="auto" />
					<ChartTooltip cursor={false} content={<ChartTooltipContent />} />
					<ChartLegend itemSorter={null} content={<ChartLegendContent />} />
					<Bar dataKey="selfServe" fill="var(--color-selfServe)" radius={4} />
					<Bar dataKey="enterprise" fill="var(--color-enterprise)" radius={4} />
				</BarChart>
			</SlideChartContent>
			<SlideChartCaption>Source: billing data, FY25</SlideChartCaption>
		</SlideChart>
	);
}

/* -------------------------------------------------------------------------- */
/* Line                                                                       */
/* -------------------------------------------------------------------------- */

const latency = [
	{ week: "W1", before: 420, after: 410 },
	{ week: "W2", before: 435, after: 380 },
	{ week: "W3", before: 428, after: 290 },
	{ week: "W4", before: 440, after: 210 },
	{ week: "W5", before: 432, after: 160 },
	{ week: "W6", before: 445, after: 140 },
];

const latencyConfig = {
	before: { label: "Old router", color: "var(--chart-3)" },
	after: { label: "New router", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function ChartLineDemo() {
	return (
		<SlideChart>
			<SlideChartTitle>p95 latency fell by two thirds</SlideChartTitle>
			<SlideChartContent config={latencyConfig}>
				<LineChart accessibilityLayer data={latency} margin={{ left: 8, right: 16, top: 8 }}>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis tickLine={false} axisLine={false} width="auto" unit="ms" />
					<ChartTooltip content={<ChartTooltipContent />} />
					<ChartLegend itemSorter={null} content={<ChartLegendContent />} />
					<Line dataKey="before" type="monotone" stroke="var(--color-before)" strokeWidth={3} dot={false} />
					<Line dataKey="after" type="monotone" stroke="var(--color-after)" strokeWidth={3} dot={false} />
				</LineChart>
			</SlideChartContent>
			<SlideChartCaption>Source: edge metrics, six weeks after rollout</SlideChartCaption>
		</SlideChart>
	);
}

/* -------------------------------------------------------------------------- */
/* Area                                                                       */
/* -------------------------------------------------------------------------- */

const signups = [
	{ month: "Jan", users: 1200 },
	{ month: "Feb", users: 1900 },
	{ month: "Mar", users: 2400 },
	{ month: "Apr", users: 3800 },
	{ month: "May", users: 5200 },
	{ month: "Jun", users: 7400 },
];

const signupsConfig = {
	users: { label: "Active users", color: "var(--chart-1)" },
} satisfies ChartConfig;

export function ChartAreaDemo() {
	return (
		<SlideChart>
			<SlideChartTitle>Active users grew 6x in six months</SlideChartTitle>
			<SlideChartContent config={signupsConfig}>
				<AreaChart accessibilityLayer data={signups} margin={{ left: 8, right: 16, top: 8 }}>
					<defs>
						<linearGradient id="fill-users" x1="0" y1="0" x2="0" y2="1">
							<stop offset="5%" stopColor="var(--color-users)" stopOpacity={0.5} />
							<stop offset="95%" stopColor="var(--color-users)" stopOpacity={0.05} />
						</linearGradient>
					</defs>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis
						tickLine={false}
						axisLine={false}
						width="auto"
						tickFormatter={(value: number) => `${value / 1000}k`}
					/>
					<ChartTooltip content={<ChartTooltipContent indicator="line" />} />
					<Area
						dataKey="users"
						type="monotone"
						stroke="var(--color-users)"
						strokeWidth={3}
						fill="url(#fill-users)"
					/>
				</AreaChart>
			</SlideChartContent>
		</SlideChart>
	);
}

/* -------------------------------------------------------------------------- */
/* Pie                                                                        */
/* -------------------------------------------------------------------------- */

const plans = [
	{ plan: "free", accounts: 6200, fill: "var(--color-free)" },
	{ plan: "pro", accounts: 2900, fill: "var(--color-pro)" },
	{ plan: "team", accounts: 1400, fill: "var(--color-team)" },
];

const plansConfig = {
	accounts: { label: "Accounts" },
	free: { label: "Free", color: "var(--chart-3)" },
	pro: { label: "Pro", color: "var(--chart-1)" },
	team: { label: "Team", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function ChartPieDemo() {
	return (
		<SlideChart>
			<SlideChartTitle>Four in ten accounts pay</SlideChartTitle>
			<SlideChartContent config={plansConfig}>
				<PieChart accessibilityLayer>
					<ChartTooltip content={<ChartTooltipContent nameKey="plan" hideLabel />} />
					<ChartLegend itemSorter={null} content={<ChartLegendContent nameKey="plan" />} />
					<Pie
						data={plans}
						dataKey="accounts"
						nameKey="plan"
						innerRadius="58%"
						outerRadius="90%"
						paddingAngle={2}
						strokeWidth={0}
					>
						<Label
							position="center"
							className="fill-foreground text-[2em] font-bold"
							value="10.5k"
						/>
					</Pie>
				</PieChart>
			</SlideChartContent>
		</SlideChart>
	);
}

/* -------------------------------------------------------------------------- */
/* Emphasis: one bar                                                          */
/* -------------------------------------------------------------------------- */

const regions = [
	{ region: "NA", growth: 18 },
	{ region: "EMEA", growth: 24 },
	{ region: "APAC", growth: 61 },
	{ region: "LATAM", growth: 22 },
];

const regionsConfig = {
	growth: { label: "Growth", color: "var(--chart-1)" },
} satisfies ChartConfig;

export function ChartEmphasisBarDemo({ highlight = "APAC" }: { highlight?: string }) {
	// The bar you are talking about keeps its colour. Every other bar goes quiet.
	const rows = regions.map((row) => ({
		...row,
		fill: row.region === highlight ? "var(--color-growth)" : "var(--chart-muted)",
	}));

	return (
		<SlideChart>
			<SlideChartHeader>
				<SlideChartTitle>APAC grew almost three times faster than anywhere else</SlideChartTitle>
				<SlideChartDescription>Revenue growth, year on year</SlideChartDescription>
			</SlideChartHeader>
			<SlideChartContent config={regionsConfig}>
				<BarChart accessibilityLayer data={rows} margin={{ top: 32 }} barCategoryGap="22%">
					<XAxis dataKey="region" tickLine={false} axisLine={false} tickMargin={8} />
					<Bar dataKey="growth" radius={4}>
						<LabelList
							dataKey="growth"
							position="top"
							offset={10}
							className="fill-foreground font-semibold"
							formatter={(value: unknown) => `${value}%`}
						/>
					</Bar>
				</BarChart>
			</SlideChartContent>
		</SlideChart>
	);
}

/* -------------------------------------------------------------------------- */
/* Emphasis: one line                                                         */
/* -------------------------------------------------------------------------- */

const retention = [
	{ month: "M1", ours: 100, a: 100, b: 100, c: 100 },
	{ month: "M2", ours: 88, a: 74, b: 70, c: 66 },
	{ month: "M3", ours: 82, a: 61, b: 55, c: 49 },
	{ month: "M4", ours: 79, a: 52, b: 46, c: 38 },
	{ month: "M5", ours: 77, a: 47, b: 40, c: 31 },
	{ month: "M6", ours: 76, a: 44, b: 36, c: 27 },
];

const retentionConfig = {
	ours: { label: "Us", color: "var(--chart-2)" },
	a: { label: "Competitor A" },
	b: { label: "Competitor B" },
	c: { label: "Competitor C" },
} satisfies ChartConfig;

export function ChartEmphasisLineDemo() {
	return (
		<SlideChart>
			<SlideChartHeader>
				<SlideChartTitle>We keep three in four users. Nobody else keeps half.</SlideChartTitle>
				<SlideChartDescription>Six month retention, %</SlideChartDescription>
			</SlideChartHeader>
			<SlideChartContent config={retentionConfig}>
				<LineChart accessibilityLayer data={retention} margin={{ left: 8, right: 56, top: 8 }}>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis tickLine={false} axisLine={false} width="auto" domain={[0, 100]} />
					<ChartTooltip content={<ChartTooltipContent />} />
					<Line dataKey="a" type="monotone" stroke="var(--chart-muted)" strokeWidth={2} dot={false} />
					<Line dataKey="b" type="monotone" stroke="var(--chart-muted)" strokeWidth={2} dot={false} />
					<Line dataKey="c" type="monotone" stroke="var(--chart-muted)" strokeWidth={2} dot={false} />
					{/* Drawn last so it sits on top */}
					<Line dataKey="ours" type="monotone" stroke="var(--color-ours)" strokeWidth={4} dot={false}>
						<LabelList
							dataKey="ours"
							position="right"
							offset={12}
							className="fill-foreground font-semibold"
							formatter={(value: unknown) => (value === 76 ? "76%" : "")}
						/>
					</Line>
				</LineChart>
			</SlideChartContent>
		</SlideChart>
	);
}

/* -------------------------------------------------------------------------- */
/* Five series, to check a palette                                            */
/* -------------------------------------------------------------------------- */

const channels = [
	{ month: "Jan", search: 42, social: 30, email: 22, referral: 14, direct: 9 },
	{ month: "Feb", search: 48, social: 28, email: 25, referral: 17, direct: 12 },
	{ month: "Mar", search: 45, social: 36, email: 21, referral: 24, direct: 11 },
	{ month: "Apr", search: 56, social: 33, email: 29, referral: 22, direct: 16 },
	{ month: "May", search: 61, social: 41, email: 27, referral: 31, direct: 15 },
	{ month: "Jun", search: 70, social: 39, email: 34, referral: 30, direct: 21 },
];

const channelsConfig = {
	search: { label: "Search", color: "var(--chart-1)" },
	social: { label: "Social", color: "var(--chart-2)" },
	email: { label: "Email", color: "var(--chart-3)" },
	referral: { label: "Referral", color: "var(--chart-4)" },
	direct: { label: "Direct", color: "var(--chart-5)" },
} satisfies ChartConfig;

const channelKeys = ["search", "social", "email", "referral", "direct"] as const;

export function ChartFiveSeriesBarDemo() {
	return (
		<SlideChart>
			<SlideChartTitle>Signups by channel, last three months</SlideChartTitle>
			<SlideChartContent config={channelsConfig}>
				<BarChart accessibilityLayer data={channels.slice(3)}>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis tickLine={false} axisLine={false} width="auto" />
					<ChartTooltip cursor={false} content={<ChartTooltipContent />} />
					<ChartLegend itemSorter={null} content={<ChartLegendContent />} />
					{channelKeys.map((key) => (
						<Bar key={key} dataKey={key} fill={`var(--color-${key})`} radius={4} />
					))}
				</BarChart>
			</SlideChartContent>
		</SlideChart>
	);
}

export function ChartFiveSeriesLineDemo() {
	return (
		<SlideChart>
			<SlideChartTitle>Signups by channel, six months</SlideChartTitle>
			<SlideChartContent config={channelsConfig}>
				<LineChart accessibilityLayer data={channels} margin={{ left: 8, right: 16, top: 8 }}>
					<CartesianGrid vertical={false} />
					<XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
					<YAxis tickLine={false} axisLine={false} width="auto" />
					<ChartTooltip content={<ChartTooltipContent />} />
					<ChartLegend itemSorter={null} content={<ChartLegendContent />} />
					{channelKeys.map((key) => (
						<Line
							key={key}
							dataKey={key}
							type="monotone"
							stroke={`var(--color-${key})`}
							strokeWidth={3}
							dot={false}
						/>
					))}
				</LineChart>
			</SlideChartContent>
		</SlideChart>
	);
}

/* -------------------------------------------------------------------------- */
/* For comparison: shadcn's ChartContainer on its own, with no adapter         */
/* -------------------------------------------------------------------------- */

export function ChartPlainShadcnDemo() {
	return (
		<ChartContainer config={revenueConfig}>
			<BarChart accessibilityLayer data={revenue}>
				<CartesianGrid vertical={false} />
				<XAxis dataKey="quarter" tickLine={false} axisLine={false} />
				<YAxis tickLine={false} axisLine={false} />
				<ChartTooltip content={<ChartTooltipContent />} />
				<ChartLegend content={<ChartLegendContent />} />
				<Bar dataKey="selfServe" fill="var(--color-selfServe)" radius={4} />
				<Bar dataKey="enterprise" fill="var(--color-enterprise)" radius={4} />
			</BarChart>
		</ChartContainer>
	);
}
