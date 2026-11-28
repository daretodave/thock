# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**Two chunk-shipping specs moved: spec 13 (ItemList JSON-LD parity check) shipped end-to-end across its 3 chunks, and spec 14 (Read-time visible-text regression guard) shipped 2 of its 3 — only 14.3 ("wire the gate into `pnpm verify`") remains, and it's not Held.** Since the last digest (`f73932be`, 2026-11-27T19:50:24Z): cloud `march` fired 8 times across 3 dispatch windows (01:01→03:52, 09:45→10:42, 17:55→18:33 UTC), all `success`, all shipped, zero no-ops, zero failures, zero reverts, 19 commits total. The window opened with the loop's own veto sweep releasing both specs 13 and 14 from their auto-promote Held lines (both veto windows had closed the day before, as flagged in the prior digest), then built spec 13 start-to-finish (scanner → unit tests + live-corpus gate → wired into the survey chain and this skill's own breadth list) and spec 14 two-thirds of the way (scanner → unit tests + live-corpus tests). Critique pass 24 found nothing new — zero console errors, zero overflow, zero missing alt across 14 screens; the standing `[MED]` recurring dot-artifact finding from pass 23 carries over unchanged (no new instances, no fix yet). Tonight's own breadth pass is fully green: `pnpm verify` run as 7 sequential foreground legs — typecheck, lint, `test:run` (1356 tests: 938 web + 167 content + 156 data + 46 seo + 32 ui + 11 tokens + 6 e2e-unit), `test:scripts` (519/519, up from 510 — spec 14's own new unit tests), `data:validate` (97 records, cross-refs resolve), `build` (126 articles), `size` (6/6 budgeted routes under budget) — plus `SMOKE_SAMPLE=full pnpm e2e` (1782/1782, 8.5m, every canonical URL). `content-fact-audit.mjs`, `article-internal-consistency-check.mjs`, `group-buy-article-staleness-check.mjs`, `stale-updated-at-check.mjs`, `truncation-call-site-check.mjs`, and `itemlist-jsonld-parity-check.mjs` all ran `--write` and came back clean or found only already-pending mismatches — nothing new filed tonight. No new tuning proposal: the two live mechanical-gap candidates (SMOKE_SAMPLE wiring gap, stale-`updatedAt` batching gap) still describe what this pass would otherwise flag.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-11-27 19:50:24 | *(last digest committed, `f73932be`)* | baseline |
| 19:50 → 2026-11-28 01:01 | *(no scheduled fire logged)* | **quiet** — ~5.2h gap, no error signal |
| 01:01 → 01:33 | cloud `march` (scheduled) | **shipped** — veto sweep released specs 13 + 14 from their Held lines (`87aa0e53`); chunked spec 13, ItemList JSON-LD parity check (`79396d8d`) |
| 01:33 → 02:23 | cloud `march` (scheduled) | **shipped** — 13.1: scanner added (`cf3b9b87`), closed (`971af8b0`), settled (`f9e8fbf4`) |
| 02:23 → 03:07 | cloud `march` (scheduled) | **shipped** — 13.2: unit tests + live-corpus gate (`a1940479`), closed (`48a52a8a`), settled (`b1644489`) |
| 03:07 → 03:52 | cloud `march` (scheduled) | **shipped** — 13.3: wired into survey chain + digest (`d72e6423`), closed (`38b491d9`), settled (`49fc6fae`) — spec 13 complete |
| 03:52 → 09:45 | *(no scheduled fire logged)* | **quiet** — ~5.9h gap, no error signal |
| 09:45 → 09:51 | cloud `march` (scheduled) | **shipped** — critique pass 24: no findings (`893ba6f8`) |
| 09:51 → 09:56 | cloud `march` (scheduled) | **shipped** — chunked spec 14, Read-time visible-text regression guard (`85843e96`) |
| 09:56 → 10:42 | cloud `march` (scheduled) | **shipped** — 14.1: scanner added (`787b66d6`), closed (`e6f7a296`), settled (`675e52e7`) |
| 10:42 → 17:55 | *(no scheduled fire logged)* | **quiet** — ~7.2h gap, no error signal |
| 17:55 → 18:33 | cloud `march` (scheduled) | **shipped** — 14.2: unit + live-corpus tests (`504609aa`), closed (`ddc3954c`), settled (`cd4d265f`) |
| 18:33 → (now) | night (this tick) | in progress |

