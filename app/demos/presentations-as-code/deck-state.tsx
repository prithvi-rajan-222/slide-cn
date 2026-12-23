"use client";

import * as React from "react";

import { DEFAULT_THEME } from "./themes";

/**
 * State that outlives a slide. `Deck` mounts one slide at a time, so anything a later
 * slide has to remember (the theme, who the deck is for, the checklist in the framed
 * app) lives above the deck, not inside a slide.
 */

export type Task = { id: number; label: string; done: boolean };

const INITIAL_TASKS: Task[] = [
	{ id: 1, label: "Write the deck in React", done: true },
	{ id: 2, label: "Open a pull request", done: true },
	{ id: 3, label: "Send the preview link", done: false },
];

export const AUDIENCE_MAX = 40;
export const AUDIENCE_PARAM = "for";

/** The name is untrusted input from a URL. Keep it short, single-line, and only ever render it as text. */
export function cleanAudience(raw: string | null | undefined) {
	return (raw ?? "").replace(/\s+/g, " ").trim().slice(0, AUDIENCE_MAX).trim();
}

type DeckState = {
	theme: string;
	setTheme: (id: string) => void;
	/** Cleaned name, or an empty string when nobody was named. */
	audience: string;
	/** What is in the name field right now. */
	audienceInput: string;
	setAudienceInput: (value: string) => void;
	tasks: Task[];
	setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

const DeckStateContext = React.createContext<DeckState | null>(null);

const subscribeToNothing = () => () => {};
const readSearch = () => window.location.search;
const readSearchOnServer = () => "";

export function DeckStateProvider({ children }: { children: React.ReactNode }) {
	const [theme, setTheme] = React.useState(DEFAULT_THEME);
	const [tasks, setTasks] = React.useState(INITIAL_TASKS);

	// The query string is read on the client only, after hydration, so the page still
	// renders statically. The server and the first client render both see "".
	const search = React.useSyncExternalStore(subscribeToNothing, readSearch, readSearchOnServer);
	const fromUrl = React.useMemo(
		() => cleanAudience(new URLSearchParams(search).get(AUDIENCE_PARAM)),
		[search]
	);
	const [typed, setTyped] = React.useState<string | null>(null);
	const audienceInput = typed ?? fromUrl;
	const audience = cleanAudience(audienceInput);

	const setAudienceInput = React.useCallback((value: string) => {
		const next = value.slice(0, AUDIENCE_MAX);
		setTyped(next);
		// Keep the address in step, so the link you copy is the personalised one.
		const url = new URL(window.location.href);
		const name = cleanAudience(next);
		if (name) url.searchParams.set(AUDIENCE_PARAM, name);
		else url.searchParams.delete(AUDIENCE_PARAM);
		window.history.replaceState(window.history.state, "", url);
	}, []);

	const value = React.useMemo(
		() => ({ theme, setTheme, audience, audienceInput, setAudienceInput, tasks, setTasks }),
		[theme, audience, audienceInput, setAudienceInput, tasks]
	);

	return <DeckStateContext.Provider value={value}>{children}</DeckStateContext.Provider>;
}

export function useDeckState() {
	const state = React.useContext(DeckStateContext);
	if (!state) throw new Error("useDeckState must be used inside DeckStateProvider");
	return state;
}
