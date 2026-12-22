"use client";

import * as React from "react";
import { Boxes, Cloud, Database, GitBranch, Layers, Zap } from "lucide-react";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";
import {
	HorizontalSplit,
	HorizontalSplitLeft,
	HorizontalSplitRight,
} from "@/components/ui/slide-cn/horizontal-split";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	LogoCloud,
	LogoCloudItem,
	LogoCloudList,
	LogoCloudMarquee,
	LogoCloudTitle,
} from "@/components/ui/slide-cn/logo-cloud";

/* Fictional companies. Every logo has a different shape on purpose. */

function Wordmark({
	name,
	width,
	className,
}: {
	name: string;
	width: number;
	className?: string;
}) {
	return (
		<svg viewBox={`0 0 ${width} 24`} role="img" aria-label={name} fill="currentColor">
			<text
				x="0"
				y="19"
				fontSize="22"
				textLength={width}
				lengthAdjust="spacingAndGlyphs"
				className={className}
			>
				{name}
			</text>
		</svg>
	);
}

function Northwind() {
	return (
		<svg viewBox="0 0 150 24" role="img" aria-label="Northwind" fill="currentColor">
			<path d="M2 20 12 3l10 17h-5l-5-9-5 9z" />
			<text x="30" y="19" fontSize="20" fontWeight="700" textLength="118" lengthAdjust="spacingAndGlyphs">
				Northwind
			</text>
		</svg>
	);
}

function Halcyon() {
	return (
		<svg viewBox="0 0 24 24" role="img" aria-label="Halcyon" fill="none" stroke="currentColor" strokeWidth="2.5">
			<circle cx="12" cy="12" r="9.5" />
			<path d="M8 6.5v11M16 6.5v11M8 12h8" strokeLinecap="round" />
		</svg>
	);
}

function Quanta() {
	return (
		<svg viewBox="0 0 96 24" role="img" aria-label="Quanta" fill="currentColor">
			<rect x="0" y="4" width="16" height="16" rx="4" />
			<rect x="20" y="4" width="16" height="16" rx="8" opacity="0.6" />
			<text x="44" y="19" fontSize="20" fontWeight="800" textLength="52" lengthAdjust="spacingAndGlyphs">
				quanta
			</text>
		</svg>
	);
}

function Meridian() {
	return (
		<svg viewBox="0 0 40 24" role="img" aria-label="Meridian" fill="currentColor">
			<path d="M0 22V2h6l7 11 7-11h6v20h-5.500V10.500L13 20.500 5.500 10.500V22z" />
			<circle cx="35" cy="19" r="3" />
		</svg>
	);
}

/* A full-colour raster-style logo, loaded through <img>, to show the image path. */
const VERTEX_SRC =
	"data:image/svg+xml;utf8," +
	encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 32"><path d="M4 4h8l6 16 6-16h8L20 30h-4z" fill="#7c3aed"/><text x="38" y="24" font-family="Helvetica,Arial,sans-serif" font-size="22" font-weight="700" fill="#6b7280">vertex</text></svg>`
	);

function Vertex() {
	// eslint-disable-next-line @next/next/no-img-element
	return <img src={VERTEX_SRC} alt="Vertex" />;
}

function Logos() {
	return (
		<>
			<LogoCloudItem>
				<Northwind />
			</LogoCloudItem>
			<LogoCloudItem>
				<Halcyon />
			</LogoCloudItem>
			<LogoCloudItem>
				<Quanta />
			</LogoCloudItem>
			<LogoCloudItem>
				<Wordmark name="OKAPI" width={84} className="font-black tracking-widest" />
			</LogoCloudItem>
			<LogoCloudItem>
				<Meridian />
			</LogoCloudItem>
			<LogoCloudItem>
				<Vertex />
			</LogoCloudItem>
			<LogoCloudItem>
				<Zap aria-hidden /> Boltline
			</LogoCloudItem>
			<LogoCloudItem>
				<Wordmark name="fern & co" width={104} className="font-serif italic" />
			</LogoCloudItem>
		</>
	);
}

function Stack() {
	return (
		<>
			<LogoCloudItem>
				<Database aria-hidden /> Postgres
			</LogoCloudItem>
			<LogoCloudItem>
				<Layers aria-hidden /> Redis
			</LogoCloudItem>
			<LogoCloudItem>
				<Cloud aria-hidden /> Workers
			</LogoCloudItem>
			<LogoCloudItem>
				<GitBranch aria-hidden /> Git
			</LogoCloudItem>
			<LogoCloudItem>
				<Boxes aria-hidden /> Containers
			</LogoCloudItem>
		</>
	);
}

