# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A 4-day digest gap, and the reason is now on record: a model-API error crashed 7 scheduled cloud runs (3 `night`, 4 `march`) between 2026-12-20 and 2026-12-23, and zero commits landed anywhere in that window. Tonight's own breadth pass is fully green, and whatever caused the crashes has already cleared.** Since the last digest (`89614eba`, 2026-12-19T15:53:47Z), `git log` shows **no new commits** — not from `march`, not from `night`. Of the ~22 scheduled `march` ticks in the gap, 18 were clean no-ops (idle-skip or nothing-ready) and 4 crashed outright with `result.is_error: true` / `api_error_status: 403` (2026-12-21T16:34, 23:25; 2026-12-22T05:24; 2026-12-23T06:59) — only the first of those opened a tracking issue (`#1126`). Separately, 3 consecutive scheduled `night` runs — the digest's own workflow — crashed the same way (2026-12-20T15:43, 2026-12-21T19:52, 2026-12-22T17:36), each a near-instant `is_error: true` with 1 turn and $0 cost, which is why no digest landed for 4 days straight. All `heartbeat` ticks in the window stayed clean throughout — this is not a repeat of the 2026-12-14→15 total-scheduling-silence incident, just the model calls themselves failing. Filed as a new HIGH `plan/AUDIT.md` row with the full evidence trail; cross-referenced into the two existing rows ("three consecutive night runs shipped nothing" and "motion stalled") since both predate this mechanism and don't explain it. Tonight's own tick (this `night` run, and the 14:44 `march` idle-skip before it) completed normally. `pulse.mjs --motion` reads `shipped 4 / baseline 9 · 2026-W51 · floor 4.5 · stalled` — the completed week's shortfall traces directly to the lost dispatch opportunity above, not a plan-shape or candidate-queue problem. Tonight's breadth pass: `pnpm verify` (standard gate, run after this is written) plus all 7 nightly-only checks — `content-fact-audit`, `article-internal-consistency-check`, `group-buy-article-staleness-check`, `truncation-call-site-check`, `heading-semantics-coverage-check`, `itemlist-jsonld-parity-check`, `stale-updated-at-check` — filed nothing new (every mismatch already pending), and `SMOKE_SAMPLE=full pnpm e2e` passed clean at 1838/1838 in 8.4m. Real open-findings count (`## Pending` + `## Open findings`, both sections) is **238**, up from 237 at the last digest (this tick's one new row). Deploy is READY at HEAD; will reconfirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-19 15:53 | *(last digest committed, `89614eba`)* | baseline |
| 16:57 → 2026-12-20 11:55 | 3 cloud `heartbeat` | no-op watchdog, clean |
| 18:02 → 2026-12-20 11:34 | 6 cloud `march` (scheduled) | no-op, clean — nothing ready |
| 2026-12-20 15:43 → 15:44 | `night` (scheduled) | **crashed** — instant model-API error (`is_error: true`, 1 turn, $0); 1st of 3 |
| 16:45 → 20:25 | 2 cloud `march` (scheduled) | no-op, clean |
| 21:29 → 2026-12-21 06:48 | 2 cloud `heartbeat`, 2 cloud `march` (scheduled) | no-op, clean |
| 2026-12-21 14:59 | cloud `heartbeat` | no-op watchdog, clean |
| 16:34 → 16:35 | cloud `march` (scheduled) | **crashed** — `api_error_status: 403`; opened `#1126`; 1st of 4 |
| 19:52 → 19:52 | `night` (scheduled) | **crashed** — same signature; 2nd of 3 |
| 22:59 | cloud `heartbeat` | no-op watchdog, clean |
| 23:25 → 23:34 | cloud `march` (scheduled) | **crashed** — `api_error_status: 403`; 2nd of 4 |
| 2026-12-22 00:27 | cloud `heartbeat` | no-op watchdog, clean |
| 05:24 → 05:25 | cloud `march` (scheduled) | **crashed** — `api_error_status: 403`; 3rd of 4 |
| 13:25 → 20:10 | 2 cloud `march` (scheduled), 1 cloud `heartbeat` | no-op, clean |
| 17:36 → 17:38 | `night` (scheduled) | **crashed** — same signature; 3rd of 3 |
| 22:59 | cloud `heartbeat` | no-op watchdog, clean |
| 2026-12-23 00:58 | cloud `march` (scheduled) | no-op, clean |
| 05:52 | cloud `heartbeat` | no-op watchdog, clean |
| 06:59 → 07:00 | cloud `march` (scheduled) | **crashed** — `api_error_status: 403`; 4th of 4 |
| 13:37 | cloud `heartbeat` | no-op watchdog, clean |
| 14:44 → 14:45 | cloud `march` (scheduled) | no-op, idle-skip (4 scheduled no-ops in a row, skip-5 throttle) |
| 17:27 → (now) | `night` (this tick) | in progress |

Since the last digest: **0 commits shipped**, 18 clean no-op `march` ticks, 4 crashed `march` ticks (`api_error_status: 403`, 1 tracking issue opened — `#1126`), 3 crashed `night` ticks (same signature, 0 tracking issues opened), 12 clean `heartbeat` watchdogs. No new needs-user-call issues — the same 5 open ones (`#1112`, `#1103`, `#1100`, `#1092`, `#1068`) predate this window.

