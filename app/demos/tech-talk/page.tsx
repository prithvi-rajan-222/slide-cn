import type { Metadata } from "next";

import { TechTalkDeck } from "./deck";

export const metadata: Metadata = {
	title: "The cache that made us slower: an engineering talk built with Slide-CN",
	description:
		"A conference talk written as React components: an architecture diagram that builds with the arrow keys, a replayed terminal session, a cache stampede simulation that runs on the slide, and a live whiteboard for questions.",
	// The demos layout opts every demo out of indexing. This one is meant to be found.
	robots: { index: true, follow: true },
};

export default function TechTalkPage() {
	return <TechTalkDeck />;
}
