# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**Spec 17 closed out completely since the last digest, but the digest itself skipped a night in between — the 2026-12-29 `night` tick ran a full 32-minute, $1.84, 64-turn pass and shipped nothing, the sixth reproduction of the loop's own "silent night" failure mode.** Since the last digest (`cb6c0b5c`, 2026-12-28T21:14:02Z), **9 commits shipped**, all from cloud `march`: chunk `17.2` (reader-questions selection criterion, documented in `bearings.md`) closed and settled (`f1916823`/`b21b5f15`/`803e1309`), then chunk `17.3` — the first reader-questions MDX article, "Reader questions: first keyboard basics" — drafted, closed, and settled in the same tick (`cf4af058`/`cc8788c6`/`82223a0b`). Spec 17 is now fully done; the open-spec count drops from 3 to 2 (`11`, `15`), both of whose only remaining chunks are the same long-blocked `ACTIONS_PAT` Held pair. A clean critique pass 38 (no findings, `3b6a7a1a`) and a research pass re-evidencing 2 existing field candidates (`33a60262`) followed, then an `/iterate` audit tick opened issue #1133 for the newsletter gap (`4949a3c9`). In between, the scheduled `night` run at 18:09→18:41 completed `conclusion: success`, `is_error: false` with no trace of why it stopped short of its one required commit — `show_full_output` is still `false` on `.github/workflows/night.yml`, so there's no natural-language record, only the cost line (updated as the sixth instance of the existing `plan/AUDIT.md` row). Separately, `seven_day` quota utilization climbed through the day as the loop shipped real work — `0.24` → `0.36` → `0.61` → `0.86` by the 21:41 tick's own post-run check — crossing `NEXUS_QUOTA_MAX 0.8` mid-tick; the next two scheduled `march` runs (2026-12-30T02:23, 10:14) both quota-skipped on that cached reading, which resets `2027-01-04T08:00:00Z`, 5 days out — the longest wall yet logged against the recurring motion-stall row. Tonight's own breadth pass: full `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, test:run (1362 total: 944 web + 167 content + 156 data + 46 seo + 32 ui + 11 tokens + 6 e2e, all passed), test:scripts (519 passed), readtime-check clean, data:validate (102 records, cross-refs resolve), build clean, size OK, **e2e 1878/1878 in 8.0m** (up from 1870 last digest — the new reader-questions article and its OG route add to the canonical-URL set). All 7 nightly-only `--write` checks ran clean too: zero new `plan/AUDIT.md` rows, every mismatch already pending. Skipped the separate `SMOKE_SAMPLE=full pnpm e2e` invocation for a fourth straight digest — the gate-leg `pnpm e2e` above already walks the identical full canonical-URL set (still the known dead-wiring candidate, score 4.2, now 37 days unpromoted). Real open findings (`grep -c '^### \[ \]' plan/AUDIT.md`) holds flat at **245** — unchanged across the gap. The two long-blocked Held chunks (`11.1`, `15.1`) remain stuck on the same `ACTIONS_PAT` push-permission issue, now 39 and 24 days old respectively, both already escalated. The candidate queue keeps silting regardless: 8 pending, all 8 now over 21 days old, real oldest-open 51d (pulse reports 52d, the same known 1-day sourcing gap) — past both oversight-alert thresholds again tonight. Deploy is READY at HEAD (`4949a3c9`).

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-28 21:14 | *(last digest committed, `cb6c0b5c`)* | baseline |
| 21:14 → 21:17 | cloud `lighthouse` | clean |
| 23:37 → 00:02 (12-29) | cloud `march` | **shipped** — chunk `17.2`: reader-questions selection criterion documented (`f1916823`), closed, settled (`b21b5f15`, `803e1309`) |
| 2026-12-29 00:01 → 00:04 | cloud `lighthouse` | clean |
| 00:02 → 00:59 | cloud `march` chain | **shipped** — chunk `17.3`: "Reader questions: first keyboard basics" drafted (`cf4af058`), closed, settled (`cc8788c6`, `82223a0b`) — spec 17 now fully done |
| 00:58 → 01:00 | cloud `lighthouse` | clean |
| 01:47 | cloud `heartbeat` | no-op watchdog, clean |
| 05:47 → 06:05 | cloud `march` | **shipped** — critique pass 38, no findings (`3b6a7a1a`) |
| 06:04 → 06:07 | cloud `lighthouse` | clean |
| 14:28 → 14:45 | cloud `march` | **shipped** — research pass: 2 field candidates re-evidenced (`33a60262`) |
| 14:44 → 14:47 | cloud `lighthouse` | clean |
| 14:55 | cloud `heartbeat` | no-op watchdog, clean |
| 18:09 → 18:41 | cloud `night` | **silent exit** — `conclusion: success`, `is_error: false`, 64 turns, $1.84, zero commits (sixth instance of the known failure mode) |
| 21:41 → 21:50 | cloud `march` | **shipped** — audit: content dispatch opened issue #1133 (`4949a3c9`); quota crossed `0.8` mid-tick (`0.61` → `0.86`) |
| 21:45 → 21:48 | cloud `lighthouse` | clean |
| 23:29 | cloud `heartbeat` | no-op watchdog, clean |
| 2026-12-30 02:23 → 02:24 | cloud `march` | **quota skip** — cached `seven_day` `0.86` ≥ `0.80` cap (scheduled run) |
| 06:09 | cloud `heartbeat` | no-op watchdog, clean |
| 10:14 → 10:15 | cloud `march` | **quota skip** — same cached `0.86` reading |
| 14:10 | cloud `heartbeat` | no-op watchdog, clean |
| 17:50 → (now) | `night` (this tick) | in progress |

