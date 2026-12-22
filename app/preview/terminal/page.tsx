"use client";

import { Deck } from "@/components/ui/slide-cn/deck";
import { Slide } from "@/components/ui/slide-cn/slide";
import { HeaderWithContent, HeaderWithContentContent, HeaderWithContentHeader } from "@/components/ui/slide-cn/header-with-content";
import { HorizontalSplit, HorizontalSplitLeft, HorizontalSplitRight } from "@/components/ui/slide-cn/horizontal-split";
import {
	Terminal,
	TerminalCommand,
	TerminalContent,
	TerminalHeader,
	TerminalOutput,
	TerminalReplay,
	TerminalTitle,
} from "@/components/ui/slide-cn/terminal";

const buildLog = [
	"   Next.js 16.0.1 (Turbopack)",
	"   Creating an optimized production build ...",
	" ✓ Compiled successfully in 4.2s",
	"   Linting and checking validity of types ...",
	"   Collecting page data ...",
	" ✓ Generating static pages (42/42)",
	"   Finalizing page optimization ...",
	"   Collecting build traces ...",
	"",
	"Route (app)                         Size  First Load JS",
	"┌ ○ /                            5.21 kB         148 kB",
	"├ ○ /blog                        1.87 kB         121 kB",
	"├ ● /docs/[[...slug]]            12.4 kB         187 kB",
	"├ ○ /demos/slide-cn-introduction 9.02 kB         162 kB",
	"└ ○ /sitemap.xml                   127 B         102 kB",
];

export default function TerminalPreviewPage() {
	return (
		<div className="fixed inset-0">
			<Deck>
				{/* 1. The terminal is the slide */}
				<Slide>
					<div className="flex h-full w-full items-center justify-center p-6 @3xl/slide:p-16">
						<Terminal className="max-w-5xl">
							<TerminalHeader>
								<TerminalTitle>~/talks/react-conf</TerminalTitle>
								<TerminalReplay />
							</TerminalHeader>
							<TerminalContent>
								<TerminalCommand>pnpm dlx shadcn@latest init</TerminalCommand>
								<TerminalOutput variant="success">✔ Created components.json</TerminalOutput>
								<TerminalCommand>pnpm dlx shadcn@latest add @slide-cn/slide-cn-default</TerminalCommand>
								<TerminalOutput>Installing dependencies ...</TerminalOutput>
								<TerminalOutput delay={900} variant="success">
									✔ Added 14 components to components/ui/slide-cn
								</TerminalOutput>
								<TerminalCommand>pnpm dev</TerminalCommand>
								<TerminalOutput>Ready on http://localhost:3000</TerminalOutput>
								<TerminalCommand />
							</TerminalContent>
						</Terminal>
					</div>
				</Slide>

				{/* 2. Under a header, with more output than fits: the body scrolls as it plays */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>The build, start to finish</HeaderWithContentHeader>
						<HeaderWithContentContent className="min-h-0">
							<Terminal className="h-full">
								<TerminalHeader>
									<TerminalTitle>pnpm build</TerminalTitle>
									<TerminalReplay />
								</TerminalHeader>
								<TerminalContent>
									<TerminalCommand>pnpm build</TerminalCommand>
									{buildLog.map((line, index) => (
										<TerminalOutput key={index} delay={220} className="whitespace-pre">
											{line || " "}
										</TerminalOutput>
									))}
									<TerminalCommand delay={800}>pnpm start</TerminalCommand>
									<TerminalOutput variant="success">✓ Ready in 312ms</TerminalOutput>
								</TerminalContent>
							</Terminal>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 3. One side of a split, dark window on any theme */}
				<Slide>
					<HorizontalSplit ratio={0.4} className="gap-6 p-6 @3xl/slide:gap-12 @3xl/slide:p-12">
						<HorizontalSplitLeft className="flex flex-col justify-center gap-4">
							<h2 className="text-3xl font-bold tracking-tight @3xl/slide:text-5xl">
								One command to deploy
							</h2>
							<p className="text-lg text-muted-foreground @3xl/slide:text-2xl">
								<code>variant=&quot;dark&quot;</code> keeps the window dark on a light slide,
								using the theme&apos;s own dark tokens.
							</p>
						</HorizontalSplitLeft>
						<HorizontalSplitRight className="flex min-h-0 min-w-0 items-center">
							<Terminal variant="dark">
								<TerminalHeader>
									<TerminalTitle>deploy</TerminalTitle>
									<TerminalReplay />
								</TerminalHeader>
								<TerminalContent>
									<TerminalCommand>git push origin main</TerminalCommand>
									<TerminalOutput>
										{"Enumerating objects: 12, done.\nTo github.com:acme/keynote.git\n   4f233d2..9b1c0aa  main -> main"}
									</TerminalOutput>
									<TerminalCommand>vercel --prod --yes --scope acme --archive=tgz --build-env NODE_ENV=production</TerminalCommand>
									<TerminalOutput delay={700} variant="success">
										✔ Production: https://keynote.acme.dev [18s]
									</TerminalOutput>
								</TerminalContent>
							</Terminal>
						</HorizontalSplitRight>
					</HorizontalSplit>
				</Slide>

				{/* 4. No animation: the finished session, for screenshots and PDF export */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>Static, and every output variant</HeaderWithContentHeader>
						<HeaderWithContentContent className="grid min-h-0 content-start items-start gap-6 @4xl/slide:grid-cols-2">
							<Terminal animate={false}>
								<TerminalHeader>
									<TerminalTitle>animate=false</TerminalTitle>
								</TerminalHeader>
								<TerminalContent>
									<TerminalCommand>pnpm test</TerminalCommand>
									<TerminalOutput>default: 48 tests in 6 files</TerminalOutput>
									<TerminalOutput variant="success">success: 47 passed</TerminalOutput>
									<TerminalOutput variant="error">error: 1 failed</TerminalOutput>
								</TerminalContent>
							</Terminal>
							<Terminal animate={false}>
								<TerminalContent>
									<TerminalCommand prompt="❯">echo &quot;no header, custom prompt&quot;</TerminalCommand>
									<TerminalOutput>no header, custom prompt</TerminalOutput>
									<TerminalCommand prompt=">>>">print(sum(range(10)))</TerminalCommand>
									<TerminalOutput>45</TerminalOutput>
									<TerminalCommand prompt="❯" />
								</TerminalContent>
							</Terminal>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>

				{/* 5. Lines that must not wrap: the body scrolls sideways and keeps the swipe */}
				<Slide>
					<HeaderWithContent>
						<HeaderWithContentHeader>A table that must not wrap</HeaderWithContentHeader>
						<HeaderWithContentContent className="grid min-h-0 content-start items-start gap-6">
							<Terminal animate={false} className="max-w-3xl">
								<TerminalContent>
									<TerminalCommand>kubectl get pods --output wide</TerminalCommand>
									<TerminalOutput className="whitespace-pre">
										{"NAME                         READY   STATUS             RESTARTS   AGE     IP             NODE                      NOMINATED NODE\nquote-api-7d9f8b6c5d-2xk4q   1/1     Running            0          3d2h    10.42.1.17     ip-10-0-41-112.internal   <none>\nquote-api-7d9f8b6c5d-9zq7m   0/1     CrashLoopBackOff   14         3d2h    10.42.3.201    ip-10-0-43-87.internal    <none>"}
									</TerminalOutput>
								</TerminalContent>
							</Terminal>
						</HeaderWithContentContent>
					</HeaderWithContent>
				</Slide>
			</Deck>
		</div>
	);
}
