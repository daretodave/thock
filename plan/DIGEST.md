# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A second consecutive fully quiet window — the same quota exhaustion, not a new stall.** Since the last digest (`938c9ae0`, 2026-12-26T17:01:04Z), **0 commits shipped** anywhere. 4 scheduled `march` ticks ran (20:00, 2026-12-27 00:18, 06:48, 14:10) and all 4 quota-skipped before picking anything, every one logging the identical cached `seven_day` reading: **0.92** (`allowed_warning`, resets **2026-12-28T08:00:00Z**), at or above `NEXUS_QUOTA_MAX` 0.80 for scheduled runs. That makes 8 consecutive quota skips across this window and last night's, roughly 43 hours of scheduled idle time, the reading frozen at exactly 0.92 the entire stretch (expected: nothing has run to move usage, and the cache is keyed to the run that first computed it). 3 `heartbeat` watchdogs stayed clean; a `lighthouse` run also completed clean. Zero crashes, zero new issues opened. `pulse.mjs --motion` still reads `shipped 4 / baseline 9 · floor 4.5 · ok` — unchanged, since this week already cleared its floor before the quota gate started biting. Tonight's own breadth pass: full `pnpm verify` run as 9 sequential foreground legs (typecheck, lint, test:run 1362 total — 944 web + 167 content + 156 data + 46 seo + 32 ui + 11 tokens + 6 e2e — all passed, test:scripts 519 passed, readtime-check clean, data:validate 100 records clean, build clean, size OK, **e2e 1862/1862 in 7.2m**) — all green, no regressions, and the e2e count is identical to last night's 1862, independent confirmation that nothing shipped in the gap. All 7 nightly-only `--write` checks ran clean too: zero new `plan/AUDIT.md` rows, every mismatch already pending. Per the cloud run notes and the same call made last night, skipped the separate `SMOKE_SAMPLE=full pnpm e2e` invocation — it's the known dead-wiring candidate (score 4.2, still unpromoted, now 34 days) and would just reproduce the same 1862 a second time. Real open findings (`grep -c '^### \[ \]' plan/AUDIT.md`) holds flat at **245** — unchanged from last night, the 111-row stale-`updatedAt` cluster inside it also flat (109 open / 2 `[x]`). The two long-blocked Held chunks (`11.1`, `15.1`) remain stuck on the same `ACTIONS_PAT` push-permission issue, now 36 and 21 days old respectively, both already escalated. The real news tonight: spec 17's auto-promoted Held line has run out its veto window (`#1132`, was until 2026-12-26) with the issue still open — `promote.mjs sweep` reports `release 17 #1132`, due to release at the next dispatcher tick that actually clears the quota gate (the sweep itself lives inside `/march`'s own Step 0, downstream of the quota gate that's been skipping every tick). Separately, `promote.mjs pick --json` confirms the aged-promotion valve can't pick anything new regardless of quota right now: 3 open specs already exceeds `promote_queue_depth: 2`, so even its own top-aged candidate (the stale-`updatedAt` cluster-drain fix, score 6.1, 36 days old) comes back as `ask`, not `pick` — releasing 17 won't change that, since release un-holds it rather than closing it. The candidate queue keeps silting: 8 pending, 6 of them over 21 days old, real oldest-open 48d (pulse reports 49d, the same known 1-day sourcing gap) — past both oversight-alert thresholds again tonight. Deploy is READY at HEAD; will reconfirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-26 17:01 | *(last digest committed, `938c9ae0`)* | baseline |
| 17:01 | cloud `lighthouse` | clean run (unrelated periodic check) |
| 20:00 → 20:01 | cloud `march` | **quota skip** — `seven_day` 0.92 ≥ 0.80 cap (scheduled run); no-op, nothing picked |
| 21:43 | cloud `heartbeat` | no-op watchdog, clean |
| 2026-12-27 00:18 → 00:19 | cloud `march` | **quota skip** — same cached 0.92 reading |
| 05:35 | cloud `heartbeat` | no-op watchdog, clean |
| 06:48 → 06:49 | cloud `march` | **quota skip** — same cached 0.92 reading |
| 13:03 | cloud `heartbeat` | no-op watchdog, clean |
| 14:10 → 14:11 | cloud `march` | **quota skip** — same cached 0.92 reading |
| 17:00 → (now) | `night` (this tick) | in progress |

