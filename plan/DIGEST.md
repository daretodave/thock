# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**Spec 14 (Read-time visible-text regression guard) finished end-to-end, content shipped one new guides article, and spec 12 (Catalog primary-source verification pass) auto-promoted from the candidate queue — but both plan specs now sit Held, so the loop has no pickable chunk heading into tomorrow.** Since the last digest (`13499228`, 2026-11-28T18:51:22Z): cloud `march` fired 6 times, 5 shipped and 1 clean no-op, zero failures, zero reverts, 14 commits total. Chunk 14.3 (wire the read-time gate into `pnpm verify`) landed first, closing spec 14 out completely. Critique pass 25 found 2 new items (0 high, 1 medium, 1 low) — most notably that the home/news hero's pure-recency sort surfaced a deliberately self-aware "we're covering this seven months late" piece as the site's lead story. The content-gap generator then dispatched and the loop shipped "RGB and backlighting: a buying guide" (issue `#1105`, opened and closed same tick). A depth-promotion tick auto-promoted the "Catalog primary-source verification pass" candidate to spec 12 (veto until 2026-12-01, issue `#1106`) and filed a data trend snapshot for 2026-W49. The issue-age generator refilled a third `## Pending` row for `#1103` (a self-reported miss: four 2026-11-28 commits shipped clean but without the mandated `Cloud-Run:` trailer — already triaged `needs-user`, informational only, no code fix needed). Tonight's own breadth pass is fully green: `pnpm verify` run as 8 sequential foreground legs — typecheck, lint, `test:run` (1345 tests), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (98 records), `build` (127 articles), `size` (6/6 under budget) — plus `e2e` (1798/1798, 8.2m). `SMOKE_SAMPLE=full pnpm e2e` reran the identical 1798/1798 crawl in 8.1m, re-confirming the already-filed finding that the nightly-only sample flag is wired nowhere and the per-commit leg already pays the full cost every tick. `content-fact-audit.mjs`, `article-internal-consistency-check.mjs`, `group-buy-article-staleness-check.mjs`, `stale-updated-at-check.mjs`, `truncation-call-site-check.mjs`, `heading-semantics-coverage-check.mjs`, and `itemlist-jsonld-parity-check.mjs` all ran `--write` clean or found only already-pending mismatches — one new `[seo]` row landed for the just-shipped RGB article's stale `updatedAt`, nothing else new. No new tuning proposal tonight; instead, fresh evidence was appended to two already-filed, still-unpromoted `pulse.mjs` undercount candidates (AUDIT pending: reports 3, real 165; held count: reports 1, real 2 — spec 12's fresh auto-promoted Held line reproduces the exact miss a prior candidate already diagnosed).

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-11-28 18:51:22 | *(last digest committed, `13499228`)* | baseline |
| 18:51 → 23:18 | *(no scheduled fire logged)* | **quiet** — ~4.5h gap, no error signal |
| 23:18 → 2026-11-29 00:01 | cloud `march` (scheduled) | **shipped** — chunk 14.3: readtime gate wired into `pnpm verify` (`d847d81a`), docs synced (`b68f316a`), closed (`4ed65462`), settled (`778d0c56`) — spec 14 complete |
| 00:01 → 05:26 | *(no scheduled fire logged)* | **quiet** — ~5.4h gap, no error signal |
| 05:26 → 05:30 | cloud `march` (scheduled) | **no-op** — clean, no commit, no error |
| 05:30 → 14:58 | *(no scheduled fire logged)* | **quiet** — ~9.5h gap, no error signal |
| 14:58 → 15:06 | cloud `march` (scheduled) | **shipped** — critique pass 25: 2 findings, 0 high, 1 medium, 1 low (`eccbaaf6`) |
| 15:06 → 22:05 | *(no scheduled fire logged)* | **quiet** — ~7h gap, no error signal |
| 22:05 → 22:39 | cloud `march` (scheduled) | **shipped** — content-gap row filed + dispatch opened `#1105` (`898ff985`, `a1d20136`), "RGB and backlighting: a buying guide" shipped (`5d677da4`), finding addressed closing `#1105` (`59870ed3`), manifests regenerated (`fef7dd42`) |
| 22:39 → 2026-11-30 03:55 | *(no scheduled fire logged)* | **quiet** — ~5.3h gap, no error signal |
| 03:55 → 04:46 | cloud `march` (scheduled) | **shipped** — depth promotion: candidate auto-promoted to spec 12, veto until 2026-12-01, issue `#1106` (`f51b824c`); data trend snapshot 2026-W49 (`b9231b40`) |
| 04:46 → 14:52 | *(no scheduled fire logged)* | **quiet** — ~10.1h gap, no error signal |
| 14:52 → 15:24 | cloud `march` (scheduled) | **shipped** — plan refill: issue-age row for `#1103` (`3bd31a08`); audit: stale `updatedAt` flagged for the new RGB article (`585854de`) |
| 15:24 → (now) | night (this tick) | in progress |

