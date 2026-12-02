# 12 — Catalog primary-source verification pass

> A one-time verification pass over every switch, board, and
> keycap-set record in `/data/`, checking each against one
> primary vendor source and correcting any drift, plus a prose
> follow-up on any already-published article whose copy repeats
> a corrected field.

## Why

Candidate `[score 6.0]` (`plan/CANDIDATES.md`, proposed
2026-08-23, 99 days old, re-evidenced 0 — picked by `node
scripts/plan/promote.mjs due` under `promote_queue_depth: 2`
with 1 open spec), auto-promoted (aged) `/march` Step 0 depth
promotion.

The site's current articles are citation-driven
(content-curator cites primary vendor sources directly in
prose), but the catalog underneath was largely populated
earlier and less rigorously. One content-drafting cycle
(2026-08-23, the 7 deep-dive articles shipping that window)
touched roughly 7 of the catalog's 38 switch/board/keycap-set
records and found 6 factually wrong against their vendor's own
page: `data/boards/mode-sonnet.json` (wrong layout/angle/mount
system), `data/switches/gazzew-boba-lt.json` (wrong
weight/silence classification), `data/switches/gateron-magnetic-jade.json`
(wrong force/travel figures), `data/switches/cherry-mx2a-silent-black.json`
(wrong travel/force), two Gazzew records' dampener-location/lube-location
copy, and `data/keycap-sets/mt3-devtty.json` (wrong material
claim). A hit rate that high on a small, non-random sample
implies the remaining ~31 untouched records were very likely
populated the same way and simply haven't been checked yet —
not that they're clean.

Left unchecked, this surfaces reactively: every time a new
article's research happens to touch an existing record, the
drift becomes a live, published self-contradiction between the
article and the catalog page beneath it (the exact shape
already seen in the Gazzew Boba U4T correction). A proactive
one-time pass collapses N future reactive discoveries into one
bounded phase, the same logic already used to justify this
file's other reactive-pattern candidates, applied here to data
instead of code.

Follow-up evidence (expand pass 347, folded into this spec's
scope rather than tracked separately): of the original 6 named
rows, 5 are already corrected directly via `/ship-data`
(`mode-sonnet`, `gazzew-boba-lt`, `gateron-magnetic-jade`,
`cherry-mx2a-silent-black`, `gazzew-boba-u4t` — closing #911,
#912, and #914 respectively); only `mt3-devtty`'s
doubleshot-vs-dye-sub claim `[4.0]` remains open in
`plan/AUDIT.md`. Two of those corrections already produced four
downstream stale-reference rows in published prose/art
(`silent-switch-damping-deep-dive.mdx` citing the old wrong
Boba LT example twice; two Mode Sonnet pieces whose hero art and
POM+gasket framing still assume the old 65% shape) — concrete
proof that the "sweep dependent prose/art for the same field"
half of this phase's scope is live work, not a hypothetical.

## Design

- **Verification**: `scout` re-verifies every switch (18),
  board (10), and keycap-set (10) record's key spec fields
  (force/travel/weight for switches; layout/angle/mount for
  boards; material/profile for keycap-sets) against one primary
  vendor source per record, following the citation pattern
  already proven in the 7 deep-dive articles. The already-filed
  `mt3-devtty` row is folded in as part of this pass rather than
  re-verified from scratch; the 5 already-corrected records are
  skipped (done).
- **Correction**: `ship-data` (single records) or `data-steward`
  (if the batch is large enough to warrant one pass) corrects
  any drift found, one commit per record or one batched commit
  per entity type — whichever `ship-data`'s own conventions
  prefer.
- **Prose/asset follow-up**: for each corrected field, grep
  published MDX under `apps/web` (or wherever article content
  lives) for copy that repeats the old value; file or fix
  mismatches the same way the `gazzew-boba-lt` / `mode-sonnet`
  follow-ups above already did.
- **No schema change.** Every field being checked already
  exists on the relevant Zod schema in
  `packages/data/src/schemas/`.

### Decisions made upfront (do not ask)

- **Scope is the existing 38 catalog records only** (18
  switches + 10 boards + 10 keycap-sets) — not a general content
  fact-check of every article, and not a new recurring checker.
  This is a one-time pass; if it reveals the problem recurs, a
  separate guard candidate (not this spec) should propose
  ongoing verification tooling.
- **One primary vendor source per record** is sufficient
  evidence to correct a field; no second-source corroboration
  required, matching the bar already used in the 7 deep-dive
  articles that surfaced this problem.
- **Distinct from the separate Pending `[7.5]` "content-fact-vs-catalog
  numeric-spec audit" candidate.** That candidate diffs article
  prose against the catalog assuming the catalog is ground
  truth. This spec is the opposite failure mode — the catalog
  itself may be wrong relative to the vendor's own page — so the
  two don't overlap and this spec doesn't block or supersede
  that candidate.

## Acceptance

- **A1** Every switch (18), board (10), and keycap-set (10)
  record in `/data/` has been checked against one primary
  vendor source for its key spec fields (force/travel/weight;
  layout/angle/mount; material/profile respectively).
- **A2** Every drift found by A1 is corrected in `/data/` via
  `ship-data` or `data-steward`, each correction validated by
  `@thock/data`'s schema checks.
- **A3** Every already-published article whose prose or hero
  art repeats a field corrected under A2 is identified and
  fixed (or, if out of scope for a single chunk, filed as its
  own follow-up row in `plan/AUDIT.md`).
- **A4** `node scripts/plan-check.mjs --since HEAD` green.

## Open questions

None.

## Chunks

Measure: 4 open · 0 closed · next A5

- [ ] **12.1** verify the 14 unverified switch records (18
  total minus the 4 already corrected: `gazzew-boba-lt`,
  `gateron-magnetic-jade`, `cherry-mx2a-silent-black`,
  `gazzew-boba-u4t`) against one primary vendor source each for
  force/travel/weight; correct any drift via `ship-data`; grep
  published MDX under `apps/web` for copy repeating a corrected
  field and fix or file a follow-up `plan/AUDIT.md` row · L ·
  partial A1, A2, A3 · needs —
- [ ] **12.2** verify the 9 unverified board records (10 total
  minus `mode-sonnet`, already corrected) against one primary
  vendor source each for layout/angle/mount; correct any drift
  via `ship-data`; same prose/asset follow-up as 12.1 · M ·
  partial A1, A2, A3 · needs —
- [ ] **12.3** verify all 10 keycap-set records against one
  primary vendor source each for material/profile (including
  completing the already-filed `mt3-devtty`
  doubleshot-vs-dye-sub row, `plan/AUDIT.md` `[4.0]`); correct
  any drift via `ship-data`; same prose/asset follow-up as
  12.1; confirm `node scripts/plan-check.mjs --since HEAD`
  green across the whole phase · M · closes A1, A2, A3, A4 ·
  needs 12.1, 12.2
