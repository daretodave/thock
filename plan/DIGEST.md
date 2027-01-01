# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**The same quota wall, now in its third full day: 0 commits shipped by anyone since the last digest (`f2a183c0`, 2026-12-31T18:16:07Z).** All 3 scheduled `march` ticks since then (21:43, 2027-01-01 02:22, 10:38) quota-skipped on the same cached `seven_day` reading of `0.86` (`allowed_warning`) that every tick in this wall has read since 2026-12-29T21:50 (the tick that first crossed `NEXUS_QUOTA_MAX 0.8`) — 7 quota-skipped ticks across the wall so far (4 before last digest, 3 since), 2d21h elapsed against a 5d10h wall whose reset lands **2027-01-04T08:00:00Z**, about 2.5 days out from now. 2 clean `heartbeat` watchdogs (23:29, 06:42) and 1 clean `lighthouse` run (18:16, the prior digest commit's own deploy) bracket the gap; one further `lighthouse` run (07:13) shows `skipped`, but that's an unrelated dependabot dev-dependency PR build, not a main-branch deploy. No crashes, no fresh issues, no needs-user escalations. Tonight's own breadth pass: full `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, test:run (**1362** total: 944 web + 167 content + 156 data + 46 seo + 32 ui + 11 tokens + 6 e2e, all passed, unchanged from the last digest), test:scripts (519 passed, unchanged), readtime-check clean, data:validate (102 records, cross-refs resolve, unchanged), build clean, size OK, **e2e 1878/1878 in 7.0m** — identical count to the last digest, consistent with zero content or routes shipped in the gap. All 7 nightly-only `--write` checks ran clean too: zero new `plan/AUDIT.md` rows, every mismatch already pending (same shape as the last several fully-quiet nights). Real open findings (`grep -c '^### \[ \]' plan/AUDIT.md`) holds flat at **245** — unchanged. The two long-blocked Held chunks (`11.1`, `15.1`) remain stuck on the same `ACTIONS_PAT` push-permission issue, now **41** and **26** days old respectively, both already escalated. The candidate queue keeps silting regardless: 8 pending, all 8 over 21 days old, real oldest-open **53d** by calendar date (pulse reports 54d) — past both oversight-alert thresholds again tonight. Tonight's pass also corrected a standing misdiagnosis: the score-3.6 candidate's "off by one" reproductions since 2026-12-26 had kept blaming the original addressed-row-sourcing bug, but that row's only `[x]` line left `plan/CANDIDATES.md`'s Pending section before then — the residual 1-day gap is `Date.now()` rounding in `pulse.mjs`'s `ago()` helper, not the mechanism the candidate's proposed fix targets (see Tuning proposals). Deploy is READY at HEAD (`f2a183c0`).

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-31 18:16 | *(last digest committed, `f2a183c0`)* | baseline |
| 18:16 → 18:17 | cloud `lighthouse` | clean (deploy of the digest commit) |
| 21:43 → 21:44 | cloud `march` | **quota skip** — cached `seven_day` `0.86` ≥ `0.80` cap (scheduled run) |
| 23:29 | cloud `heartbeat` | no-op watchdog, clean |
| 2027-01-01 02:22 → 02:24 | cloud `march` | **quota skip** — same cached `0.86` reading |
| 06:42 | cloud `heartbeat` | no-op watchdog, clean |
| 07:13 | cloud `lighthouse` | skipped (unrelated dependabot dev-dependency PR build, not main) |
| 10:38 → 10:39 | cloud `march` | **quota skip** — same cached `0.86` reading |
| 18:24 → (now) | `night` (this tick) | in progress |

Since the last digest: **0 commits shipped**, 3 `march` ticks (0 shipped, 3 quota-skipped, 0 crashes), 2 clean `heartbeat` watchdogs, 1 clean `lighthouse` run. No new tracking issues, no new Held-lock issues.

## Shipped

Nothing. Every scheduled `march` tick since the last digest quota-skipped before reaching `pick`; the wall now spans 7 quota-skipped ticks in total since it began on 2026-12-29T21:50.

## Queues now

