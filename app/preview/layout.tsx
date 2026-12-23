import type { Metadata } from "next";

// Component review decks. Useful while developing, not meant for search results.
export const metadata: Metadata = {
	title: "Component previews",
	robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
	return children;
}
