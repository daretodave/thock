# 17 — Recurring reader-questions column

> A recurring guides-pillar article format that bundles several
> genuinely repeated reader questions into one FAQ-style piece,
> instead of each question only ever surfacing inside an
> unrelated article's margins. No schema change, no new route —
> a new MDX content pattern the guides pillar already has room
> for.

## Why

Candidate `[score 6.0]` (`plan/CANDIDATES.md`, proposed
2026-11-12 via field research, re-evidenced three times through
2026-12-03 with the same signal — community discussion spaces
sustain a recurring megathread that channels first-timer and
budget-tier buyer questions into a durable, searchable format
rather than one-off posts), 43 days old, past
`promote_after_days: 7` and at `promote_floor: 6.0` — auto-
promoted (aged) by `/expand`.

The field signal is consistent across three independent
re-evidence passes (2026-11-18, 2026-11-24, 2026-12-03): buyer
questions on hobby forums and community spaces repeatedly stack
the same narrow cluster of constraints (budget band, noise
level, hot-swap/firmware support, compatibility) rather than
asking about one spec in isolation, and guides answering
first-time buyer questions increasingly treat things like
hot-swap sockets and open firmware remapping as baseline
expectations rather than selling points. thock already answers
individual buyer questions by proxy — scattered across
`*-buying-guide` articles (`beginners-switch-buying-guide`,
`switch-actuation-weight-buying-guide`,
`keyboard-layout-sizes-buying-guide`, etc.) — but no surface
groups the actual recurring *questions* themselves into one
place a reader (or a future content-gap pass) can point to.

This is a content-format gap, not a data or schema gap:
`GroupBuySchema`-style structured records aren't involved; this
is prose, through `@thock/content` like every other article.

## Design

- **No new route, no new pillar.** The column publishes as an
  ordinary `guides`-pillar MDX article
  (`apps/web/src/content/guides/`), using the pillar's existing
  rendering, RSS feed (`/feed/guides.xml`), and OG-image
  machinery untouched.
- **A recognizable recurring shape, not a one-off article.**
  Each installment bundles 4-8 distinct reader questions under
  one theme-free FAQ structure (one heading per question, a
  direct answer first, then the nuance) — not a single deep dive
  on one topic. Title pattern: `"Reader questions: <short theme
  or date range>"` (mirrors the newsletter's `thock-weekly-NNN`
  numbering precedent at `apps/web/src/content/newsletters/`,
  but as ordinary guides content, not a separate newsletter
  issue).
- **Sourced from genuinely repeated questions, not invented
  ones.** A question qualifies when it's attested by ≥2
  independent signals: the weekly field-research pass
  (`scripts/generators/research.mjs`, already running against
  "keyboard enthusiast community discussion and buyer
  questions" per `bearings.md`'s Research topics), a GH issue,
  or a `/critique` comprehension finding. Single-signal
  questions wait for a second signal rather than filling a
  slot early — mirrors this candidate's own aged-promotion bar
  (one audit row = wait; multiplicity = real).
- **New tag, not a new taxonomy.** Add `reader-questions` to
  `apps/web/src/content/tags.json` (the existing tag-registry
  pattern every article already extends) so the format is
  filterable and cross-linkable like any other tag, without a
  schema or routing change.
- **Cadence rides the existing guides-pillar quota, not a new
  one.** No separate SLA or generator cadence is introduced —
  when a `/ship-content` guides-pillar pick is due (Rule 1,
  `bearings.md`) and ≥4 qualifying questions have accumulated
  since the last installment, `content-curator` may choose this
  format for that pick instead of a single-topic guide. The
  choice criterion (accumulated-question threshold, where the
  running list of qualifying questions lives) is left to the
  chunk that builds this — likely a small scratch list inside
  `plan/` or a dedicated tracking file, not a new schema.

### Decisions made upfront (do not ask)

- **Guides pillar, not a sixth pillar.** The field signal is
  about buyer-question content, which is squarely what
  `/guides` already covers; a new pillar would fragment the
  URL contract for no reader benefit.
- **Not a newsletter issue.** The newsletter already has its
  own weekly cadence and voice (digest of the week's content);
  this format is evergreen explainer content revisited when
  enough new questions accumulate, not tied to a publish
  schedule.
- **No comments thread, no live Q&A submission form.**
  `spec.md`'s non-goals rule out reader-submitted content
  surfaces; every question in a column comes from the existing
  research/issue/critique signal pipeline, authored
  editorially like any other article.

## Acceptance

- **A1** At least one published `guides`-pillar MDX article uses
  the reader-questions format: 4+ distinct Q&A entries, each
  attested by ≥2 independent signals (field research, GH issue,
  or critique finding) cited in the article's own sourcing or
  in the shipping commit.
- **A2** `apps/web/src/content/tags.json` carries a
  `reader-questions` tag, applied to that article's frontmatter.
- **A3** No new route, schema field, or data record. The article
  renders through the existing `guides` pillar page, RSS feed,
  and OG-image pipeline with no special-casing.
- **A4** The format's selection criterion (accumulated
  qualifying-question threshold before a column ships instead of
  a single-topic guide) is documented in `plan/bearings.md` or
  the owning chunk's own file, so a future `/ship-content` pick
  can apply it mechanically rather than re-deciding each time.

## Open questions

None.

## Chunks

Measure: 4 open · 0 closed · next A5

- [ ] **17.1** add a `reader-questions` tag to
  `apps/web/src/content/tags.json`'s tag registry · S · closes
  A2 · needs —
- [ ] **17.2** document the reader-questions column's selection
  criterion (accumulated qualifying-question threshold before a
  column ships instead of a single-topic guide; where the
  running list of qualifying questions lives) in
  `plan/bearings.md`'s "Content velocity & editorial cadence"
  section, alongside Rules 1-4 · S · closes A4 · needs —
- [ ] **17.3** source 4+ reader questions, each attested by ≥2
  independent signals (field research, a GH issue, or a
  critique finding), and ship the first `guides`-pillar
  reader-questions MDX article via `content-curator`, tagged
  `reader-questions`, citing each question's sourcing in the
  article or the shipping commit · M · closes A1, A3 · needs
  17.1, 17.2
