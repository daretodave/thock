# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**The quota reset landed and one real tick got through — then every cloud schedule went dark for ~21 hours.** Since the last digest (`735403a7`, 2026-12-14T02:28:44Z), 1 commit shipped: cloud `march`'s 10:25→10:43 tick (`8cf4fc7a`, `data: trend snapshot 2026-W51`) found the cached quota reading stale past its 2026-12-14T08:00:00Z reset, failed open, and dispatched for real — the first actual dispatch since the quota row was filed. But after that run completed at 10:43:42Z, no scheduled workflow fired again until this digest's own 07:48:23Z start: `march` (hourly) and `heartbeat` (every 6h) both went completely silent for ~21 hours, not quota-skipped — no `gh run list` entry at all, a different mechanism than the quota-gate row already tracked, and the first time this has happened across two independent schedules at once. Filed as a new HIGH `plan/AUDIT.md` row tonight. Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (1356 tests across packages + apps), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (100 records), `build` (clean), `size` (OK, largest page 147.2 KB vs. 175 KB budget), `e2e` (1822/1822, 10.0m) — plus the nightly `SMOKE_SAMPLE=full pnpm e2e` (1822/1822, 10.0m, a seventh reproduction of the still-unpromoted "nightly sample never wired" candidate). All seven content/data breadth scripts found nothing new — every flagged item was already pending. `plan/AUDIT.md`'s real open-findings count moved to **205** (up from 204, the first net growth in three windows — entirely tonight's new scheduler-silence row). Three regenerated manifest/search-index files carried only a `generatedAt` timestamp bump and were discarded locally rather than committed. Deploy is READY at HEAD; will re-confirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-14 02:28:44 | *(last digest committed, `735403a7`)* | baseline |
| 02:28 → 10:25 | *(no scheduled fire logged; `heartbeat` ran 07:46, no-op watchdog)* | quiet — ~7.9h gap, no error signal |
| 10:25 → 10:43 | cloud `march` (scheduled) | **shipped** — `data: trend snapshot 2026-W51` (`8cf4fc7a`); quota gate found its cached reading stale past reset and failed open |
| 10:43 → 2026-12-15 07:48 | *(no scheduled fire logged — `march` hourly, `heartbeat` every 6h, neither fired once)* | **silent** — ~21.1h gap, new mechanism (see Needs you) |
| 07:48 → (now) | night (this tick) | in progress |

Since the last digest: **1 commit shipped** (`8cf4fc7a`, cloud `march`) — 1 scheduled `march` run dispatched for real; 0 silent `night` runs; 0 local owner commits; 0 new GitHub issues opened; 0 new needs-user-call issues this window (the 5 currently open — `#1112`, `#1103`, `#1100`, `#1092`, `#1068` — all predate it); plus the new ~21h all-workflow-silent window flagged above.

## Shipped

