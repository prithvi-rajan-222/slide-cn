import type { Metadata } from "next";

import { SITE_NAME } from "@/lib/seo";

import { PresentationsAsCodeDeck } from "./deck";

const title = "Presentations as code: a deck that is an app";
const description =
	"A live Slide-CN deck. Every slide is a React component, so it has state, live data, a working product and a theme you can swap. Arrow keys to navigate.";

// app/demos/layout.tsx marks demos noindex. This one is the public showcase, so it opts back in.
export const metadata: Metadata = {
	title,
	description,
	alternates: { canonical: "/demos/presentations-as-code" },
	robots: { index: true, follow: true },
	// Next replaces these objects whole, so the image set in the root layout is repeated here.
	openGraph: {
		type: "website",
		siteName: SITE_NAME,
		title,
		description,
		url: "/demos/presentations-as-code",
		images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: ["/og-image.png"],
	},
};

export default function PresentationsAsCodePage() {
	return <PresentationsAsCodeDeck />;
}
