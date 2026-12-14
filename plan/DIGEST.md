# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**Still quota-gated dark, resetting in under 6 hours — otherwise a clean, quiet night.** Since the last digest (`07645546`, 2026-12-13T02:32:12Z), zero commits shipped. Two scheduled `march` runs (2026-12-13T06:42, 2026-12-13T22:32, both `conclusion: success`) each skipped before the dispatcher ever ran, logging the identical cause: `seven_day utilization 0.83 is at or above NEXUS_QUOTA_MAX 0.80 (a scheduled run)`, cached reading still reset-dated `2026-12-14T08:00:00Z` — that same frozen timestamp has now held across every run since at least 2026-12-11, and is under 6 hours out from this tick. No `night` run went silent in the gap (the one scheduled tick before this one is the run that produced yesterday's digest). Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (938 web + content tests), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (99 records), `build` (clean), `size` (OK, largest page 144.2 KB vs. 175 KB budget), `e2e` (1818/1818, 7.8m) — plus the nightly `SMOKE_SAMPLE=full pnpm e2e` (1818/1818, 7.9m, a sixth reproduction of the still-unpromoted "nightly sample never wired" candidate, since both legs walk the identical URL set). All seven content/data breadth scripts found nothing new — every flagged item was already pending. `plan/AUDIT.md`'s real open-findings count holds flat at **204** for the second straight window. Two regenerated manifest files carried only a `generatedAt` timestamp bump (no real content drift) and were discarded locally rather than committed. Deploy is READY at HEAD; will re-confirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-13 02:32:12 | *(last digest committed, `07645546`)* | baseline |
| 02:32 → 06:42 | *(no scheduled fire logged)* | **quiet** — ~4.2h gap, no error signal |
| 06:42 → 06:43 | cloud `march` (scheduled) | **no-op, quota-gated** — seven_day utilization 0.83 ≥ NEXUS_QUOTA_MAX 0.80 |
| 06:43 → 22:32 | *(no scheduled fire logged)* | **quiet** — ~15.8h gap, no error signal |
| 22:32 → 22:33 | cloud `march` (scheduled) | **no-op, quota-gated** — same reason |
| 22:33 → 2026-12-14 02:01 | *(no scheduled fire logged)* | **quiet** — ~3.5h gap, no error signal |
| 02:01 → (now) | night (this tick) | in progress |

Since the last digest: **0 commits shipped** — 2 `march` runs skipped outright by the quota gate; 0 silent `night` runs; 0 local owner commits; 0 new GitHub issues opened; 0 new needs-user-call issues this window (the 5 currently open — `#1112`, `#1103`, `#1100`, `#1092`, `#1068` — all predate it).

## Shipped

