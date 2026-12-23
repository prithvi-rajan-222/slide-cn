"use client";

import { Boxes, Cloud, Database, GitBranch, Layers, Package } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useDeck } from "@/components/ui/slide-cn/deck";
import {
	LogoCloud,
	LogoCloudItem,
	LogoCloudMarquee,
	LogoCloudTitle,
} from "@/components/ui/slide-cn/logo-cloud";
import {
	TitleSlide,
	TitleSlideHeading,
	TitleSlideMeta,
	TitleSlideSubHeading,
} from "@/components/ui/slide-cn/title-slide";

// Placeholder data: replace before presenting
const integrations = [
	{ name: "Git", icon: GitBranch },
	{ name: "Containers", icon: Boxes },
	{ name: "Postgres", icon: Database },
	{ name: "Object storage", icon: Cloud },
	{ name: "Monorepos", icon: Layers },
	{ name: "npm", icon: Package },
];

function BackToStart() {
	const deck = useDeck();

	return (
		<Button type="button" variant="outline" size="lg" className="text-xl" onClick={() => deck.goTo(0)}>
			Back to the start ({deck.index + 1} of {deck.total})
		</Button>
	);
}

export function ClosingSlide() {
	return (
		<TitleSlide className="gap-8">
			<TitleSlideHeading className="text-7xl">Questions?</TitleSlideHeading>
			<TitleSlideSubHeading>The scheduler beta opens on October 6</TitleSlideSubHeading>
			<LogoCloud tone="mono" className="w-full max-w-4xl">
				<LogoCloudTitle>Works with what you already run</LogoCloudTitle>
				<LogoCloudMarquee duration={24}>
					{integrations.map((item) => (
						<LogoCloudItem key={item.name}>
							<item.icon aria-hidden /> {item.name}
						</LogoCloudItem>
					))}
				</LogoCloudMarquee>
			</LogoCloud>
			<BackToStart />
			{/* Placeholder data: replace before presenting */}
			<TitleSlideMeta>jane.doe@northwind.example</TitleSlideMeta>
		</TitleSlide>
	);
}
