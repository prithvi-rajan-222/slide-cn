/**
 * A small, deterministic model of one quote-api pod reading one hot cache key.
 *
 * Requests arrive at a steady average rate. A cache hit costs the normal request time.
 * What happens when the key has expired depends on the mode:
 *
 *   0  cache-aside            every request that misses runs the rebuild query itself
 *   1  + single-flight        the first miss runs it, the rest wait for that one result
 *   2  + stale-while-revalidate  everyone gets the old value, one rebuild runs behind
 *
 * Randomness comes from a seeded generator, so the same seed replays the same traffic.
 */

export type SimMode = 0 | 1 | 2;

export type SimRequest = {
	/** When the request arrived, in simulated ms. */
	at: number;
	/** How long it took, in ms. */
	latency: number;
};

export type SimConfig = {
	seed: number;
	poolSize: number;
	rebuildMs: number;
	/** Shortened from the real 30 s so a stampede comes round every few seconds. */
	ttlMs: number;
	/** How much history to keep, in ms. */
	historyMs: number;
};

type Job = {
	/** The request that is paying for this rebuild, or null for a background refresh. */
	request: { at: number; base: number } | null;
	shared: boolean;
	/** When the rebuild was asked for. Rebuilds are counted on this clock, like requests. */
	askedAt: number;
	finishAt: number;
};

function mulberry32(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

export function createSim(config: SimConfig) {
	const random = mulberry32(config.seed);
	const gaussian = () => {
		const u = Math.max(random(), 1e-9);
		return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * random());
	};
	// Log-normal: a median of 38 ms and a 99th percentile near 80 ms.
	const requestTime = () => 38 * Math.exp(0.32 * gaussian());

	let now = 0;
	let nextArrival = 0;
	let freshUntil = 0;
	let hasValue = false;
	let sharedRunning = false;
	const waiting: { at: number; base: number }[] = [];
	const queue: Job[] = [];
	const running: Job[] = [];
	const done: SimRequest[] = [];
	const rebuilds: number[] = [];
	const expiries: number[] = [];
	let noticedExpiry = -1;

	const complete = (at: number, latency: number) => done.push({ at, latency });
	const submit = (job: Job) => queue.push(job);

	function arrive(mode: SimMode) {
		const request = { at: now, base: requestTime() };
		if (now < freshUntil) return complete(request.at, request.base);
		if (hasValue && noticedExpiry !== freshUntil) {
			noticedExpiry = freshUntil;
			expiries.push(freshUntil);
		}
		if (mode === 0) return submit({ request, shared: false, askedAt: now, finishAt: 0 });
		if (mode === 2 && hasValue) {
			complete(request.at, request.base);
		} else {
			waiting.push(request);
		}
		if (!sharedRunning) {
			sharedRunning = true;
			submit({ request: null, shared: true, askedAt: now, finishAt: 0 });
		}
	}

	function tick(mode: SimMode, rps: number) {
		while (nextArrival <= now) {
			arrive(mode);
			nextArrival += (-Math.log(Math.max(random(), 1e-9)) * 1000) / rps;
		}
		for (let i = running.length - 1; i >= 0; i--) {
			const job = running[i];
			if (job.finishAt > now) continue;
			running.splice(i, 1);
			rebuilds.push(job.askedAt);
			freshUntil = now + config.ttlMs;
			hasValue = true;
			if (job.request) complete(job.request.at, now - job.request.at + job.request.base);
			if (job.shared) {
				sharedRunning = false;
				for (const request of waiting) complete(request.at, now - request.at + request.base);
				waiting.length = 0;
			}
		}
		while (running.length < config.poolSize && queue.length > 0) {
			const job = queue.shift()!;
			job.finishAt = now + config.rebuildMs * (0.97 + random() * 0.06);
			running.push(job);
		}
	}

	const trim = (list: number[], before: number) => {
		while (list.length > 0 && list[0] < before) list.shift();
	};

	return {
		/** Move the clock forward by `ms`, in 5 ms ticks. */
		advance(ms: number, mode: SimMode, rps: number) {
			const end = now + ms;
			while (now < end) {
				now += 5;
				tick(mode, rps);
			}
			const before = now - config.historyMs;
			let drop = 0;
			while (drop < done.length && done[drop].at < before) drop++;
			// Requests finish out of arrival order, so only drop the old run at the front.
			if (drop > 256) done.splice(0, drop);
			trim(rebuilds, before);
			trim(expiries, before);
		},
		get now() {
			return now;
		},
		get busy() {
			return running.length;
		},
		get queued() {
			return queue.length + waiting.length;
		},
		done,
		rebuilds,
		expiries,
	};
}

export type Sim = ReturnType<typeof createSim>;

export const BUCKETS = [
	{ label: "<50", max: 50 },
	{ label: "50+", max: 100 },
	{ label: "100+", max: 250 },
	{ label: "250+", max: 500 },
	{ label: "500+", max: 1000 },
	{ label: "1 s+", max: Infinity },
] as const;

/** Above this a request counts as slow, here and in the drawing. */
export const SLOW_MS = 250;

export function summarise(sim: Sim, windowMs: number) {
	const from = sim.now - windowMs;
	const latencies: number[] = [];
	const counts = BUCKETS.map(() => 0);
	for (const request of sim.done) {
		if (request.at < from) continue;
		latencies.push(request.latency);
		counts[BUCKETS.findIndex((bucket) => request.latency < bucket.max)]++;
	}
	latencies.sort((a, b) => a - b);
	const at = (q: number) =>
		latencies.length === 0 ? 0 : latencies[Math.min(latencies.length - 1, Math.floor(q * latencies.length))];
	return {
		p50: Math.round(at(0.5)),
		p99: Math.round(at(0.99)),
		slow: latencies.filter((latency) => latency >= SLOW_MS).length,
		total: latencies.length,
		rebuilds: sim.rebuilds.filter((time) => time >= from).length,
		busy: sim.busy,
		queued: sim.queued,
		histogram: BUCKETS.map((bucket, index) => ({
			bucket: bucket.label,
			requests: counts[index],
			slow: bucket.max > SLOW_MS,
		})),
	};
}

export type SimSummary = ReturnType<typeof summarise>;
