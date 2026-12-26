# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A fully quiet window — quota exhaustion, not a stall in the plan.** Since the last digest (`5de742cb`, 2026-12-25T17:43:45Z), **0 commits shipped** anywhere. 4 scheduled `march` ticks ran (22:26, 2026-12-26 02:43, 09:22, 15:59) and all 4 quota-skipped before picking anything: `scripts/cloud/quota.mjs`'s cached `seven_day` reading is **0.92** (`allowed_warning`, resets **2026-12-28T08:00:00Z**), at or above `NEXUS_QUOTA_MAX` 0.80 for scheduled runs — every run logged `no-op reason: quota` and exited in under a minute without touching `pick`/`build`/`land`. 3 `heartbeat` watchdogs stayed clean. Zero crashes, zero new issues opened. `pulse.mjs --motion` still reads `shipped 4 / baseline 9 · floor 4.5 · ok` — this week already cleared its floor from activity earlier in 2026-W52, before the quota gate started biting; the floor reading doesn't yet reflect that the loop is now idle on schedule for roughly 40 more hours. Tonight's own breadth pass: full `pnpm verify` run as 9 sequential foreground legs (typecheck, lint, test:run 944+167+6+10 passed, test:scripts 519 passed, readtime-check, data:validate, build, size, **e2e 1862/1862 in 8.4m**) — all green, no regressions. All 7 nightly-only `--write` checks ran clean: zero new `plan/AUDIT.md` rows — every mismatch the scripts found was already pending. Per the cloud run notes, skipped the separate `SMOKE_SAMPLE=full pnpm e2e` invocation: it's dead wiring (score 4.2 candidate, still unpromoted) — the gate-leg `pnpm e2e` above already walks the same full 1862-URL canonical set, so a second run would just reproduce the same number again. Real open findings (`## Pending` + `## Open findings` in `plan/AUDIT.md`, `grep -c '^### \[ \]'`) holds flat at **245** (the 109-row stale-`updatedAt` cluster inside it is also flat at 109 open / 111 total) — consistent with zero commits shipping in the gap. The two long-blocked Held chunks (`11.1`, `15.1`) remain stuck on the same `ACTIONS_PAT` push-permission issue, now 35 and 20 days old respectively, both already escalated. Spec 17's auto-promoted Held line is still inside its veto window (`#1132`, until 2026-12-26 — due within the hour of this tick). The candidate queue keeps silting: 8 pending, 6 of them over 21 days old, real oldest-open 47d (pulse reports 48d, a 1-day gap under the already-filed score 3.6 guard) — past both oversight-alert thresholds again tonight. Deploy is READY at HEAD; will reconfirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-25 17:43 | *(last digest committed, `5de742cb`)* | baseline |
| 22:26 → 22:26 | cloud `march` | **quota skip** — `seven_day` 0.92 ≥ 0.80 cap (scheduled run); no-op, nothing picked |
| 22:47 | cloud `heartbeat` | no-op watchdog, clean |
| 2026-12-26 02:43 → 02:44 | cloud `march` | **quota skip** — same cached 0.92 reading |
| 05:44 | cloud `heartbeat` | no-op watchdog, clean |
| 09:22 → 09:23 | cloud `march` | **quota skip** — same cached 0.92 reading |
| 12:53 | cloud `heartbeat` | no-op watchdog, clean |
| 15:59 → 16:00 | cloud `march` | **quota skip** — same cached 0.92 reading |
| 16:31 → (now) | `night` (this tick) | in progress |

Since the last digest: **0 commits shipped**, 4 quota-skipped `march` ticks (0 crashes, 0 picks), 3 clean `heartbeat` watchdogs, 0 prior `night` ticks. No new tracking issues, no new Held-lock issues — the loop simply didn't reach the model on any scheduled tick.

## Shipped

Nothing — a fully quota-gated window. See Headline for why.

## Queues now

