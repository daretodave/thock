# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**The quota wall came down at its 08:00 reset and the loop ran a full chain the moment it did — spec 17 released, a backfilled trend snapshot, a clean critique pass, and spec 17 chunked, built, closed, and settled, all in one ~95-minute window.** Since the last digest (`6217bcf6`, 2026-12-27T17:18:35Z), **7 commits shipped**, all from cloud `march`: `49eec4e6` (veto sweep — released spec 17, its auto-promoted Held line having sat past its veto window since 2026-12-26), `f8e96957` (backfilled the missing `2026-W52` Monday trend snapshot plus wrote `2026-W53`, tracing to the 2026-12-21–23 model-API-403 crash window), `6f807a82` (critique pass 37 — 1 low finding, 0 high/medium), `75a1b359` (chunked spec 17 into 3 chunks — S/S/M, covering A1-A4), `c60e8fe3` (added the `reader-questions` tag to the registry, chunk 17.1), and `2183526c`/`3f130557` (closed and settled 17.1). Three scheduled `march` ticks before the reset (19:23, 23:27, 04:36) still quota-skipped on the stale cached `0.92` reading; the 13:52 tick found that cache's window already expired (reset was `2026-12-28T08:00:00Z`) and the gate fails open on a stale reading for a scheduled run, read a fresh `0.01` (`allowed`, resets `2027-01-04T08:00:00Z`), and chained three more times before hitting `NEXUS_CHAIN_MAX: 3` (depth 3+1) — a normal ceiling stop, not an error. 3 `heartbeat` watchdogs and 5 `lighthouse` runs (one per push) all stayed clean. Tonight's own breadth pass: full `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, test:run (1362 total: 944 web + 167 content + 156 data + 46 seo + 32 ui + 11 tokens + 6 e2e, all passed), test:scripts (519 passed), readtime-check clean, data:validate (102 records, cross-refs resolve), build clean, size OK, **e2e 1870/1870 in 7.6m** (up from 1862 last night — the new `reader-questions` tag page and its OG route add to the canonical-URL set). All 7 nightly-only `--write` checks ran clean too: zero new `plan/AUDIT.md` rows, every mismatch already pending. Per the last two nights' call, skipped the separate `SMOKE_SAMPLE=full pnpm e2e` invocation — the gate-leg `pnpm e2e` above already walks the identical full canonical-URL set (still the known dead-wiring candidate, score 4.2, now 35 days unpromoted). Real open findings (`grep -c '^### \[ \]' plan/AUDIT.md`) holds flat at **245** — unchanged from the last two nights. The two long-blocked Held chunks (`11.1`, `15.1`) remain stuck on the same `ACTIONS_PAT` push-permission issue, now 37 and 22 days old respectively, both already escalated. Spec 17's Held line, by contrast, is actually gone tonight — released, chunked, and its first chunk shipped, all in the same window; `pulse.mjs`'s "2 held" now correctly matches the real count (the known bold-only held-counter bug doesn't reproduce tonight, same non-reproduction shape as 2026-11-20/2026-12-24). The candidate queue keeps silting regardless: 8 pending, all 8 now over 21 days old, real oldest-open 49d (pulse reports 50d, the same known 1-day sourcing gap) — past both oversight-alert thresholds again tonight. Deploy is READY at HEAD (`3f130557`).

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-27 17:18 | *(last digest committed, `6217bcf6`)* | baseline |
| 19:23 → 19:24 | cloud `march` | **quota skip** — cached `seven_day` 0.92 ≥ 0.80 cap (scheduled run) |
| 22:09 | cloud `heartbeat` | no-op watchdog, clean |
| 23:27 → 23:27 | cloud `march` | **quota skip** — same cached 0.92 reading |
| 2026-12-28 04:36 → 04:37 | cloud `march` | **quota skip** — same cached 0.92 reading |
| 06:12 | cloud `heartbeat` | no-op watchdog, clean |
| 13:52 → 14:40 | cloud `march` | **shipped** — quota gate fails open on the now-stale cached reading (reset passed at 08:00), fresh read 0.01 allowed; released spec 17 (`49eec4e6`), backfilled trend snapshot `2026-W52` + wrote `2026-W53` (`f8e96957`) |
| 14:07 | cloud `lighthouse` | clean |
| 14:40 → 14:58 | cloud `march` chain (depth 2) | **shipped** — critique pass 37, 1 low finding (`6f807a82`) |
| 14:39 | cloud `lighthouse` | clean |
| 14:58 → 15:03 | cloud `march` chain (depth 3) | **shipped** — chunked spec 17, 3 chunks (`75a1b359`) |
| 14:57 | cloud `lighthouse` | clean |
| 15:02 | cloud `lighthouse` | clean |
| 15:03 → 15:29 | cloud `march` chain (depth 4, final) | **shipped** — added `reader-questions` tag (`c60e8fe3`), closed + settled 17.1 (`2183526c`, `3f130557`); chain stopped at `NEXUS_CHAIN_MAX: 3` |
| 15:29 | cloud `lighthouse` | clean |
| 16:35 | cloud `heartbeat` | no-op watchdog, clean |
| 17:xx → (now) | `night` (this tick) | in progress |

