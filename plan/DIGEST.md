# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A 5-day digest gap, now explained: the loop has been quota-gated dark since 2026-12-08T23:01, and three of its own night runs tried to write this file and silently failed to commit.** Since the last digest (`57aaa994`, 2026-12-06T19:19:53Z), cloud `march` shipped 10 commits across 5 runs in its first ~16h window (a field-research candidate, a trend snapshot, critique pass 30, a motion-stall refill row, and a full ideas-pillar content-gap drain — "The clip mod and the band-aid mod" plus 6 cross-links — closing #1114), then went completely quiet: the next 4 scheduled `march` runs (2026-12-08T23:01 through 2026-12-10T14:59, all logged `conclusion: success`) each skipped before the dispatcher ever ran, per their own "Quota gate" step — `seven_day utilization 0.83 is at or above NEXUS_QUOTA_MAX 0.80 (a scheduled run)`, cached reading resetting `2026-12-14T08:00:00Z`. That is the real cause of the `[loop] motion stalled` row this digest itself filed on 2026-12-08 — not a plan-shape or candidate-queue problem; both Held specs (`11.1`, `15.1`) being blocked on the unrelated `ACTIONS_PAT` issue is real but irrelevant to these 4 ticks, which never got far enough to check for ready work. Separately and worse: 3 scheduled `night` runs in the same window (2026-12-07, 2026-12-08, 2026-12-10) each completed cleanly — `is_error: false`, 41-73 turns, $0.82-$2.30 spent — but produced zero commits and left no visible reasoning (the action's `show_full_output` is off, so only the structured cost/turn JSON survives in the log, never the agent's own text). Both are filed fresh tonight as HIGH `plan/AUDIT.md` rows. Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (938 web + 167 content + 6 e2e-unit = 1111+ tests across all workspaces), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (99 records), `build` (clean), `size` (OK, largest page 144.2 KB vs. 175 KB budget) — plus `e2e` (1818/1818, 9.7m). `SMOKE_SAMPLE=full pnpm e2e` reran the identical 1818/1818 crawl clean (9.9m), a fourth reproduction of the still-unpromoted "nightly sample never wired" candidate. Of the seven content/data breadth scripts, six found nothing new; `stale-updated-at-check.mjs --write` filed one fresh row for the 2026-12-08 ideas article (`clip-mod-vs-band-aid-mod`, `updatedAt` already behind its real ship commit). Net: `plan/AUDIT.md`'s real open-findings count moved 195 → 204 (two fresh rows filed tonight, both loop-health). The regenerated derived manifests (missing the new article) were discarded locally per this skill's notes-only commit contract — a fourth instance of the open manifest-drift finding. Two tuning-adjacent candidates got fresh same-mechanism evidence; nothing new filed beyond the two AUDIT rows above (this is a loop-health incident, not a gate-tuning one — `NEXUS_QUOTA_MAX` is a repo variable, outside what a candidate or `/oversight` promotion touches).

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-06 19:19:53 | *(last digest committed, `57aaa994`)* | baseline |
| 19:49 → 20:06 | cloud `march` (scheduled) | **shipped** — plan: research, 1 field candidate (`afa4470d`) |
| 20:06 → 2026-12-07 01:42 | *(no scheduled fire logged)* | **quiet** — ~5.7h gap, no error signal |
| 01:42 → 02:12 | cloud `march` (scheduled) | **shipped** — data: trend snapshot 2026-W50 (`7abb3278`) |
| 02:12 → 10:55 | *(no scheduled fire logged)* | **quiet** — ~8.7h gap, no error signal |
| 10:55 → 11:05 | cloud `march` (scheduled) | **shipped** — critique pass 30: 2 findings (0 high, 1 medium, 1 low) (`944985ce`) |
| 11:05 → 23:54 | night (digest, scheduled) | **no-op, silent** — 64 turns, $1.98, `is_error: false`, no commit, no visible reason |
| 23:54 → 2026-12-08 00:19 | *(no scheduled fire logged)* | **quiet** — ~0.4h gap |
| 00:19 → 01:09 | cloud `march` (scheduled) | **shipped** — motion-stall refill (`a6dbde59`), content-gap row + issue #1114 (`4a46b2d0`, `e8d7247a`), ideas article "The clip mod and the band-aid mod" shipped + finding closed + 6 cross-link rows (`a60f8185`, `8d3688c1`), manifest regen (`5cde368c`) |
| 01:09 → 11:36 | *(no scheduled fire logged)* | **quiet** — ~10.5h gap |
| 11:36 → 11:57 | cloud `march` (scheduled) | **shipped** — critique pass 31: 1 finding (0 high, 1 medium, 0 low) (`7af272b6`) |
| 11:57 → 21:58 | night (digest, scheduled) | **no-op, silent** — 41 turns, $0.82, `is_error: false`, no commit, no visible reason |
| 21:58 → 23:01 | *(no scheduled fire logged)* | **quiet** — ~1h gap |
| 23:01 → 23:02 | cloud `march` (scheduled) | **no-op, quota-gated** — seven_day utilization 0.83 ≥ NEXUS_QUOTA_MAX 0.80 |
| 2026-12-09 09:25 → 09:27 | cloud `march` (scheduled) | **no-op, quota-gated** — same reason |
| 2026-12-10 00:33 → 00:34 | cloud `march` (scheduled) | **no-op, quota-gated** — same reason |
| 00:58 → 01:20 | night (digest, scheduled) | **no-op, silent** — 73 turns, $2.30, `is_error: false`, no commit, no visible reason |
| 14:59 → 15:00 | cloud `march` (scheduled) | **no-op, quota-gated** — same reason |
| 15:00 → 2026-12-11 03:39 | *(no scheduled fire logged)* | **quiet** — ~12.7h gap, no error signal |
| 03:39 → (now) | night (this tick) | in progress |