- plan: 3 specs (`11`, `15`, `17`), 2 chunks left (`11.1`, `15.1`) — spec 17 isn't chunked yet, still inside its veto window (due within the hour of this tick). `pulse.mjs` reports **2 held**; real held is **3** (`11.1`, `15.1` bolded, plus 17's unbolded auto-promoted line) — the known held-counter bold-only miss (score 3.2 candidate) reproduced again tonight (8th instance). `held-11.1` is 35d old (since 2026-11-21), 21 days past its 14-day max_age (escalated as `#1112`). `held-15.1` is 20d old (since 2026-12-06), 6 days past its own max_age (escalated as `#1128`).
- audit: `pulse.mjs` reports **7 pending** (matches the `## Pending` section's own count exactly); real total open findings (`## Pending` + `## Open findings`) is **245** — unchanged from the last digest (the known `pendingSection()` undercount, score 4.0 candidate, 10th instance; zero net growth since nothing shipped in the gap).
- critique: 31 pending, last pass ~43h ago (pass 36, `f83ae31f`, 2026-12-24; no further passes landed — every scheduled tick since quota-skipped before reaching `pick`).
- candidates: 8 pending (**6 >21d**), oldest 48d ago (pulse-reported; real oldest-open is 2026-11-09, 47d — still the known addressed-row-sourcing gap, score 3.6 candidate, 9th instance).
- data backlog: 0 pending (the 3 rows under `## Pending` in `data/BACKLOG.md` are already `[x]`-checked, not yet archived to `## Done` — unchanged).
- Support (fix-all): 0 open user issues · first response 64.5h mean (2 of 2 opened in 7d) · close 64.5h mean (2 closed in 7d) — unchanged from the last digest.
- deploy: READY at HEAD (`5de742cb`) before tonight's commit; will reconfirm after.
- quota: `seven_day utilization 0.92` (`allowed_warning`, cached by the most recent `march` tick's restored cache; resets **2026-12-28T08:00:00Z**) — at or above the 0.80 scheduled-run cap, the direct cause of tonight's fully quiet window. Locally/in `night`'s own gate, `quota.mjs show` reads "unknown" (the cache is restored only by `march.yml`'s `actions/cache` step, never by `night.yml`) — the 0.92 figure above comes from reading the `march` run logs directly, not from a local cache hit.
- motion: shipped 4 / baseline 9 (2026-W51 vs. 2026-W47..50) · floor 4.5 · **ok** — 7 so far in 2026-W52, already past this week's floor from earlier activity; doesn't yet reflect tonight's quota-driven idle stretch.

## Needs you

- **quota exhausted: `seven_day` utilization 0.92 ≥ 0.80 cap, blocking every scheduled `march` run since 2026-12-25T22:26 (4 consecutive skips so far).** Resets 2026-12-28T08:00:00Z — on current pace the loop stays idle on schedule for roughly 40 more hours unless a local/manual `/march` tick runs in the meantime. Status is `allowed_warning`, not `rejected` (no `loop:paused-quota` issue opened, none open now) — this is the soft cap biting, not the hard ceiling.
- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 35 days — 21 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 20 days — 6 days past its own 14-day max_age (already escalated by the loop itself as `#1128`).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA, all predating this window and unchanged: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror), `#1128` (the `15.1` lock-overdue mirror).
- **oversight needed: candidate queue silting (6 pending >21d, oldest 47d)** — above the 5-row flag and past the 45-day oldest threshold, same condition flagged last digest, unchanged.
- `Promote: aged` sweep (`promote.mjs sweep`): spec 17's auto-promoted Held line (`#1132`) is still waiting out its 1-day veto window (until 2026-12-26, due within the hour of this tick) — 0 lines due for release/veto action right now.
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-25` → none).
- secrets: 0 events; nothing to rotate.

## Today's intent

Nothing new is unblocked: `11.1` and `15.1` stay Held on the same `ACTIONS_PAT` blocker, both well past their own max_age and already escalated (`#1112`, `#1128`); spec 17's Held line resolves on its own within the hour regardless of this tick. More immediately, the loop's own quota gate is the binding constraint for the next ~40 hours — every scheduled `march` tick through 2026-12-28T08:00:00Z will quota-skip before it reaches `pick`, so nothing ships on schedule until the window resets even though real work (the 109 tied-score stale-`updatedAt` rows, the 31 pending critique findings) sits ready to pick. If a tick does get through (a manual dispatch, or once the reset lands), the top mechanical pick for `/iterate` is unchanged in shape: any one of the 109 open, tied-score stale-`updatedAt` rows — a single frontmatter date bump each, through a full gate run apiece, until the cluster-drain candidate below is promoted.

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to four existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 6.1, proposed 2026-11-21): cluster holds flat at 111 rows (109 open, 2 `[x]`) — tonight's `--write` pass filed zero new rows, every mismatch already pending, consistent with the fully quiet window. Still unpromoted, 35 days.
- `pulse.mjs`'s `pendingSection()` undercounts `plan/AUDIT.md` (score 4.0, proposed 2026-11-09): 10th instance — real open-findings count holds flat at 245 against pulse's reported 7, a 238-row gap, unchanged since the last digest. Still unpromoted, 47 days.
- `pulse.mjs`'s held-line counter only matches the bold format (score 3.2, proposed 2026-11-16): 8th instance — spec 17's unbolded auto-promoted line is still invisible to `pulse.mjs`'s "2 held" count against a real 3. Still unpromoted, 40 days.
- `pulse.mjs`'s candidates "oldest" age sources from addressed rows too (score 3.6, proposed 2026-12-06): 9th instance — tonight's reported "48d" still doesn't match the real oldest-open row's 47d. Still unpromoted, 20 days.

No other mistuned gate found. `SMOKE_SAMPLE` nightly-breadth split (score 4.2, proposed 2026-11-23) wasn't re-reproduced tonight — the duplicate run was deliberately skipped per the cloud run notes rather than re-run to confirm the same number again; still unpromoted, 33 days.