- `data: trend snapshot 2026-W51` (`8cf4fc7a`) — cloud `march` tick, 2026-12-14T10:25→10:43, dispatched after the quota gate's cached reading went stale past its 2026-12-14T08:00:00Z reset and failed open. Touched `data/trends/2026-W51.json` plus the three regenerated manifest/search-index files.

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`); pulse.mjs reports **2 held** — correct tonight. `held-11.1` is 24d old, 10 days past its 14-day max_age (escalated by the loop itself as `#1112`); `held-15.1` is 9d of 14, both still waiting on confirmation the `ACTIONS_PAT`'s `workflow` scope is actually fixed this time (closed once before for `#898` in September; `#1092`/`#1112` are a separate, later recurrence).
- audit: pulse.mjs reports **6 pending** (the `## Pending` section's 6 rows: `#1068`, `#1092`, `#1103`, the motion-stalled `[loop]` row, the silent-night-runs `[loop]` row, and tonight's new scheduler-silence `[loop]` row); real count is **205** (`### [` headings minus `[x]`) — up from 204, the first net growth in three straight windows, entirely tonight's new row. Top score tier unchanged: `[5.4]`, 105 tied rows (stale-`updatedAt` cluster); next `[4.5]`, 61 tied rows (cross-link gaps); next `[3.6]`, 20 tied rows (numeric-citation mismatches); a handful of smaller one-offs below that.
- critique: 23 pending, last pass 7d ago (pass 31, `7af272b6`).
- candidates: 10 pending (**8 >21d**), oldest 43d ago (pulse-reported) — real oldest-*open* row is 36d (2026-11-09, the `pendingSection()` candidate); the reported "43d" is still the already-addressed `quota.mjs` row's filing date (known `pulse.mjs` miscount, fifth reproduction tonight, see Tuning proposals).
- data backlog: 0 pending (all 3 rows under `## Pending` are already `[x]`-checked, not yet archived to Done — no actual open work).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`8cf4fc7a`), reconfirmed via `pnpm deploy:check` this tick; will re-check again once tonight's commit lands.
- quota: unknown locally this run (`night.yml` doesn't restore the `.nexus/quota.json` cache). The one cloud reading logged this window (10:26, the `march` tick above) still cited `seven_day utilization 0.83` against `NEXUS_QUOTA_MAX` 0.80, but that run's own gate found the cached window stale past its 2026-12-14T08:00:00Z reset and failed open rather than skip — the reset has landed. No fresher reading has been logged since, because no scheduled run has fired since (see Needs you).
- motion: shipped 1 / baseline 11.25 (2026-W50 vs. 2026-W46..49, 0 so far in 2026-W51) · floor 5.63 · **stalled** — unchanged from last night. Per tonight's `plan/AUDIT.md` update this is the metric working as designed (a `data:` commit isn't a counted shipped unit), not a fresh regression; the real story this tick is the ~21h scheduler silence below, not plan/candidate starvation.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 24 days old — 10 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 9 days old (5 days from its own 14-day max_age).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age at 33d old (mirrored by the loop itself as `#1100`, still open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror).
- loose end: `#1108` ("Auto-promoted: march.yml's crash-issue dedupe... close to veto") has sat open past its stated 2026-12-05 veto deadline for 10 days. The loop already did build the referenced work (spec 15, chunk `15.1`, gated green) — it's now Held on the unrelated `ACTIONS_PAT` push block, not pending a veto decision — but the issue itself was never closed out to reflect that. Worth a close (or a comment pointing at `15.1`) whenever `11.1`/`15.1`'s push block clears.
- **oversight needed: a ~21-hour window (2026-12-14T10:43Z→2026-12-15T07:48Z) where no scheduled cloud workflow fired at all.** `march` (hourly cron) and `heartbeat` (every-6h cron) both went silent — not quota-skipped, just no `gh run list` entry, the first time this has happened across two independent schedules at once. Both workflows confirm `state: active` via the GitHub API; neither workflow file changed in the gap. Filed as a HIGH `plan/AUDIT.md` row tonight (score 2.1) — nothing in `plan/` can act on this; worth a glance at the repo's Actions usage page and https://www.githubstatus.com for that window if it recurs.
- **oversight needed: quota ceiling blocked every scheduled tick until its 2026-12-14T08:00:00Z reset, which has now landed** — the next tick after reset (10:25→10:43) dispatched for real and shipped. No longer an open blocker on its own; superseded by the scheduler-silence item above as the thing actually keeping the loop idle right now.
- **oversight needed: candidate queue silting (8 pending >21d, oldest 43d)** — above the 5-row flag; the oldest-43d figure stays below the separate 45d flag either way it's read (the real oldest-*open* row is 36d).
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (`sweep`: clean, no Held lines awaiting a veto/release decision).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-14` → none).
- motion stalled: shipped 1 / baseline 11.25 · 2026-W50 against 2026-W46..2026-W49 (0 so far in 2026-W51) — by design (`data:` commits aren't a counted shipped unit), not plan/candidate starvation; see Queues now and tonight's `plan/AUDIT.md` update.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker (a later recurrence of a class of problem already closed once, in September, as `#898`). Once that clears, or once scheduled ticks resume reliably past tonight's 21-hour silence, the freshest actionable finding is still the 105-row `[5.4]` stale-`updatedAt` cluster — a single-row bump per pick, still waiting on its cluster-drain candidate (score 5.6, proposed 2026-11-21, now 24 days unpromoted) to land as a structural fix instead.

## Tuning proposals

No new candidate filed tonight — this window's one new finding (the ~21h scheduler silence) is an infrastructure/observability gap, not a mistuned gate, so it's a plain `plan/AUDIT.md` row rather than a candidate. Two existing `plan/CANDIDATES.md` entries got fresh same-mechanism evidence:
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): seventh reproduction — tonight's gate-leg `pnpm e2e` and the nightly `=full` rerun both walked the identical 1822-URL set.
- `pulse.mjs`'s candidates "oldest" figure still sources from an already-addressed row's date (score 3.6, proposed 2026-12-06): fifth reproduction, "43d" reported vs. 36d real oldest-open.

No other mistuned gate found.
