"use client";

import {
	BrowserFrame,
	BrowserFrameBar,
	BrowserFrameContent,
	BrowserFrameUrl,
} from "@/components/ui/slide-cn/browser-frame";
import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";

export function BrowserShotSlide() {
	return (
		<HeaderWithContent className="p-12">
			<HeaderWithContentHeader>The new dashboard opens on what broke</HeaderWithContentHeader>
			<HeaderWithContentContent className="flex min-h-0 items-center justify-center">
				<BrowserFrame className="w-full max-w-4xl">
					<BrowserFrameBar>
						<BrowserFrameUrl>app.northwind.example/builds</BrowserFrameUrl>
					</BrowserFrameBar>
					<BrowserFrameContent ratio={1200 / 630}>
						{/* Placeholder image: replace with a real screenshot before presenting */}
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src="/og-image.png" alt="Placeholder for the build dashboard screenshot" />
					</BrowserFrameContent>
				</BrowserFrame>
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