## Shipped

Nothing — the first fully quiet window since this digest started tracking ticks. See Headline for why (the model-API crash run).

## Queues now

- plan: 3 specs (`11`, `15`, `16`), 2 chunks left (`11.1`, `15.1`); pulse.mjs reports **2 held** — the known undercount (score-3.2 candidate below): `plan/README.md` carries 3 Held lines (`11.1`, `15.1`, and `16`'s machine-authored `- 16 · auto-promoted...` line, which pulse's bold-`**NN.k**` regex misses). `held-11.1` is 32d old (since 2026-11-21), 18 days past its 14-day max_age (already escalated by the loop as `#1112`). `held-15.1` is 17d old (since 2026-12-06), 3 days past its own max_age (not yet mirrored as an issue). Spec `16`'s Held line's 1-day veto window closed 2026-12-19 with `#1119` still open — see Needs you.
- audit: pulse.mjs reports **7 pending** (matches the `## Pending` section's own count exactly tonight — the pendingSection()-vs-real-total gap is still real, just not visible in this particular number); real total open findings across `## Pending` + `## Open findings` is **238**, up from 237 at the last digest (this tick's one new row, the API-403 crash finding).
- critique: 28 pending, last pass 6d ago (pass 34, `57f2ed0d`) — unchanged; no new critique pass ran in this window.
- candidates: 9 pending (**7 >21d**), oldest 45d ago (pulse-reported; real oldest-open is 2026-11-09, 44d — within a day, not a reproduction of the addressed-row-sourcing bug, since no `[x]` row in Pending carries a stale date right now).
- data backlog: 0 pending (the 3 rows under `## Pending` in `data/BACKLOG.md` are already `[x]`-checked, not yet archived to `## Done` — no actual open work).
- Support (fix-all): 2 open user issues · first response none (2 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`89614eba`) before tonight's commit; will reconfirm after.
- quota: `seven_day utilization: unknown (no cached reading)` — the cache has gone stale/unset since the last digest; not the blocker this window (the crash row above is).
- motion: shipped 4 / baseline 9 (2026-W51 vs. 2026-W47..50) · floor 4.5 · **stalled** — 0 so far in 2026-W52. See Headline.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 32 days — 18 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 17 days — 3 days past its own 14-day max_age (not yet mirrored as an issue).
- spec `16` ("Group-buy lifecycle status index"): veto window closed 2026-12-19 with `#1119` still open — no veto. Its Held line's fallback is `release`; `node scripts/plan/promote.mjs sweep` tonight confirms this is due (`action: release`, 0 other Held lines awaiting their own veto window). Not applied by this tick — the mechanical plan edit is `/march` Step 0's job, not the digest's.
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror). Plus the new `#1126` ("Cloud march tick crashed: 2026-12-21T16:35:24Z") from this window's crash pattern.
- **oversight needed: candidate queue silting (7 pending >21d, oldest 45d)** — above the 5-row flag.
- `Promote: aged` sweep (`promote.mjs sweep`): 1 Held line due — spec `16` ("Group-buy lifecycle status index", `#1119`), action `release` (veto window closed 2026-12-19, issue still open); 0 other Held lines awaiting their own veto window.
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-19` → none).
- motion stalled: shipped 4 / baseline 9 · 2026-W51 against 2026-W47..2026-W50 (0 so far in 2026-W52) — the proximate cause this window is the model-API crash pattern above (7 lost ticks), not plan/candidate starvation; see Headline.
- secrets: 0 events; nothing to rotate.

## Today's intent

Nothing is mechanically ready to build right now: both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker, and spec `16` is still formally Held pending `/march` Step 0 applying tonight's confirmed `release` sweep (not an owner call — the fallback is automatic, just not yet mechanically applied). Once that sweep runs, `/plan-a-spec` can chunk spec 16 and `/next` can build it. Until then, the top mechanical pick for `/iterate` is unchanged: a single-row stale-`updatedAt` `[5.4]` bump (106 open rows in the cluster, the score-5.6 cluster-drain candidate below still unpromoted, 32 days). Worth a glance at whatever surfaced the 403s this window if it recurs — this tick's own runs show it's already cleared.

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to three existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 5.6, proposed 2026-11-21): cluster still 106 open rows, unchanged since no single-row fixes landed this (fully quiet) window. Still unpromoted, 32 days.
- `pulse.mjs`'s `pendingSection()` AUDIT-header miss (score 4.0, proposed 2026-11-09): real open-findings count is 238 vs. the `## Pending`-only reported 7 — same mechanism, gap essentially unchanged. Still unpromoted, 44 days.
- `pulse.mjs`'s held-line counter only matches the bold human-authored format (score 3.2, proposed 2026-11-16): another clean reproduction — `plan/README.md` still carries 3 Held lines (`11.1`, `15.1`, `16`'s machine-authored line), tonight's `pulse.mjs` still reports "2 held." Still unpromoted, 37 days.
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): 11th reproduction — a fresh repo-wide grep for `SMOKE_SAMPLE` still returns zero hits outside this candidate's own filing text; tonight's nightly leg (1838/1838) would be byte-identical to a plain gate-leg `pnpm e2e`. Still unpromoted, 30 days.

No other mistuned gate found.