Since the last digest: **0 commits shipped**, 4 quota-skipped `march` ticks (0 crashes, 0 picks), 3 clean `heartbeat` watchdogs, 1 clean `lighthouse` run, 0 prior `night` ticks. No new tracking issues, no new Held-lock issues — the loop simply hasn't reached the model on any scheduled tick since 2026-12-25T22:26.

## Shipped

Nothing — a second straight fully quota-gated window. See Headline for why.

## Queues now

- plan: 3 specs (`11`, `15`, `17`), 2 chunks left (`11.1`, `15.1`). `pulse.mjs` reports **2 held**; real held is **3** (the known held-counter bold-only miss, score 3.2 candidate, 9th instance tonight) — spec 17's unbolded auto-promoted line is still physically present in `plan/README.md` even though its veto window lapsed yesterday. `held-11.1` is 36d old (since 2026-11-21), 22 days past its 14-day max_age (escalated as `#1112`). `held-15.1` is 21d old (since 2026-12-06), 7 days past its own max_age (escalated as `#1128`).
- audit: `pulse.mjs` reports **7 pending** (matches the `## Pending` section's own count exactly); real total open findings is **245** — unchanged from the last digest (the known `pendingSection()` undercount, score 4.0 candidate, 11th instance, zero net growth since nothing shipped in the gap).
- critique: 31 pending, last pass ~3d ago (pass 36, `f83ae31f`, 2026-12-24; no further passes landed — every scheduled tick since quota-skipped before reaching `pick`).
- candidates: 8 pending (**6 >21d**), oldest 49d ago (pulse-reported; real oldest-open is 2026-11-09, 48d — still the known addressed-row-sourcing gap, score 3.6 candidate, 10th instance).
- data backlog: 0 pending (the 3 rows under `## Pending` in `data/BACKLOG.md` are already `[x]`-checked, not yet archived to `## Done` — unchanged).
- Support (fix-all): 0 open user issues · first response 52.1h mean (1 of 1 opened in 7d) · close 64.5h mean (2 closed in 7d).
- deploy: READY at HEAD (`938c9ae0`) before tonight's commit; will reconfirm after.
- quota: `seven_day utilization 0.92` (`allowed_warning`, cached by the most recent `march` tick's restored cache; resets **2026-12-28T08:00:00Z**, ~15h from this tick) — at or above the 0.80 scheduled-run cap, the direct cause of both this window's and last night's quiet stretch. Locally/in `night`'s own gate, `quota.mjs show` reads "unknown" (the cache is restored only by `march.yml`'s `actions/cache` step, never by `night.yml`) — the 0.92 figure above comes from reading the `march` run logs directly, not from a local cache hit.
- motion: shipped 4 / baseline 9 (2026-W51 vs. 2026-W47..50) · floor 4.5 · **ok** — 7 so far in 2026-W52, already past this week's floor from activity earlier in the window, before the quota gate started biting; doesn't yet reflect the now ~43-hour quota-driven idle stretch.

## Needs you

- **quota exhausted: `seven_day` utilization 0.92 ≥ 0.80 cap, blocking every scheduled `march` run since 2026-12-25T22:26 — 8 consecutive skips now, spanning both this digest's window and last night's (~43 hours idle on schedule).** Resets 2026-12-28T08:00:00Z, roughly 15 hours from this tick, unless a local/manual `/march` tick runs sooner. Status is `allowed_warning`, not `rejected` (no `loop:paused-quota` issue opened, none open now) — the soft cap biting, not the hard ceiling.
- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 36 days — 22 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 21 days — 7 days past its own 14-day max_age (already escalated by the loop itself as `#1128`).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA, all predating this window and unchanged: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror), `#1128` (the `15.1` lock-overdue mirror).
- **oversight needed: candidate queue silting (6 pending >21d, oldest 48d)** — above the 5-row flag and past the 45-day oldest threshold, same condition flagged every digest this window, unchanged.
- `Promote: aged` sweep (`promote.mjs sweep`): spec 17's auto-promoted Held line (`#1132`) is now **past** its veto window (was until 2026-12-26) with the issue still open — sweep reports `release 17 #1132`, 1 of 1 Held lines due. Since digest only reports (never `--write`s), the actual release — removing the Held line, un-holding spec 17 for chunking, closing `#1132` with `gh` — waits for the next dispatcher tick that gets past the quota gate (the sweep itself is inside `/march`'s own Step 0, which every tick since has quota-skipped before reaching). Separately, `promote.mjs pick --json` shows the valve can't auto-promote anything new even once quota clears: 3 open specs already exceeds `promote_queue_depth: 2`, so its own top-aged candidate (the stale-`updatedAt` cluster-drain fix above, score 6.1, 36 days old) comes back as an `ask`, not a `pick` — and releasing 17 doesn't shrink the open-spec count, since release un-holds rather than closes.
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-26` → none).
- secrets: 0 events; nothing to rotate.

## Today's intent

Nothing new is unblocked: `11.1` and `15.1` stay Held on the same `ACTIONS_PAT` blocker, now 22 and 7 days past their own max_age respectively, both already escalated (`#1112`, `#1128`). Spec 17's Held line is overdue for release but gated behind the identical quota wall as everything else — once quota resets (2026-12-28T08:00:00Z) or a manual tick runs, the next dispatcher tick's Step 0 sweep will release it and the loop can pick it up for chunking, though it won't relieve the candidate-promotion queue-depth cap on its own. If a tick does get through before the reset, the top mechanical pick for `/iterate` is unchanged in shape: any one of the 109 open, tied-score stale-`updatedAt` rows — a single frontmatter date bump each, through a full gate run apiece, until the cluster-drain candidate is actually promoted (itself now confirmed stuck behind the same queue-depth cap, not just unpromoted).

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to four existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 6.1, proposed 2026-11-21): cluster holds flat at 111 rows (109 open, 2 `[x]`) — tonight's `--write` pass filed zero new rows. `promote.mjs pick --json` now names this row by itself as the valve's own top pick, but returns `ask` rather than `pick`: queue depth (3 open specs vs. cap 2) blocks it regardless of score or age. Still unpromoted, 36 days.
- `pulse.mjs`'s `pendingSection()` undercounts `plan/AUDIT.md` (score 4.0, proposed 2026-11-09): 11th instance — real open-findings count holds flat at 245 against pulse's reported 7, unchanged since the last digest. Still unpromoted, 48 days.
- `pulse.mjs`'s held-line counter only matches the bold format (score 3.2, proposed 2026-11-16): 9th instance — spec 17's unbolded auto-promoted line (now past its own veto window but not yet swept) is still invisible to `pulse.mjs`'s "2 held" count against a real 3. Still unpromoted, 41 days.
- `pulse.mjs`'s candidates "oldest" age sources from addressed rows too (score 3.6, proposed 2026-12-06): 10th instance — tonight's reported "49d" still doesn't match the real oldest-open row's 48d, one day further on than yesterday. Still unpromoted, 21 days.

No other mistuned gate found. `SMOKE_SAMPLE` nightly-breadth split (score 4.2, proposed 2026-11-23) wasn't re-reproduced tonight either — the duplicate run was again deliberately skipped per the cloud run notes, the second straight digest to do so, rather than re-run to confirm the same 1862 a third time; still unpromoted, 34 days.