Since the last digest: **10 commits shipped** across 5 `march` runs (5 shipped, 0 clean no-ops, 0 failures, 0 reverts), then 4 further `march` runs skipped outright by the quota gate before dispatching anything; 3 `night` runs completed with no error but no commit either (silent no-ops, cost unaccounted for in any plan file until tonight); 0 local owner commits; 1 new GitHub issue opened (#1114), self-closed the same window on shipping its fix; 0 new needs-user-call issues this window (the 5 currently open — `#1112`, `#1103`, `#1100`, `#1092`, `#1068` — all predate it).

## Shipped

- `afa4470d` — plan: research — 1 field candidate.
- `7abb3278` — data: trend snapshot 2026-W50.
- `944985ce` — critique pass 30: 2 findings filed to `plan/CRITIQUE.md` Pending.
- `a6dbde59` — plan: refill — motion (the `[loop] motion stalled` AUDIT row, now root-caused below).
- `4a46b2d0` / `e8d7247a` — audit: content-gap row auto-filed by `content-gap-survey.mjs`; content dispatch opened issue #1114.
- `a60f8185` / `8d3688c1` / `5cde368c` — ideas content-gap drain: shipped `clip-mod-vs-band-aid-mod.mdx`, closed the `[7]` HOT PURSUIT finding (closes #1114), filed 6 fresh cross-link rows for the new article, regenerated manifests.
- `7af272b6` — critique pass 31: 1 finding filed to `plan/CRITIQUE.md` Pending.

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`), both Held on the same `ACTIONS_PAT` workflow-scope blocker; pulse.mjs reports **2 held** — correct tonight.
- audit: pulse.mjs reports **5 pending** (the `## Pending` section's 5 rows: `#1068`, `#1092`, `#1103`, the motion-stalled `[loop]` row, and tonight's fresh digest-cadence `[loop]` row); real count is **204** (`### [` headings minus `[x]`) — up from 195 last digest, +8 from the shipped window (1 motion row, 6 cross-links, 1 stale-`updatedAt`) and +1 tonight's own digest-cadence finding. Top score tier is `[5.4]`, 106 tied rows (stale-`updatedAt` cluster); next `[4.5]`, 72 tied rows (cross-link gaps); next `[4.0]`/`[3.6]`, a handful each (numeric-citation mismatches, misc).
- critique: 23 pending, last pass 3d ago (pass 31, `7af272b6`).
- candidates: 10 pending (**7 >21d**), oldest 39d ago — real oldest-*open* row is 32d (2026-11-09, the `pendingSection()` candidate); the reported "39d" is still the already-addressed `quota.mjs` row's filing date (known `pulse.mjs` miscount, reproduced again tonight, see Tuning proposals).
- data backlog: 0 pending (3 `[x]` rows not yet archived to Done — no actual open work).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`7af272b6`).
- quota: seven_day utilization unknown locally (no cached reading this run) — but `march.yml`'s own quota-gate logs across its last 4 runs read **0.83**, against a repo-set `NEXUS_QUOTA_MAX` of **0.80**, status `allowed_warning`, resetting **2026-12-14T08:00:00Z**. Every scheduled tick skips until then unless the cap is raised.
- motion: shipped 6 / baseline 16.25 (2026-W49 vs. 2026-W45..48, 1 so far in 2026-W50) · floor 8.13 · **stalled** — root-caused tonight to the quota gate above, not a plan/candidate starvation.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); waiting on a repo admin to confirm the PAT's `workflow` scope. Since 2026-11-21, now 20 days old — 6 days past its 14-day max_age (no `fallback` field set; already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 5 days old (9 days from its own 14-day max_age).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror).
- **oversight needed: quota ceiling is blocking every scheduled tick until 2026-12-14.** `march.yml`'s cached `seven_day` reading sits at 0.83 against the repo variable `NEXUS_QUOTA_MAX` = 0.80 (default is 0.90; this repo runs a lower, more conservative cap). Nothing ships on a scheduled tick — content, data, critique, triage, expand, or this digest — until that reading resets 2026-12-14T08:00:00Z, or the cap is raised. This is a repo-settings call, not something a candidate or `/oversight` promotion can touch. Filed as a HIGH `plan/AUDIT.md` row tonight (update to the existing `motion stalled` row).
- **oversight needed: three `night` (digest) runs went silent.** 2026-12-07, 2026-12-08, and 2026-12-10's scheduled digest ticks each ran 5-21 minutes, cost $0.82-$2.30, completed with `is_error: false`, and shipped nothing — with no visible reasoning in the log, because `show_full_output` is off for the action. Consider turning it on (or adding a transcript-capture step) so a future silent exit is diagnosable. Filed as a new HIGH `plan/AUDIT.md` row tonight.
- **oversight needed: candidate queue silting (7 pending >21d, oldest 39d)** — above the 5-row flag; the oldest-39d figure stays below the separate 45d flag either way it's read (the real oldest-*open* row is 32d).
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (`due`: 2 open specs at depth 2, aged valve not due; `sweep`: clean, no Held lines awaiting a veto/release decision).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-06` → none).
- motion stalled: shipped 6 / baseline 16.25 · 2026-W49 against 2026-W45..2026-W48 (1 so far in 2026-W50) — root-caused tonight to the quota gate above, not plan/candidate starvation.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker, and every other lever (critique drain, content-gap drain, candidate promotion) is quota-gated dark until 2026-12-14 regardless of plan shape. The one thing a human can do right now that the loop cannot: decide whether to wait out the quota reset or raise `NEXUS_QUOTA_MAX`. Once ticks resume, the freshest actionable finding is tonight's own `clip-mod-vs-band-aid-mod` stale-`updatedAt` row — a single-row bump inside the 106-row `[5.4]` cluster, still waiting on its cluster-drain candidate (score 5.6, proposed 2026-11-21, 20 days unpromoted) to land as a structural fix instead.

## Tuning proposals

No new candidate filed tonight — this window's findings are a loop-health incident (quota ceiling, silent digest exits), not a mistuned gate a candidate could fix; both are filed as HIGH `plan/AUDIT.md` rows instead and flagged above for `/oversight`. Two existing candidates got fresh same-mechanism evidence:
- `pulse.mjs`'s candidates "oldest" figure still sources from an already-addressed row's date (score 3.6, proposed 2026-12-06): second reproduction, "39d" reported vs. 32d real oldest-open.
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): fourth reproduction — tonight's gate-leg `pnpm e2e` and the nightly `=full` rerun both walked the identical 1818-URL set.

No other mistuned gate found.
