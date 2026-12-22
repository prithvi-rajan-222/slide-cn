"use client";

import {
	HeaderWithContent,
	HeaderWithContentContent,
	HeaderWithContentHeader,
} from "@/components/ui/slide-cn/header-with-content";

import { TalkAgenda } from "../components/talk-agenda";

export function AgendaSlide() {
	return (
		<HeaderWithContent className="p-12">
			<HeaderWithContentHeader>Four parts, twenty-five minutes</HeaderWithContentHeader>
			<HeaderWithContentContent className="flex flex-col justify-center">
				<TalkAgenda />
			</HeaderWithContentContent>
		</HeaderWithContent>
	);
}
