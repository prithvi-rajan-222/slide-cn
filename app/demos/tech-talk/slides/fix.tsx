"use client";

import { CodeBlock } from "@/components/ui/slide-cn/code-block";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import { useSlideSteps } from "@/components/ui/slide-cn/slide";
import { Step } from "@/components/ui/slide-cn/step";

import { CodeTitle, type } from "../frame";

const before = `export async function getRules(region: string) {
  const key = \`rules:\${region}\`
  const hit = await redis.get(key)
  if (hit) return unpack(hit)

  const rules = await db.query(SQL, [region])
  await redis.set(key, pack(rules), "EX", 30)
  return rules
}`;

const after = `export async function getRules(region: string) {
  const key = \`rules:\${region}\`
  const entry = await readEntry(key)
  if (!entry) return refresh(key, region)
  if (Date.now() > entry.freshUntil) {
    refresh(key, region).catch(report)
  }
  return entry.rules
}

function refresh(key: string, region: string) {
  const running = inflight.get(key)
  if (running) return running
  const rebuilt = rebuild(key, region)
    .finally(() => inflight.delete(key))
  inflight.set(key, rebuilt)
  return rebuilt
}`;

const codeSize = "text-sm @3xl/slide:text-[0.9375rem] @[88rem]/slide:text-lg";

// Steps run in tree order, so this component, which sits inside the <Step>, takes its
// turn after the Step has appeared: first the new code shows, then the highlight moves.
function AfterCode() {
	const second = useSlideSteps(1) > 0;
	return (
		<>
			<p aria-live="polite" className={type.body}>
				<span className="font-semibold text-primary">{second ? "Then" : "First"}</span>{" "}
				{second
					? "nobody waits for it: serve the old rules and refresh behind."
					: "one rebuild per key, however many requests miss."}
			</p>
			<CodeBlock
				title={<CodeTitle>{second ? "cache.ts, after: stale while revalidate" : "cache.ts, after: single-flight"}</CodeTitle>}
				language="typescript"
				code={after}
				highlightLines={second ? [[4, 7]] : [[11, 18]]}
				className={codeSize}
			/>
		</>
	);
}

export function FixSlide() {
	return (
		<HorizontalSplit ratio={0.5} className={`items-stretch gap-6 @[88rem]/slide:gap-10 ${type.padding}`}>
			<HorizontalSplitLeft className="flex flex-col gap-5 @xl/slide:min-h-0 @[88rem]/slide:gap-7">
				<h1 className={type.heading}>Two changes to one function</h1>
				<CodeBlock
					title={<CodeTitle>cache.ts, before: every miss rebuilds</CodeTitle>}
					language="typescript"
					code={before}
					highlightLines={[[6, 7]]}
					className={codeSize}
				/>
				<p className={type.lede}>At every expiry, 60 requests reach line 6 together.</p>
			</HorizontalSplitLeft>
			<HorizontalSplitRight className="flex flex-col justify-center @xl/slide:min-h-0">
				<Step className="flex max-h-full min-h-0 flex-col gap-4">
					<AfterCode />
				</Step>
			</HorizontalSplitRight>
		</HorizontalSplit>
	);
}