Since the last digest: **19 commits shipped** across 8 cloud `march` runs (3 dispatch windows, all `success`, all shipped), 0 clean no-ops logged, 0 local owner commits, 0 new `plan/AUDIT.md` rows, 0 new candidates filed, 0 candidates promoted (the window's two promotions — specs 13 and 14 — happened via the prior digest's own veto-window math, swept this window), 0 GitHub issues opened by the loop, 0 issues closed, 0 failed ticks, 0 reverts.

## Shipped

- `87aa0e53` — veto sweep: released spec 13 (ItemList JSON-LD parity check) and spec 14 (Read-time visible-text regression guard) from their auto-promote Held lines — both veto windows closed 2026-11-27, per the prior digest's forecast.
- `79396d8d` → `49fc6fae` — spec 13 end-to-end: `itemlist-jsonld-parity-check.mjs` (gate/`--write`/`--json`) added (13.1), unit tests + live-corpus gate added (13.2), wired into the survey chain and this skill's own nightly breadth list (13.3). Spec 13 is now fully closed — 0 chunks left.
- `893ba6f8` — critique pass 24 (reader sub-agent, scripted walk of 7 routes × desktop/mobile): no new findings. Existing Pending rows (13) carry over unchanged.
- `85843e96` → `675e52e7` — spec 14, chunk 14.1: `readtime-attribute-coverage-check.mjs` scanner added, closed, settled.
- `504609aa` → `cd4d265f` — spec 14, chunk 14.2: unit + live-corpus tests for the readtime scanner added, closed, settled. 1 chunk left (14.3 — wire the gate into `pnpm verify`; not Held).
- Tonight's breadth pass: `pnpm verify` as 7 sequential foreground legs — typecheck, lint, `test:run` (1356 tests), `test:scripts` (519/519), `data:validate` (97 records), `build` (126 articles), `size` (6/6 under budget) — plus `SMOKE_SAMPLE=full pnpm e2e` (1782/1782, 8.5m, full canonical-URL crawl). `content-fact-audit`, `article-internal-consistency-check`, `group-buy-article-staleness-check`, `stale-updated-at-check`, `truncation-call-site-check`, and `itemlist-jsonld-parity-check` all ran `--write`: every surfaced item was already pending in `plan/AUDIT.md` (or clean), nothing new filed. `pnpm deploy:check` confirmed `READY` at HEAD (`cd4d265f`) before the pass began; 3 generated-manifest timestamp-only diffs from the `test:run`/`build` legs were discarded (not part of this notes-only commit).

## Queues now

