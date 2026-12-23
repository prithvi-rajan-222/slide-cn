import { SchemeDeck } from "../scheme-deck";

/** A deck with its own DARK tokens. Open it with the site in light mode: it must not change. */
export default function SchemeDarkPreview() {
	return <SchemeDeck scheme="dark" />;
}
