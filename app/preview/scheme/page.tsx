import { SchemeDeck } from "./scheme-deck";

/** A deck with its own LIGHT tokens. Open it with the site in dark mode: it must not change. */
export default function SchemeLightPreview() {
	return <SchemeDeck scheme="light" />;
}