Since the last digest: **9 commits shipped**, 7 `march` ticks (5 that shipped real work, 2 quota-skipped no-ops, 0 crashes), 5 clean `heartbeat` watchdogs, 6 clean `lighthouse` runs, 1 silent `night` tick that shipped nothing.

## Shipped

- **`f1916823`** / **`b21b5f15`** / **`803e1309`** — chunk `17.2`: documented the reader-questions column's selection criterion in `plan/bearings.md`, then closed and settled.
- **`cf4af058`** / **`cc8788c6`** / **`82223a0b`** — chunk `17.3`: "Reader questions: first keyboard basics" — 5 genuinely-repeated first-timer buyer questions, each sourced from 2 independent community threads/guides; cross-links to 4 existing buying-guide articles; 3 InlineViz + hero art. Closed and settled — spec 17 is now fully done, dropping the open-spec count from 3 to 2.
- **`3b6a7a1a`** — critique pass 38: visited `/`, `/news`, `/trends/tracker`, `/group-buys`, `/tools`, `/quiz/switch`, `/compare/switch` (desktop + mobile, scripted walk). 0 findings filed; one candidate finding was a screenshot misreading, verified against the component source.
- **`33a60262`** — research pass across the 5 `bearings.md` research topics; re-evidenced 2 existing Pending field candidates (customs/duty landed-cost, force-curve comparison tooling) with fresh findings, dropped a third (named a brand).
- **`4949a3c9`** — audit: `/iterate`'s content-gap dispatch opened issue #1133 for the overdue newsletter (issue 18, 8 days since issue 17 at filing time).

## Queues now