export default function LogoCloudPreview() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. The whole slide: title + grid, original colours */}
				<Slide>
					<div className="flex h-full items-center justify-center p-6 @3xl/slide:p-16">
						<LogoCloud>
							<LogoCloudTitle>Trusted by teams at</LogoCloudTitle>
							<LogoCloudList>
								<Logos />
							</LogoCloudList>
						</LogoCloud>
					</div>
				</Slide>

				{/* 2. Monochrome, under a header */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>tone=&quot;mono&quot;</HeaderWithContentHeader>
						<HeaderWithContentContent className="flex flex-col justify-center gap-10">
							<p>One colour that follows the theme. Images become a silhouette.</p>
							<LogoCloud tone="mono" size="lg">
								<LogoCloudList>
									<Logos />
								</LogoCloudList>
							</LogoCloud>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 3. Marquee */}
				<Slide>
					<div className="flex h-full flex-col items-center justify-center gap-16 p-6 @3xl/slide:p-16">
						<LogoCloud tone="muted" size="lg">
							<LogoCloudTitle>4,000 companies ship with Northwind</LogoCloudTitle>
							<LogoCloudMarquee>
								<Logos />
							</LogoCloudMarquee>
							<LogoCloudMarquee reverse duration={45}>
								<Stack />
								<Stack />
							</LogoCloudMarquee>
						</LogoCloud>
					</div>
				</Slide>

				{/* 4. Beside other content, in a split */}
				<Slide>
					<HorizontalSplit ratio={0.5} className="gap-8 p-6 @3xl/slide:p-16">
						<HorizontalSplitLeft className="flex flex-col justify-center gap-4">
							<h2 className="text-3xl font-bold tracking-tight @3xl/slide:text-5xl">
								Built on boring, proven parts
							</h2>
							<p className="text-lg text-muted-foreground @3xl/slide:text-2xl">
								Lucide icons with a name beside them use the same item. The cloud
								counts its own width, so half a slide gets fewer columns.
							</p>
						</HorizontalSplitLeft>
						<HorizontalSplitRight className="flex items-center">
							<LogoCloud>
								<LogoCloudList>
									<Stack />
									<LogoCloudItem>
										<Northwind />
									</LogoCloudItem>
								</LogoCloudList>
							</LogoCloud>
						</HorizontalSplitRight>
					</HorizontalSplit>
				</Slide>

				{/* 5. Inside cards, small size, and a single row */}
				<Slide>
					<div className="grid h-full content-center gap-6 p-6 @3xl/slide:grid-cols-2 @3xl/slide:p-16">
						<Card>
							<CardHeader>
								<CardTitle>Integrations</CardTitle>
								<CardDescription>size=&quot;sm&quot; inside a Card</CardDescription>
							</CardHeader>
							<CardContent>
								<LogoCloud size="sm" tone="mono">
									<LogoCloudList>
										<Logos />
									</LogoCloudList>
								</LogoCloud>
							</CardContent>
						</Card>
						<Card>
							<CardHeader>
								<CardTitle>Backed by</CardTitle>
								<CardDescription>Three logos, one row, muted</CardDescription>
							</CardHeader>
							<CardContent>
								<LogoCloud size="sm" tone="muted">
									<LogoCloudList>
										<LogoCloudItem>
											<Halcyon />
										</LogoCloudItem>
										<LogoCloudItem>
											<Quanta />
										</LogoCloudItem>
										<LogoCloudItem>
											<Meridian />
										</LogoCloudItem>
									</LogoCloudList>
								</LogoCloud>
							</CardContent>
						</Card>
						<Card className="@3xl/slide:col-span-2">
							<CardHeader>
								<CardTitle>Optical correction</CardTitle>
								<CardDescription>
									The round mark is set a little taller with --logo-height on its own item
								</CardDescription>
							</CardHeader>
							<CardContent>
								<LogoCloud tone="mono">
									<LogoCloudList>
										<LogoCloudItem>
											<Northwind />
										</LogoCloudItem>
										<LogoCloudItem className="[--logo-height:--spacing(12)]">
											<Halcyon />
										</LogoCloudItem>
										<LogoCloudItem>
											<Quanta />
										</LogoCloudItem>
										<LogoCloudItem>
											<Vertex />
										</LogoCloudItem>
									</LogoCloudList>
								</LogoCloud>
							</CardContent>
						</Card>
					</div>
				</Slide>
			</Deck>
		</div>
	);
}