Since the last digest: **14 commits shipped** across 6 cloud `march` runs (5 shipped, 1 clean no-op, 0 failures, 0 reverts), 0 local owner commits, 1 new `plan/AUDIT.md` row (the stale-`updatedAt` row for tonight's new article), 0 new candidates filed (1 candidate auto-promoted to spec 12), 1 GitHub issue opened and closed by the loop (`#1105`), 1 GitHub issue opened and still open (`#1103`, informational self-report), 1 GitHub issue opened by the promotion mechanism and still open (`#1106`, veto window).

## Shipped

- `d847d81a` → `778d0c56` — spec 14, chunk 14.3: `readtime-attribute-coverage-check.mjs` wired into `pnpm verify`, verify-gate diagram synced, closed, settled. **Spec 14 is now fully closed — 0 chunks left.**
- `eccbaaf6` — critique pass 25 (reader sub-agent walk): 2 findings. `[MED]` home/news hero pinned by pure publish-date recency surfaced a deliberately self-aware "seven months late" catch-up piece as the lead story (`apps/web/src/app/page.tsx:41-46`'s `pickHero()` has no `featured` override). `[LOW]` two closed group-buy card SVGs ("GMK Just Beachy", "GMK CYL Orange Alert") render a shared maroon accent that contradicts their named colorway. The standing pass-23 `[MED]` recurring dot-artifact finding carries over unchanged (no new instances, no fix yet).
- `898ff985` → `fef7dd42` — content-gap row auto-filed, dispatch opened `#1105`, "RGB and backlighting: a buying guide" drafted and shipped, finding closed, manifests regenerated. Issue `#1105` closed same tick.
- `f51b824c` — depth promotion: "Catalog primary-source verification pass" (score 6.0, proposed 2026-08-23) auto-promoted from `plan/CANDIDATES.md` to spec 12, Held behind a 1-day veto window (`#1106`, until 2026-12-01). Not yet chunked.
- `b9231b40` — data: trend snapshot 2026-W49.
- `3bd31a08` — plan refill (issue-age generator): new `## Pending` row for `#1103`.
- `585854de` — audit: stale-`updatedAt` row filed for the just-shipped RGB article.
- Tonight's breadth pass: `pnpm verify` as 8 sequential foreground legs — typecheck, lint, `test:run` (1345 tests: 938 web + 167 content + 156 data + 46 seo + 32 ui + 6 e2e-unit), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (98 records), `build` (127 articles), `size` (6/6 under budget), `e2e` (1798/1798, 8.2m). `SMOKE_SAMPLE=full pnpm e2e` reran identically (1798/1798, 8.1m — re-confirms the filed SMOKE_SAMPLE-wiring-gap candidate). `content-fact-audit`, `article-internal-consistency-check`, `group-buy-article-staleness-check`, `stale-updated-at-check`, `truncation-call-site-check`, `heading-semantics-coverage-check`, `itemlist-jsonld-parity-check` all ran `--write`: one new row filed (stale `updatedAt`, RGB article), everything else already pending or clean. `pnpm deploy:check` confirmed `READY` at HEAD (`585854de`) before the pass began. 3 generated-manifest timestamp-only diffs from the `test:run`/`build` legs were discarded (not part of this notes-only commit).
- Appended fresh evidence to two already-filed `pulse.mjs` undercount candidates (not new filings): the AUDIT-pending undercount (now 165 real vs. 3 reported) and the held-line undercount (now 2 real vs. 1 reported — spec 12's fresh unbolded auto-promoted Held line reproduces it).

## Queues now

**plan:** 2 specs, 1 chunk left, **2 held** (`pulse.mjs` reports "1 held" — a known undercount, see `plan/CANDIDATES.md`). Spec 11 (cloud prompt dispatch-summary lane gap): chunk **11.1** Held — blocked on `#1092` (cloud's `ACTIONS_PAT` push rejected "without `workflows` permission"), since 2026-11-21, max_age 14d, expires 2026-12-05, still open. Spec 12 (Catalog primary-source verification pass): Held behind its 1-day auto-promotion veto window (`#1106`, until 2026-12-01), not yet chunked. **No pickable chunk exists right now** — both specs are Held.
**audit:** 165 total unresolved rows by hand count (`pulse.mjs` reports "3 pending" — the other known undercount, see `plan/CANDIDATES.md`) — 3 under `## Pending` (`[needs-user-call]` `#1068`, `[user-issue #1092]`, `[user-issue #1103]`) + 162 under `## Open findings`: 101 `[seo]` `[5.4]` (100 stale-`updatedAt` + 1 new tonight for the RGB article), 45 `[cross-links]` `[4.5]`, 8 `[content]` `[3.6]`, 1 `[a11y]` `[3.5]`, 1 `[newsletter]` `[4.0]`, 1 `[engineering]` `[3.6]`, 1 `[data]` `[2.4]`, 1 `[content]` `[2.4]`, 3 legacy `[seo]` (`[2.7]`/`[2.0]`/`[1.8]`).
**critique:** 15 pending, last pass 32h ago (pass 25, 2026-11-29T15:04:04Z at `778d0c56`, 2 findings). Top live item: the new `[MED]` hero-recency finding; the standing pass-23 `[MED]` dot-artifact finding is still unresolved on its third sighting.
**candidates:** 9 pending (1 `>21d`, oldest 72d — "`march.yml`'s crash-issue dedupe permanently disabled itself," filed digest pass, 2026-09-20) — down from 10 last digest (1 promoted to spec 12 this window, 0 new filed). Under `Promote: aged`: `node scripts/plan/promote.mjs sweep` → `auto-promoted none, 1 awaiting` (spec 12 was promoted earlier today by a `march` tick, not by this sweep; its 1-day veto window is still open until 2026-12-01). `node scripts/plan/promote.mjs cuts --since 2026-11-28` → none.
**Improve:** `bold` · overrides: Research 3d.
**Support (fix-all):** 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
**Quota:** no cached `seven_day` reading in this checkout — same standing gap noted every prior digest.
**data/BACKLOG.md:** 0 pending (4 rows on file, all `[x]` done).

## Needs you

- No `escalate #N` lines — `support.mjs digest` reports 0 open user issues, so nothing crosses `escalate_days` by that definition.
- **`[needs-user-call]` `#1068`** (GH_TOKEN/GITHUB_TOKEN credential strategy for `march.yml`): opened 2026-11-07, now **23 days old**, still open, still `triage:needs-user`, 2 comments, no owner resolution. The loop's own escalation issue (`#1100`, opened 2026-11-27, "Lock past max_age") is itself now 3 days old with 0 comments. Seventh digest carrying this question.
- **`user-issue #1092`** (cloud `march` failed 2026-11-20 — `ACTIONS_PAT` push rejected "without `workflows` permission"): opened 2026-11-21, now **9 days old**, past the 24h SLA, still open, still `triage:needs-user`. Blocks chunk `11.1` via its Held line (max_age 14d, expires 2026-12-05).
- **`user-issue #1103`** (self-reported: four 2026-11-28 commits shipped clean but missing the mandated `Cloud-Run:` trailer): opened 2026-11-29, now **1 day old**, already triaged `needs-user` — informational only, no code/content fix needed, flagged so a human is aware the cloud-commit ceiling undercounted that window by 4. No commit since has repeated the miss (all 10 commits this window carry the trailer correctly).
- **oversight needed: candidate queue silting (1 pending >21d, oldest 72d)** — standing condition; the mechanism itself (no cluster-drain path for old research-sourced candidates) hasn't changed.
- No motion-stalled alert — `pulse.mjs --motion` reports `shipped 16 / baseline 17.5 · 2026-W48 against 2026-W44..2026-W47 (0 so far in 2026-W49)`, `floor 8.75 · ok (50% of the baseline)`.
- No secrets-rotation note — `scripts/secrets.mjs audit` reports 0 events.
- **Standing item, unchanged:** the AUDIT queue's `[seo] [5.4]` stale-`updatedAt` cluster grew to 101 rows tonight (1 new, 0 drained) — the batching-gap candidate that would let `/iterate` drain them in one commit (score 5.6, filed 2026-11-21, now 9 days old) is still unpromoted.

## Today's intent

**No plan chunk is pickable right now** — both live specs are Held (11.1 on `#1092`, spec 12 on its own 1-day veto window until 2026-12-01). Absent plan work, `/march`'s other lanes carry the queue: the AUDIT queue's top mechanical picks are the 101 `[seo] [5.4]` stale-`updatedAt` rows (still unbatched), then the 45 `[cross-links] [4.5]` rows, then the 8 `[content] [3.6]` rows, then the smaller singletons (`[a11y] [3.5]` focus-ring sweep, `[newsletter] [4.0]`, `[engineering] [3.6]`, `[data] [2.4]`, `[content] [2.4]`, the 3 legacy `[seo]` hero-art/favicon rows). Critique's queue (15 pending) leads with tonight's fresh `[MED]` hero-recency finding (`pickHero()` has no `featured` override) alongside the still-unresolved pass-23 `[MED]` dot-artifact finding. Once the 2026-12-01 veto clears, spec 12 (Catalog primary-source verification pass) becomes chunkable.

## Tuning proposals

None new tonight. Both live mechanical-gap candidates already on file (SMOKE_SAMPLE wiring gap, scored 2026-11-23; stale-`updatedAt` batching-drain gap, scored 2026-11-21) still describe tonight's breadth pass accurately — `SMOKE_SAMPLE=full pnpm e2e` again ran the identical 1798-URL crawl the per-commit gate already runs every tick, and the stale-`updatedAt` cluster grew rather than drained. Instead, this pass appended fresh evidence to two already-filed, still-unpromoted `pulse.mjs` undercount candidates rather than filing anew: AUDIT-pending undercount (reports 3, real 165, filed 2026-11-09) and held-line undercount (reports 1, real 2, filed 2026-11-16) — spec 12's fresh unbolded auto-promoted Held line is the fourth live instance of the latter.