Nothing since the last digest (`07645546`, 2026-12-13) — see Headline and While you were out.

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`), both Held on the same `ACTIONS_PAT` workflow-scope blocker; pulse.mjs reports **2 held** — correct tonight.
- audit: pulse.mjs reports **5 pending** (the `## Pending` section's 5 rows: `#1068`, `#1092`, `#1103`, the motion-stalled `[loop]` row, the silent-night-runs `[loop]` row); real count is **204** (`### [` headings minus `[x]`, plus the 5 tagged `## Pending` rows) — flat since the last digest, tonight's full breadth pass filed zero new rows. Top score tier is `[5.4]`, 105 tied rows (stale-`updatedAt` cluster); next `[4.5]`, 61 tied rows (cross-link gaps); next `[3.6]`, 20 tied rows (numeric-citation mismatches); a handful of smaller one-offs below that.
- critique: 23 pending, last pass 6d ago (pass 31, `7af272b6`).
- candidates: 10 pending (**7 >21d**), oldest 42d ago (pulse-reported) — real oldest-*open* row is 35d (2026-11-09, the `pendingSection()` candidate); the reported "42d" is still the already-addressed `quota.mjs` row's filing date (known `pulse.mjs` miscount, fourth reproduction tonight, see Tuning proposals).
- data backlog: 0 pending (all 3 rows under `## Pending` are already `[x]`-checked, not yet archived to Done — no actual open work).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`07645546`); will re-check after tonight's commit lands.
- quota: seven_day utilization unknown locally (no cached reading this run) — but `march.yml`'s own quota-gate logs across both runs since the last digest still read **0.83**, against a repo-set `NEXUS_QUOTA_MAX` of **0.80**, status `allowed_warning`, resetting **2026-12-14T08:00:00Z** (now under 6 hours away). Every scheduled tick skips until then unless the cap is raised.
- motion: shipped 1 / baseline 11.25 (2026-W50 vs. 2026-W46..49, 0 so far in 2026-W51) · floor 5.63 · **stalled** — rolled into a new baseline week since the last digest; the one shipped unit is a prior digest commit, not a plan/candidate pick. Still root-caused to the quota gate, not plan/candidate starvation.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); waiting on a repo admin to confirm the PAT's `workflow` scope. Since 2026-11-21, now 23 days old — 9 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 8 days old (6 days from its own 14-day max_age).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror).
- loose end: `#1108` ("Auto-promoted: march.yml's crash-issue dedupe... close to veto") has sat open past its stated 2026-12-05 veto deadline for 9 days. The loop already did build the referenced work (spec 15, chunk `15.1`, gated green) — it's now Held on the unrelated `ACTIONS_PAT` push block, not pending a veto decision — but the issue itself was never closed out to reflect that. Worth a close (or a comment pointing at `15.1`) whenever `11.1`/`15.1`'s push block clears.
- **oversight needed: quota ceiling is still blocking every scheduled tick, now resetting in under 6 hours (2026-12-14T08:00:00Z).** `march.yml`'s cached `seven_day` reading sits at 0.83 against the repo variable `NEXUS_QUOTA_MAX` = 0.80 (default is 0.90). Nothing ships on a scheduled tick until that reading resets or the cap is raised — a repo-settings call, not something a candidate or `/oversight` promotion can touch. Re-confirmed unchanged in `plan/AUDIT.md`'s `motion stalled` row tonight.
- **oversight needed: candidate queue silting (7 pending >21d, oldest 42d)** — above the 5-row flag; the oldest-42d figure stays below the separate 45d flag either way it's read (the real oldest-*open* row is 35d).
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (`sweep`: clean, no Held lines awaiting a veto/release decision).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-13` → none).
- motion stalled: shipped 1 / baseline 11.25 · 2026-W50 against 2026-W46..2026-W49 (0 so far in 2026-W51) — rolled into a new baseline week since the last digest; root-caused to the quota gate above, not plan/candidate starvation.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker, and every other lever (critique drain, content-gap drain, candidate promotion) stays quota-gated dark until 2026-12-14T08:00:00Z regardless of plan shape, now under 6 hours away. The one thing a human can do right now that the loop cannot: decide whether to wait out the quota reset or raise `NEXUS_QUOTA_MAX`. Once ticks resume, the freshest actionable finding is still the 105-row `[5.4]` stale-`updatedAt` cluster — a single-row bump per pick, still waiting on its cluster-drain candidate (score 5.6, proposed 2026-11-21, now 23 days unpromoted) to land as a structural fix instead.

## Tuning proposals

No new candidate filed tonight — this window's non-findings are a continuation of the known loop-health incident (quota ceiling), not a fresh mistuned gate. That's tracked as a HIGH `plan/AUDIT.md` row, updated tonight with its latest reproduction. Two existing `plan/CANDIDATES.md` entries got fresh same-mechanism evidence:
- `plan/AUDIT.md`'s real open-findings count holds flat at 204 (score 4.0, proposed 2026-11-09): second straight window with zero net growth, now 35 days unpromoted.
- `pulse.mjs`'s candidates "oldest" figure still sources from an already-addressed row's date (score 3.6, proposed 2026-12-06): fourth reproduction, "42d" reported vs. 35d real oldest-open.
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): sixth reproduction — tonight's gate-leg `pnpm e2e` and the nightly `=full` rerun both walked the identical 1818-URL set.

No other mistuned gate found.
