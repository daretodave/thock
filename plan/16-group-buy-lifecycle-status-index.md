# 16 — Group-buy lifecycle status index

> A read-only `/group-buys/lifecycle` view that groups every
> group-buy record by its current lifecycle stage (announced,
> live, closed, shipped, delayed, cancelled) instead of the
> existing live/announced/ended three-bucket partition, so a
> reader can see where every buy — including delayed and
> cancelled ones the main page folds away — actually sits.

## Why

Candidate `[score 6.0]` (`plan/CANDIDATES.md`, proposed
2026-11-12 via field research, re-evidenced three times through
2026-12-06 with the same signal — community trackers and vendor
guides describing group buys as a named multi-stage pipeline
(interest-check → group-buy window → production → fulfillment)
rather than scattered per-vendor pages), 36 days old, past
`promote_after_days: 7` and at `promote_floor: 6.0` — auto-
promoted (aged) by `/expand`.

Today's `/group-buys` page (`apps/web/src/app/group-buys/page.tsx`
+ `helpers.ts`) partitions records into exactly three buckets:
`live` (status `live`, or `announced` already past its
`startDate`, or any `delayed` record — Spec 04's "active-but-late"
rule), `announced` (future-dated), and `ended` (capped at 6, most
recent first, linking out to `/group-buys/past` for the rest).
`cancelled` records fall into `ended` with no distinct
affordance beyond a "CANCELLED" badge on the card itself
(`bearings.md`'s Spec 04 section). There is no page that answers
"how many buys are in each named stage right now" or "where are
the delayed/cancelled ones as their own group" — a reader has to
scroll every card on two pages and read each badge individually.
This is a derived-view gap, not a data gap: `GroupBuySchema.status`
already carries all six stages (`announced | live | closed |
shipped | delayed | cancelled`); nothing new needs to be recorded.

## Design

- **New route** `/group-buys/lifecycle` (added to the URL
  contract in `bearings.md`). Server component, same data source
  as the existing page (`@thock/data`'s group-buy loader), no new
  fetch or schema.
- **Six stage sections**, one per `status` enum value, in a fixed
  editorial order: `live`, `announced`, `delayed`, `closed`,
  `shipped`, `cancelled`. Each section header shows the stage name
  and a count; each row is a compact card (vendor + name + status
  date — `startDate` for announced/live, `endDate` for
  closed/shipped, nothing countdown-flavored per Spec 04's
  "absolute phrasing" rule) linking to `relatedArticle` when set,
  else the group-buy's own `url`.
- An empty stage renders the standing empty-state copy template
  (`bearings.md` "Decisions standing for the autonomous loop"):
  `"No <stage> group buys yet — check back soon."` — never hidden,
  so the six-stage shape stays visible even when a stage is
  momentarily empty.
- **No new schema fields, no new data records.** Pure
  re-partition of existing `GroupBuy[]` by `status`, replacing the
  candidate's "maybe a status-history note" option — a snapshot
  view is enough to answer the signal's "aggregate stage across
  vendors" ask; a dated history log is a separate, bigger idea not
  in scope here.
- **Cross-link, not a replacement.** `/group-buys` gains one line
  (near its existing `/group-buys/past` link) pointing to
  `/group-buys/lifecycle`; the lifecycle page's own intro links
  back to `/group-buys`. Neither page's existing partition logic
  (`partitionGroupBuys`, `splitLiveByUrgency`) changes.
- **Registration surface** (mirrors `/group-buys/past`'s own
  three touch points): `apps/web/src/app/sitemap.ts`,
  `apps/e2e/src/fixtures/canonical-urls.ts`, and
  `apps/e2e/src/fixtures/page-reads.ts`. A sibling
  `opengraph-image.tsx` ships alongside (every route gets one per
  `bearings.md`'s OG default).

### Decisions made upfront (do not ask)

- **Six fixed sections, not a filter toggle.** The ask (per the
  field signal) is visibility into every stage at once, not an
  interactive filter — simplest shape that answers it.
- **No countdown or relative-time language**, matching Spec 04's
  sub-rule: dates render absolute (`"opened 2026-07-10"`, `"closed
  2026-08-09"`), never "N days left" or "N weeks ago" (this is a
  static page, re-rendered at build/ISR time, not per-visit).
- **`cancelled` and `delayed` get their own sections** even though
  the main `/group-buys` page folds them into `live`/`ended` —
  that distinction is this page's entire point; don't mirror the
  main page's bucketing.

## Acceptance

- **A1** `/group-buys/lifecycle` renders six sections — live,
  announced, delayed, closed, shipped, cancelled — each showing
  every current `data/group-buys/*.json` record whose `status`
  matches, with a per-section count.
- **A2** An empty stage renders the standing empty-state copy
  template, never a missing or collapsed section.
- **A3** Each card links to `relatedArticle` when set, else the
  record's own `url`, and carries `rel="sponsored noopener"` on
  any outbound vendor link per `bearings.md`.
- **A4** `/group-buys` links to `/group-buys/lifecycle`, and the
  new page links back; no existing `/group-buys` or
  `/group-buys/past` partition logic changes.
- **A5** The route is registered in `sitemap.ts`,
  `canonical-urls.ts`, and `page-reads.ts`, and ships a sibling
  `opengraph-image.tsx`.
- **A6** No schema change in `packages/data/src/schemas/
  group-buy.ts`; no new or edited `data/group-buys/*.json` record.

## Open questions

None.

## Chunks

Measure: 6 open · 0 closed · next A7

- [ ] **16.1** build `/group-buys/lifecycle`: six-stage sections,
  counts, cards, empty-state, OG image, route registration · M ·
  closes A1, A2, A3, A5, A6 · needs —
- [ ] **16.2** cross-link `/group-buys` ↔ `/group-buys/lifecycle`
  · S · closes A4 · needs 16.1
