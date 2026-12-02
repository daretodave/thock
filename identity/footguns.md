# Footguns

One line per trap, each under its status's section:
`- **slug** · trap → rule · seen N× · last YYYY-MM-DD · open | watch | guarded by <the test, hook or lint>`

`## Open` is read before building. `## Watch` (settle creates it on
first use) holds single sightings, searched before a new line is
added. `## Guarded` holds the ones a test, hook or lint now catches.

## Open

- **alt-not-visible-text** · an `<img alt>` prop reads like a visible-text candidate by name → it's screen-reader-only fallback, never rendered to sighted readers; don't allowlist it as an attribute channel for readTime coverage · seen 1× · last 2026-11-28 · open
- **primary-source-403-fetch** · a manufacturer/vendor page cited as a "primary source" (gateron.com, drop.com, rndkbd.com, pantheonkeys.com, divinikey.com all did this) returns HTTP 403/429 to automated fetch → verify via WebSearch snippet extraction or an independent retailer's listing instead, and mark confidence medium not high when the primary page itself was never directly fetched · seen 1× · last 2026-12-02 · open
- **builder-coauthor-trailer** · a builder agent signs its commit with `Co-Authored-By:` even when the brief says no attribution trailers → the lead diffs the commit message before landing and amends it out, never trusts the brief alone · seen 1× · last 2026-12-02 · open
- **stale-fact-sibling-article** · a "grep for the old value" sweep checks only the article holding the corrected record's reference and misses a sibling article naming the same fact in its own worked example → grep the whole articles tree for the old value, not just the article under direct review · seen 1× · last 2026-12-02 · open
## Guarded