- plan: 2 specs (`11`, `15`), **2 chunks left** (`11.1`, `15.1`, both Held) — unchanged. `pulse.mjs` reports **2 held** — matches the real count exactly. `held-11.1` is 41d old (since 2026-11-21), 27 days past its 14-day `max_age` (escalated as `#1112`). `held-15.1` is 26d old (since 2026-12-06), 12 days past its own `max_age` (escalated as `#1128`).
- audit: `pulse.mjs` reports **7 pending**; real total open findings is **245** — unchanged across the fully quiet gap (the known `pendingSection()` undercount, score 4.0 candidate, now a 53-day-old reproduction streak).
- critique: 32 pending, last pass 4 days ago (pass 38, `3b6a7a1a`, 0 fresh findings).
- candidates: 8 pending (8 >21d), oldest 54d ago (pulse-reported; real oldest-open is 2026-11-09, 53d by calendar date — a `Date.now()`-rounding artifact in `pulse.mjs`'s `ago()` helper, not the addressed-row-sourcing bug the score 3.6 candidate was filed against; corrected tonight, see Tuning proposals).
- data backlog: 0 pending (the 3 rows under `## Pending` in `data/BACKLOG.md` are already `[x]`-checked, not yet archived to `## Done` — unchanged).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`f2a183c0`).
- quota: cached `seven_day utilization 0.86` (`allowed_warning`), resets **2027-01-04T08:00:00Z** — gates every scheduled tick until either the window resets or a dispatched (non-scheduled) tick forces a fresh read.
- motion: shipped 7 / baseline 6.75 (2026-W52 vs. 2026-W48..51) · floor 3.38 · **ok** (2026-W53 already reaches the floor — 4 commits shipped earlier in the week, before this quota wall began; 0 since).
- Improve: bold · overrides: Research 3d.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 41 days — 27 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 26 days — 12 days past its own max_age (already escalated by the loop itself as `#1128`).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA, all predating this window and unchanged: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror), `#1128` (the `15.1` lock-overdue mirror).
- **oversight needed: candidate queue silting (8 pending >21d, oldest 53d)** — above the 5-row flag and past the 45-day oldest threshold, same condition flagged every digest this window, unchanged.
- `Promote: aged` sweep (`promote.mjs sweep`): clean tonight — auto-promoted none, 0 awaiting (no auto-promoted Held lines exist to sweep). `promote.mjs pick --json` still can't auto-promote anything new: 2 open specs sits exactly at `promote_queue_depth: 2` (the gate blocks on `>=`), so the top-aged candidate (the stale-`updatedAt` cluster-drain fix, score 6.1, 41 days old) still comes back as an `ask`, not a `pick`.
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-31` → none).
- secrets: 0 events; nothing to rotate.
- **owner-visible, not a candidate**: the quota wall gating this window resets 2027-01-04T08:00:00Z — about 2.5 days out from tonight. Unless a dispatched (non-scheduled) tick forces a fresh read sooner, expect the next several scheduled `march` ticks to keep quota-skipping the same way this window's 7 have.

## Today's intent

With both open specs' only remaining chunks Held on the same `ACTIONS_PAT` scope issue (now 27 and 12 days past their own `max_age`), there is no ready chunk for `/ship-a-chunk` to pick. The top mechanical pick for `/iterate`, once quota clears, is still the stale-`updatedAt` cluster: 109 open `[seo] [5.4]` rows, all the same fix shape, still blocked on `promote_queue_depth: 2` sitting exactly at its own cap. The newsletter gap (issue `#1133`, opened 2026-12-29, now 3 days old, still unaddressed) is the next-highest open content-gap finding below that. The critique queue carries 32 pending MED/LOW findings (0 HIGH) with nothing fresh. None of this can move until the quota gate clears — either at its 2027-01-04T08:00:00Z reset, or sooner via a dispatched (non-scheduled) tick that forces a fresh read past the cached `0.86`.

## Tuning proposals

No new candidate filed tonight — this window's only signal (the quota wall continuing) reproduces a mechanism already tracked, not a new one. Fresh evidence added to four existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 6.1, proposed 2026-11-21): cluster holds flat at 111 rows (109 open, 2 `[x]`) — tonight's `--write` pass filed zero new rows (nothing shipped anywhere in the gap). `promote.mjs pick --json` again names this row as the valve's own top pick but returns `ask`, not `pick`: 2 open specs sits exactly at `promote_queue_depth: 2`. Still unpromoted, 41 days.
- `pulse.mjs`'s `pendingSection()` undercounts `plan/AUDIT.md` (score 4.0, proposed 2026-11-09): real open-findings count holds flat at 245 against pulse's reported 7, unchanged across a fully quiet gap. Still unpromoted, 53 days.
- `pulse.mjs`'s candidates "oldest" age sources from addressed rows too (score 3.6, proposed 2026-12-06): **corrected tonight**. Hand-checking `plan/CANDIDATES.md`'s `## Pending` section line-by-line found no `[x]`-checked row remaining at all — the `quota.mjs` row this candidate was originally filed against left the section before the ninth reproduction (2026-12-26), so the addressed-row-sourcing mechanism cannot explain that reproduction or any since. The real source of the continuing 1-day gap (54d reported vs. 53d real) is `ago()` (`scripts/pulse.mjs:45-50`) dividing `Date.now() - proposedDate` by 24h and rounding, against a date stamped at `T00:00:00Z` — wall-clock-accurate, not a miscount, but cosmetically drifts by up to a day depending what time of day each digest tick runs. The row's proposed fix (scope `proposedDates` to `### [ ]` rows only) is still correct for if an addressed row returns to the section, but won't close this residual drift on its own — a second fix (floor instead of round, or report whole calendar days) would be needed for that. Still unpromoted, 26 days.
- `SMOKE_SAMPLE` nightly-breadth split was never wired (score 4.2, proposed 2026-11-23): sixth straight digest deliberately skipping the duplicate invocation — the gate-leg `pnpm e2e` already walks the identical 1878-URL canonical set, unchanged since nothing shipped in the gap. Still unpromoted, 39 days.

No other mistuned gate found. `pulse.mjs`'s held-line counter (score 3.2, proposed 2026-11-16) does not reproduce tonight — `plan/README.md`'s Held lane carries only the two bolded lines (`11.1`, `15.1`), and `pulse.mjs`'s "2 held" is correct against the real 2.