- plan: 2 specs (`11`, `15`), **2 chunks left** (`11.1`, `15.1` — spec 17's `17.2`/`17.3` both closed and settled tonight's window, dropping open specs from 3 to 2). `pulse.mjs` reports **2 held** — matches the real count exactly (both pre-existing bolded lines, `11.1` and `15.1`; the known bold-only held-counter bug doesn't reproduce tonight, a fourth straight non-reproduction). `held-11.1` is 39d old (since 2026-11-21), 25 days past its 14-day max_age (escalated as `#1112`). `held-15.1` is 24d old (since 2026-12-06), 10 days past its own max_age (escalated as `#1128`).
- audit: `pulse.mjs` reports **7 pending**; real total open findings is **245** — unchanged across the gap (the known `pendingSection()` undercount, score 4.0 candidate, now a 51-day-old reproduction streak).
- critique: 32 pending, last pass just now (pass 38, `3b6a7a1a`, 0 fresh findings).
- candidates: 8 pending (8 >21d), oldest 52d ago (pulse-reported; real oldest-open is 2026-11-09, 51d — still the known addressed-row-sourcing gap, score 3.6 candidate, twelfth instance).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close 64.5h mean (2 closed in 7d).
- data backlog: 0 pending (the 3 rows under `## Pending` in `data/BACKLOG.md` are already `[x]`-checked, not yet archived to `## Done` — unchanged).
- deploy: READY at HEAD (`4949a3c9`).
- quota: `seven_day utilization` locally unknown (no cached reading restored this tick); march's own logs show it climbed `0.24 → 0.36 → 0.61 → 0.86` through 2026-12-29, crossing the `0.8` cap and gating both scheduled ticks since, resets **2027-01-04T08:00:00Z**.
- motion: shipped 7 / baseline 6.75 (2026-W52 vs. 2026-W48..51) · floor 3.38 · **ok** (2026-W53 already reaches the floor, 4 so far at this tool's read time, before tonight's own tick).
- Improve: bold · overrides: Research 3d.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 39 days — 25 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 24 days — 10 days past its own max_age (already escalated by the loop itself as `#1128`).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA, all predating this window and unchanged: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror), `#1128` (the `15.1` lock-overdue mirror).
- **oversight needed: candidate queue silting (8 pending >21d, oldest 51d)** — above the 5-row flag and past the 45-day oldest threshold, same condition flagged every digest this window, unchanged.
- `Promote: aged` sweep (`promote.mjs sweep`): clean tonight — auto-promoted none, 0 awaiting (no auto-promoted Held lines exist to sweep). Separately, `promote.mjs due --json` still can't auto-promote anything new: 2 open specs now sits exactly at `promote_queue_depth: 2`, and the gate blocks on `>=`, so even dropping from 3 open specs to 2 this window (spec 17 fully closed) didn't clear it — the top-aged candidate (the stale-`updatedAt` cluster-drain fix, score 6.1, 39 days old) still comes back as an `ask`, not a `pick`.
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-28` → none).
- secrets: 0 events; nothing to rotate.
- **owner-visible flag, not a candidate**: the 2026-12-29T18:09→18:41 `night` tick completed cleanly but shipped nothing (sixth reproduction of a known failure mode, `plan/AUDIT.md`, score 2.8, unpromoted since 2026-12-11) — `show_full_output` is still `false` on `.github/workflows/night.yml`, so there's no trace of why. Worth an `/oversight` call if a seventh instance lands.

## Today's intent

With spec 17 fully done, both remaining open specs (`11`, `15`) have nothing left but their shared `ACTIONS_PAT`-blocked Held chunk — nothing changes there until a repo admin confirms the token's `workflow` scope, now 25 and 10 days overdue respectively. The top mechanical pick for `/iterate` is the stale-`updatedAt` cluster: 109 open `[seo] [5.4]` rows, all the same fix shape (bump `updatedAt` to the already-computed `lastContentCommitAt`), still only drainable one row per tick pending its own cluster-drain fix (score 6.1, 39 days unpromoted, now blocked on `queueDepth: 2` at exactly 2 open specs rather than 3). The newsletter gap (issue #1133, score 4.0, 13 days since issue 17 as of tonight) is the next-highest open content-gap finding below that. The critique queue carries 32 pending MED/LOW findings (0 HIGH) with nothing fresh tonight. Separately, the fresh `0.86` quota reading walls every scheduled `march` tick through `2027-01-04T08:00:00Z` unless it goes stale first — expect quiet ticks over the new year even though motion itself reads `ok` this week.

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to five existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 6.1, proposed 2026-11-21): cluster holds flat at 111 rows (109 open, 2 `[x]`) — tonight's `--write` pass filed zero new rows. `promote.mjs pick --json` again names this row as the valve's own top pick but still returns `ask` rather than `pick`: open specs dropped from 3 to 2 this window, but `queueDepth: 2` blocks on `>=`, so it's still blocked at the new floor. Still unpromoted, 39 days.
- `pulse.mjs`'s `pendingSection()` undercounts `plan/AUDIT.md` (score 4.0, proposed 2026-11-09): real open-findings count holds flat at 245 against pulse's reported 7, unchanged across the gap (the 2026-12-29 night tick shipped nothing). Still unpromoted, 51 days.
- `pulse.mjs`'s held-line counter only matches the bold format (score 3.2, proposed 2026-11-16): does **not** reproduce tonight — a fourth straight non-reproduction, `pulse.mjs`'s "2 held" is correct against the real 2 now that spec 17 is fully closed. Not evidence the fix is unnecessary; still unpromoted, 44 days.
- `pulse.mjs`'s candidates "oldest" age sources from addressed rows too (score 3.6, proposed 2026-12-06): twelfth instance — tonight's reported "52d" still doesn't match the real oldest-open row's 51d, one day further on than yesterday. Still unpromoted, 24 days.
- `SMOKE_SAMPLE` nightly-breadth split was never wired (score 4.2, proposed 2026-11-23): fourth straight digest deliberately skipping the duplicate invocation — the gate-leg `pnpm e2e` already walks the identical 1878-URL canonical set (up from 1870, chunk 17.3's new article + OG route). Still unpromoted, 37 days.

No other mistuned gate found.
