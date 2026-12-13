# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**Still quota-gated dark, resetting in under 30 hours — and a fourth night run went silent in the gap.** Since the last digest (`4bba8ed1`, 2026-12-11T04:17:56Z), zero commits shipped. Three scheduled `march` runs (2026-12-11T07:32, 2026-12-12T01:06, 2026-12-12T16:26, all `conclusion: success`) each skipped before the dispatcher ever ran, logging the identical cause: `seven_day utilization 0.83 is at or above NEXUS_QUOTA_MAX 0.80 (a scheduled run)`, cached reading still reset-dated `2026-12-14T08:00:00Z` — now under 30 hours out. Separately, one more scheduled `night` run (2026-12-12T03:30→03:40, 8 minutes, 58 turns, $1.16, `is_error: false`) completed cleanly but shipped nothing and left no visible reasoning (`show_full_output` is still `false`) — a fourth instance of the already-filed silent-exit pattern, added as an update to that `plan/AUDIT.md` row tonight. Tonight's own breadth pass is fully green and unusually quiet: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (938 web + 167 content + 6 e2e-unit = 1111+ tests), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (99 records), `build` (clean), `size` (OK, largest page 148.7 KB vs. 200 KB budget) — plus `e2e` (1818/1818, 8.3m), then `SMOKE_SAMPLE=full pnpm e2e` (1818/1818, 8.2m, a fifth reproduction of the still-unpromoted "nightly sample never wired" candidate). All seven content/data breadth scripts found nothing new — every flagged item was already pending. `plan/AUDIT.md`'s real open-findings count holds flat at **204** (unchanged from the last digest — nothing shipped to move it either direction). The three regenerated manifest files carried only a `generatedAt` timestamp bump (no real content drift, since nothing has shipped since 2026-12-08) and were discarded locally, not filed as a fresh manifest-drift instance. Deploy is READY at HEAD.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-11 04:17:56 | *(last digest committed, `4bba8ed1`)* | baseline |
| 04:17 → 07:32 | *(no scheduled fire logged)* | **quiet** — ~3.2h gap, no error signal |
| 07:32 → 07:33 | cloud `march` (scheduled) | **no-op, quota-gated** — seven_day utilization 0.83 ≥ NEXUS_QUOTA_MAX 0.80 |
| 07:33 → 2026-12-12 01:06 | *(no scheduled fire logged)* | **quiet** — ~17.5h gap, no error signal |
| 01:06 → 01:07 | cloud `march` (scheduled) | **no-op, quota-gated** — same reason |
| 01:07 → 03:30 | *(no scheduled fire logged)* | **quiet** — ~2.4h gap |
| 03:30 → 03:40 | night (digest, scheduled) | **no-op, silent** — 58 turns, $1.16, `is_error: false`, no commit, no visible reason (4th instance) |
| 03:40 → 16:26 | *(no scheduled fire logged)* | **quiet** — ~12.8h gap, no error signal |
| 16:26 → 16:27 | cloud `march` (scheduled) | **no-op, quota-gated** — same reason |
| 16:27 → 2026-12-13 02:06 | *(no scheduled fire logged)* | **quiet** — ~9.7h gap, no error signal |
| 02:06 → (now) | night (this tick) | in progress |

Since the last digest: **0 commits shipped** — 3 `march` runs skipped outright by the quota gate, 1 `night` run completed with no error but no commit either (silent no-op, a fourth instance of the already-filed pattern); 0 local owner commits; 0 new GitHub issues opened; 0 new needs-user-call issues this window (the 5 currently open — `#1112`, `#1103`, `#1100`, `#1092`, `#1068` — all predate it).

## Shipped