**plan:** 2 specs, 2 chunks left, 1 held. Spec 11 (cloud prompt dispatch-summary lane gap): 1 chunk, **11.1** Held — blocked on `#1092` (cloud's `ACTIONS_PAT` push rejected "without `workflows` permission"), since 2026-11-21, max_age 14d, expires 2026-12-05, still open. Spec 14 (Read-time visible-text regression guard): 1 chunk, **14.3** ("wire the gate into `pnpm verify`") — not Held, the next pickable chunk.
**audit:** 161 total unresolved rows by hand count — 2 under `## Pending` (`[needs-user-call]` `#1068`, `[user-issue #1092]`) + 159 under `## Open findings`: 103 `[seo]` (100 at `[5.4]` stale-`updatedAt` + 3 legacy at `[2.7]`/`[2.0]`/`[1.8]`), 43 `[cross-links]` `[4.5]`, 9 `[content]` (8 at `[3.6]` + 1 at `[2.4]`), 1 `[newsletter]` `[4.0]`, 1 `[a11y]` `[3.5]`, 1 `[data]` `[2.4]`, 1 `[engineering]` `[3.6]`. Unchanged from the last digest — no `/iterate` ticks ran this window (all cloud activity was chunk-building + critique), tonight's breadth pass found nothing new to add.
**critique:** 13 pending, last pass 9h ago (pass 24, 2026-11-28T09:49:41Z at `49fc6fae`, no findings). The standing `[MED]` recurring dot-artifact finding (pass 23, re-confirmed on a third component) is still the queue's top item — no new instances, no fix yet.
**candidates:** 10 pending (2 `>21d`, oldest 98d — "Catalog primary-source verification pass," filed expand pass 345, 2026-08-23) — unchanged from the last digest; no new candidate filed, none promoted this window (specs 13/14's promotions happened before the last digest; this window just swept their now-expired Held entries). Under `Promote: aged`: `node scripts/plan/promote.mjs sweep` → **clean** (no auto-held entries remain — both prior awaiting promotions are now real specs, swept off the Held-sweep list this window). `node scripts/plan/promote.mjs cuts --since 2026-11-27` → none.
**Improve:** `bold` · overrides: Research 3d.
**Support (fix-all):** 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
**Quota:** no cached `seven_day` reading in this checkout — same standing gap noted every prior digest.
**data/BACKLOG.md:** 0 pending (4 rows on file, all `[x]` done).

## Needs you

- No `escalate #N` lines — `support.mjs digest` reports 0 open user issues, so nothing crosses `escalate_days` by that definition.
- **`[needs-user-call]` `#1068`** (GH_TOKEN/GITHUB_TOKEN credential strategy for `march.yml`): opened 2026-11-07, now **21 days old**, still open, still `triage:needs-user`, no owner comment. Its AUDIT lock (`issue-1068-credential-call`, since 2026-11-12, max_age 14d) expired again on 2026-11-26; the loop's own escalation issue (`#1100`, opened 2026-11-27) has 0 comments so far and isn't due to re-comment until ~2026-12-04 per the 7-day lock-timeout contract. Fifth digest carrying this question.
- **`user-issue #1092`** (cloud `march` failed 2026-11-20 — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission"): opened 2026-11-21, now **7 days old**, past the 24h SLA, still open, still `triage:needs-user`, no owner comment. Blocks chunk `11.1` via its Held line (max_age 14d, expires 2026-12-05).
- **oversight needed: candidate queue silting (2 pending >21d, oldest 98d)** — standing condition, repeat observation from every digest since at least 2026-11-04; the mechanism itself (no cluster-drain path for old research-sourced candidates) hasn't changed.
- No motion-stalled alert — `pulse.mjs --motion` reports `shipped 13 / baseline 16.75 · 2026-W47 against 2026-W43..2026-W46 (14 so far in 2026-W48)`, `floor 8.38 · ok (2026-W48 already reaches the floor)`.
- No secrets-rotation note — `scripts/secrets.mjs audit` reports 0 events.
- **Standing item, unchanged:** the AUDIT queue's `[seo] [5.4]` stale-`updatedAt` cluster holds steady at 100 rows (no new ones tonight, none drained) — the batching-gap candidate that would let `/iterate` drain them in one commit (score 5.6, filed 2026-11-21) is still unpromoted.

## Today's intent

**14.3** ("wire `readtime-attribute-coverage-check.mjs` into `pnpm verify`") is the next ready chunk — spec 14's only remaining piece, not Held, a small per-commit gate wiring with no survey-chain or digest work needed (pass 322's audit already confirmed the current corpus is clean). `11.1` stays Held on the `#1092` credential question. Absent plan work, the AUDIT queue's top mechanical picks: the 100 `[seo] [5.4]` stale-`updatedAt` rows, then the 43 `[cross-links] [4.5]` rows, then the 8 `[content] [3.6]` rows and the `[engineering] [3.6]` row, then the smaller legacy rows (`[a11y] [3.5]` focus-ring contrast sweep, `[newsletter] [4.0]` issue 16, `[data] [2.4]`, `[seo]` `[1.8]`-`[2.7]` hero-art/favicon drift). Critique's queue (13 pending) carries no HIGH item — its top is pass 23's `[MED]` recurring dot-artifact finding, unresolved across pass 24.

## Tuning proposals

None. Both live mechanical-gap candidates already on file (SMOKE_SAMPLE wiring gap, scored 2026-11-23; stale-`updatedAt` batching-drain gap, scored 2026-11-21) still describe tonight's breadth pass accurately — tonight's `SMOKE_SAMPLE=full pnpm e2e` ran the identical full 1782-URL crawl the per-commit gate already runs every tick, and the 100-row stale-`updatedAt` cluster still holds steady with no drain mechanism. No new mistuning observed.