Since the last digest: **7 commits shipped**, 7 `march` ticks (3 quota-skipped no-ops, 4 that shipped real work, 0 crashes), 3 clean `heartbeat` watchdogs, 5 clean `lighthouse` runs. No new tracking issues, no new Held-lock issues.

## Shipped

- **`49eec4e6`** — veto sweep released spec 17: its auto-promoted Held line (`#1132`) had sat past its 2026-12-26 veto window since the prior digest; the first tick past the quota gate swept it clean.
- **`f8e96957`** — backfilled the missing `2026-W52` Monday trend snapshot (no cloud tick landed one on 2026-12-21, per the earlier model-API-403 crash window) as a shift-and-append continuation of `2026-W51`, then wrote `2026-W53` fresh — both scout-researched, both pass `trend-snapshot-quality-check.mjs`, every category section ≥3 rows. Dropped Durock T1 (flat, no dated news); added Hybrid Mechanical/Magnetic given Keychron's V6 Ultra Hybrid 8K launch.
- **`6f807a82`** — critique pass 37: visited `/`, `/news`, `/trends/tracker`, `/group-buys`, `/tools`, `/quiz/switch`, `/compare/switch` (desktop + mobile, scripted walk). 1 low finding filed to `plan/CRITIQUE.md` Pending.
- **`75a1b359`** — chunked spec 17 (Recurring reader-questions column) into 3 chunks (S, S, M) covering acceptance A1-A4; no new decisions needed, Design section already resolved them upfront.
- **`c60e8fe3`** / **`2183526c`** / **`3f130557`** — chunk 17.1: added the `reader-questions` tag to `apps/web/src/content/tags.json`'s registry (closes A2), then closed and settled.

## Queues now

