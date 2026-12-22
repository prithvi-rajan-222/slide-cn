import type { Metadata } from "next";
import { Fraunces } from "next/font/google";

import { PitchDeck } from "./deck";

// The deck's headline face. Body text stays in the site's Geist.
const display = Fraunces({
	subsets: ["latin"],
	variable: "--font-pitch-display",
	axes: ["opsz"],
	display: "swap",
});

export const metadata: Metadata = {
	title: "Pitch deck demo: a seed round, built in React",
	description:
		"A twelve-slide startup pitch deck built with Slide-CN. Count-up stats, a chart that changes its claim on the next key, a working product demo in a browser frame, and a market model investors can change live.",
};

export default function PitchDeckPage() {
	return <PitchDeck className={display.variable} />;
}