Nothing since the last digest (`4bba8ed1`, 2026-12-11) — see Headline and While you were out.

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`), both Held on the same `ACTIONS_PAT` workflow-scope blocker; pulse.mjs reports **2 held** — correct tonight.
- audit: pulse.mjs reports **5 pending** (the `## Pending` section's 5 rows: `#1068`, `#1092`, `#1103`, the motion-stalled `[loop]` row, the silent-night-runs `[loop]` row); real count is **204** (`### [` headings minus `[x]`) — flat since the last digest, tonight's full breadth pass filed zero new rows. Top score tier is `[5.4]`, 106 tied rows (stale-`updatedAt` cluster); next `[4.5]`, 72 tied rows (cross-link gaps); next `[4.0]`/`[3.6]`, a handful each (numeric-citation mismatches, misc).
- critique: 23 pending, last pass 5d ago (pass 31, `7af272b6`).
- candidates: 10 pending (**7 >21d**), oldest 41d ago — real oldest-*open* row is 34d (2026-11-09, the `pendingSection()` candidate); the reported "41d" is still the already-addressed `quota.mjs` row's filing date (known `pulse.mjs` miscount, third reproduction tonight, see Tuning proposals).
- data backlog: 0 pending (3 `[x]` rows not yet archived to Done — no actual open work).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`4bba8ed1`).
- quota: seven_day utilization unknown locally (no cached reading this run) — but `march.yml`'s own quota-gate logs across its last 3 runs since the last digest still read **0.83**, against a repo-set `NEXUS_QUOTA_MAX` of **0.80**, status `allowed_warning`, resetting **2026-12-14T08:00:00Z** (now under 30 hours away). Every scheduled tick skips until then unless the cap is raised.
- motion: shipped 6 / baseline 16.25 (2026-W49 vs. 2026-W45..48, 1 so far in 2026-W50) · floor 8.13 · **stalled** — unchanged since the last digest; still root-caused to the quota gate, not plan/candidate starvation.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); waiting on a repo admin to confirm the PAT's `workflow` scope. Since 2026-11-21, now 22 days old — 8 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 7 days old (7 days from its own 14-day max_age).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror).
- **oversight needed: quota ceiling is still blocking every scheduled tick, now resetting in under 30 hours (2026-12-14T08:00:00Z).** `march.yml`'s cached `seven_day` reading sits at 0.83 against the repo variable `NEXUS_QUOTA_MAX` = 0.80 (default is 0.90). Nothing ships on a scheduled tick until that reading resets or the cap is raised — a repo-settings call, not something a candidate or `/oversight` promotion can touch. Re-confirmed unchanged in `plan/AUDIT.md`'s `motion stalled` row tonight.
- **oversight needed: a fourth `night` (digest) run went silent.** 2026-12-12 03:30→03:40's scheduled digest tick ran 8 minutes (well short of a full breadth pass), cost $1.16, completed with `is_error: false`, and shipped nothing — `show_full_output` is still off, so there is no trace of why. Filed as a fourth-instance update to the existing HIGH `plan/AUDIT.md` row tonight.
- **oversight needed: candidate queue silting (7 pending >21d, oldest 41d)** — above the 5-row flag; the oldest-41d figure stays below the separate 45d flag either way it's read (the real oldest-*open* row is 34d).
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (`due`: 2 open specs at depth 2, aged valve not due; `sweep`: clean, no Held lines awaiting a veto/release decision).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-11` → none).
- motion stalled: shipped 6 / baseline 16.25 · 2026-W49 against 2026-W45..2026-W48 (1 so far in 2026-W50) — unchanged since the last digest; root-caused to the quota gate above, not plan/candidate starvation.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker, and every other lever (critique drain, content-gap drain, candidate promotion) stays quota-gated dark until 2026-12-14T08:00:00Z regardless of plan shape, now under 30 hours away. The one thing a human can do right now that the loop cannot: decide whether to wait out the quota reset or raise `NEXUS_QUOTA_MAX`. Once ticks resume, the freshest actionable finding is still the 106-row `[5.4]` stale-`updatedAt` cluster — a single-row bump per pick, still waiting on its cluster-drain candidate (score 5.6, proposed 2026-11-21, now 22 days unpromoted) to land as a structural fix instead.

## Tuning proposals

No new candidate filed tonight — this window's non-findings are a continuation of the known loop-health incident (quota ceiling, silent digest exits), not a fresh mistuned gate. Both are tracked as HIGH `plan/AUDIT.md` rows, updated tonight with their latest reproductions. Two existing `plan/CANDIDATES.md` entries got fresh same-mechanism evidence:
- `pulse.mjs`'s candidates "oldest" figure still sources from an already-addressed row's date (score 3.6, proposed 2026-12-06): third reproduction, "41d" reported vs. 34d real oldest-open.
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): fifth reproduction — tonight's gate-leg `pnpm e2e` and the nightly `=full` rerun both walked the identical 1818-URL set.

No other mistuned gate found.