- plan: 3 specs (`11`, `15`, `17`), **4 chunks left** (`11.1`, `15.1`, `17.2`, `17.3`; spec 17's 17.1 closed and settled tonight's window). `pulse.mjs` reports **2 held** — matches the real count exactly tonight (spec 17's unbolded auto-promoted Held line is gone, released this window; only the two pre-existing bolded lines remain). `held-11.1` is 37d old (since 2026-11-21), 23 days past its 14-day max_age (escalated as `#1112`). `held-15.1` is 22d old (since 2026-12-06), 8 days past its own max_age (escalated as `#1128`).
- audit: `pulse.mjs` reports **7 pending**; real total open findings is **245** — unchanged from the last two digests (the known `pendingSection()` undercount, score 4.0 candidate, 12th instance, zero net growth since tonight's breadth pass filed nothing new).
- critique: 32 pending (31 carried + tonight's fresh low finding), last pass just now (pass 37, `6f807a82`).
- candidates: 8 pending (**8 >21d**), oldest 50d ago (pulse-reported; real oldest-open is 2026-11-09, 49d — still the known addressed-row-sourcing gap, score 3.6 candidate, 11th instance).
- data backlog: 0 pending (the 3 rows under `## Pending` in `data/BACKLOG.md` are already `[x]`-checked, not yet archived to `## Done` — unchanged).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close 64.5h mean (2 closed in 7d).
- deploy: READY at HEAD (`3f130557`).
- quota: `seven_day utilization 0.01` (`allowed`, resets **2027-01-04T08:00:00Z**) — the 0.92 reading that gated both prior nights has fully cleared; the loop is unblocked through the new year.
- motion: shipped 7 / baseline 6.75 (2026-W52 vs. 2026-W48..51) · floor 3.38 · **ok** (50% of baseline) — 1 commit counted so far in 2026-W53 at this tool's read time, before tonight's own burst landed.
- Improve: bold · overrides: Research 3d.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 37 days — 23 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 22 days — 8 days past its own max_age (already escalated by the loop itself as `#1128`).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA, all predating this window and unchanged: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror), `#1128` (the `15.1` lock-overdue mirror).
- **oversight needed: candidate queue silting (8 pending >21d, oldest 49d)** — above the 5-row flag and past the 45-day oldest threshold, same condition flagged every digest this window, unchanged.
- `Promote: aged` sweep (`promote.mjs sweep`): clean tonight — auto-promoted none, 0 awaiting. Spec 17's overdue Held line, flagged by the last two digests, was actually released this window (`49eec4e6`), so there's nothing left in the sweep to report. Separately, `promote.mjs pick --json` still can't auto-promote anything new: 3 open specs still exceeds `promote_queue_depth: 2`, so its own top-aged candidate (the stale-`updatedAt` cluster-drain fix, score 6.1, 37 days old) comes back as an `ask`, not a `pick` — releasing 17 didn't shrink the open-spec count either, since release un-holds rather than closes, and tonight's own chunking/shipping of 17.1 keeps spec 17 open.
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-27` → none).
- secrets: 0 events; nothing to rotate.

## Today's intent

Spec 17's next ready chunk is `17.2` — document the reader-questions column's selection criterion (accumulated qualifying-question threshold, where the running list of qualifying questions lives) in `plan/bearings.md`'s "Content velocity & editorial cadence" section; small, no new decisions expected. `17.3` (source 4+ reader questions and ship the first reader-questions MDX article) needs both `17.1` (done) and `17.2` first. The two Held chunks (`11.1`, `15.1`) stay blocked on the same `ACTIONS_PAT` scope issue, now 23 and 8 days past their own max_age respectively — nothing changes there until a repo admin confirms the token's `workflow` scope. The critique queue picked up 1 fresh low finding tonight (pass 37) on top of 31 carried MED/LOW findings (none HIGH); the top mechanical pick for `/iterate` otherwise stays the stale-`updatedAt` backlog, still stuck behind the promotion queue-depth cap rather than actually promoted.

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to four existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 6.1, proposed 2026-11-21): cluster holds flat at 111 rows (109 open, 2 `[x]`) — tonight's `--write` pass filed zero new rows. `promote.mjs pick --json` again names this row as the valve's own top pick but returns `ask` rather than `pick`: 3 open specs still exceeds queue depth 2. Still unpromoted, 37 days.
- `pulse.mjs`'s `pendingSection()` undercounts `plan/AUDIT.md` (score 4.0, proposed 2026-11-09): 12th instance — real open-findings count holds flat at 245 against pulse's reported 7, unchanged since the last two digests. Still unpromoted, 49 days.
- `pulse.mjs`'s held-line counter only matches the bold format (score 3.2, proposed 2026-11-16): does **not** reproduce tonight — spec 17's unbolded auto-promoted line was released this window (`49eec4e6`), so `plan/README.md`'s Held lane now carries only the two bolded lines (`11.1`, `15.1`); `pulse.mjs`'s "2 held" is correct against the real 2. Same non-reproduction shape as 2026-11-20/2026-12-24 — not evidence the fix is unnecessary, the next auto-promotion will hit the same unbolded-format miss. Not re-scoring; still unpromoted 42 days after filing.
- `pulse.mjs`'s candidates "oldest" age sources from addressed rows too (score 3.6, proposed 2026-12-06): 11th instance — tonight's reported "50d" still doesn't match the real oldest-open row's 49d, one day further on than yesterday. Still unpromoted, 22 days.

No other mistuned gate found. `SMOKE_SAMPLE` nightly-breadth split (score 4.2, proposed 2026-11-23) wasn't re-reproduced tonight either — the duplicate run was again deliberately skipped, the third straight digest to do so, rather than re-run to confirm the same 1870 count a second way; still unpromoted, 35 days.
