# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A clean, fully productive window.** Since the last digest (`6a0828dc`, 2026-12-24T17:43:30Z), 9 commits shipped: a critique pass (36, 1 medium finding), two full content-gap drains (a deep-dives article on wireless keyboard latency and a news article on Razer's Reclusa Mini 65%, each opening a tracking issue and addressing its own finding same-day), an audit survey chain (newsletter cadence + stale-`updatedAt` rows auto-filed), and an expand pass (449) that found no new candidates but auto-promoted the oldest eligible one as a new Held spec — 17, "Recurring reader-questions column" — opening a 1-day veto window (`#1132`, until 2026-12-26). 5 scheduled `march` ticks ran, all clean; 3 `heartbeat` watchdogs stayed clean; zero crashes. `pulse.mjs --motion` reads `shipped 4 / baseline 9 · floor 4.5 · ok` (7 so far in 2026-W52, already well past this week's floor) — motion stays healthy. Tonight's own breadth pass: `pnpm verify` (all 9 legs green, run as sequential foreground calls) plus all 7 nightly-only checks — every one exited clean with zero *new* findings; the sizable stale-`updatedAt` and content-fact-mismatch backlogs are all already pending, not growing beyond today's own 2-row addition. `SMOKE_SAMPLE=full pnpm e2e` again matched the gate-leg's `pnpm e2e` exactly (1862/1862, 8.3m both) — the 13th reproduction of the still-unpromoted sampling-split candidate. Real open findings (`## Open findings` in `plan/AUDIT.md`) sits at **245**, up from 239 at the last digest (+6, almost entirely stale-`updatedAt` growth); the loop-queue `## Pending` count (7) is unchanged and matches `pulse.mjs`'s own figure exactly tonight. The two long-blocked Held chunks (`11.1`, `15.1`) remain stuck on the same `ACTIONS_PAT` push-permission issue, now 34 and 19 days old respectively — both already escalated as issues. The candidate queue keeps silting: 8 pending, 6 of them over 21 days old, oldest 47 days — past both oversight-alert thresholds again tonight. Deploy is READY at HEAD; will reconfirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-24 17:43 | *(last digest committed, `6a0828dc`)* | baseline |
| 21:48 → 22:09 | cloud `march` (+ retry) | shipped `critique: pass 36 — 1 finding (1 medium)` (`f83ae31f`) |
| 22:47 | cloud `heartbeat` | no-op watchdog, clean |
| 2026-12-25 02:07 → 02:36 | cloud `march` | shipped content-gap drain: new deep-dives article "Wireless keyboard latency, mechanism by mechanism" (`74f5a9a5`), opened `#1130` (`6b4c458a`), addressed same-day (`b8be4451`) |
| 05:51 | cloud `heartbeat` | no-op watchdog, clean |
| 09:50 → 10:18 | cloud `march` | shipped content-gap drain: new news article "Razer's Reclusa Mini 65%..." (`04f5c214`), opened `#1131` (`f8ef4b37`), addressed same-day (`5bd0cf04`) |
| 13:36 | cloud `heartbeat` | no-op watchdog, clean |
| 17:00 → 17:09 | cloud `march` | shipped audit survey chain — newsletter cadence + stale-`updatedAt` rows auto-filed (`bea9cea2`) + expand pass 449 — no new candidates, auto-promoted spec 17 (`38d3f3ba`) |
| 17:16 → (now) | `night` (this tick) | in progress |

Since the last digest: **9 commits shipped**, 5 clean `march` ticks (0 crashes), 3 clean `heartbeat` watchdogs, 0 prior `night` ticks. Two new tracking issues opened for content-gap refills (`#1130`, `#1131`); one new Held-lock issue opened for the fresh auto-promotion (`#1132`). No new needs-user-call issues — the same 6 (`#1068`, `#1092`, `#1100`, `#1103`, `#1112`, `#1128`) predate this window, unchanged.

## Shipped

- Critique pass 36 — 1 finding filed (1 medium) (`f83ae31f`).
- Content-gap drain — new deep-dives article "Wireless keyboard latency, mechanism by mechanism" (`74f5a9a5`), its own content-gap finding addressed same-day (`b8be4451`).
- Content-gap drain — new news article "Razer's Reclusa Mini 65% settles into a Hall-effect field that stopped being new" (`04f5c214`), its own content-gap finding addressed same-day (`5bd0cf04`).
- Audit survey chain — newsletter cadence + stale-`updatedAt` rows auto-filed (`bea9cea2`).
- Expand pass 449 — no new candidates; auto-promoted the oldest eligible one as new Held spec 17, "Recurring reader-questions column" (`38d3f3ba`), opening a 1-day veto window (`#1132`, until 2026-12-26).

## Queues now

- plan: 3 specs (`11`, `15`, `17`), 2 chunks left (`11.1`, `15.1`) — spec 17 isn't chunked yet, still inside its veto window. `pulse.mjs` reports **2 held**; real held is **3** (`11.1`, `15.1` bolded, plus 17's fresh unbolded auto-promoted line) — the known held-counter bold-only miss (score 3.2 candidate) reproduced again tonight (7th instance). `held-11.1` is 34d old (since 2026-11-21), 20 days past its 14-day max_age (escalated as `#1112`). `held-15.1` is 19d old (since 2026-12-06), 5 days past its own max_age (escalated as `#1128`). `held-17` is brand new today, veto until 2026-12-26, inside its 1-day window — not yet overdue.
- audit: `pulse.mjs` reports **7 pending** (matches the `## Pending` section's own count exactly — no gap visible tonight); real total open findings in `## Open findings` is **245**, up from 239 at the last digest (+6, driven by the stale-`updatedAt` cluster's own growth).
- critique: 31 pending, last pass ~19h ago (pass 36, `f83ae31f`, 1 medium finding added, none drained this window).
- candidates: 8 pending (**6 >21d**), oldest 47d ago (pulse-reported; real oldest-open is 2026-11-09, 46d — a one-day rounding gap, not the addressed-row-sourcing bug, since no `[x]` row sits in the Pending section right now).
- data backlog: 0 pending (the 3 rows under `## Pending` in `data/BACKLOG.md` are already `[x]`-checked, not yet archived to `## Done` — no actual open work; unchanged from prior digests).
- Support (fix-all): 0 open user issues · first response 64.5h mean (2 of 2 opened in 7d) · close 64.5h mean (2 closed in 7d) — unchanged from the last digest.
- deploy: READY at HEAD (`38d3f3ba`) before tonight's commit; will reconfirm after.
- quota: `seven_day utilization: unknown (no cached reading)` — unchanged from the last digest; not a blocker this window, every tick dispatched cleanly.
- motion: shipped 4 / baseline 9 (2026-W51 vs. 2026-W47..50) · floor 4.5 · **ok** — 7 so far in 2026-W52, already well past this week's floor.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 34 days — 20 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 19 days — 5 days past its own 14-day max_age (already escalated by the loop itself as `#1128`).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA, all predating this window and unchanged: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror), `#1128` (the `15.1` lock-overdue mirror).
- **oversight needed: candidate queue silting (6 pending >21d, oldest 47d)** — above the 5-row flag and past the 45-day oldest threshold.
- `Promote: aged` sweep (`promote.mjs sweep`): spec 17's fresh Held line (`#1132`) is still waiting out its 1-day veto window (until 2026-12-26) — 0 lines due for release/veto action right now.
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-24` → none).
- secrets: 0 events; nothing to rotate.

## Today's intent

Nothing is newly unblocked: `11.1` and `15.1` stay Held on the same `ACTIONS_PAT` blocker, both well past their own max_age and already escalated (`#1112`, `#1128`); the fresh `17` Held line is inside its 1-day veto window and resolves on its own by 2026-12-26 regardless. The top mechanical pick for `/iterate` is unchanged in shape from recent nights: any one of the 109 open, tied-score stale-`updatedAt` rows (e.g. the two fresh ones from today's content-gap ships) — a single frontmatter date bump each, through a full gate run apiece, until the cluster-drain candidate below is promoted.

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to three existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 6.1, proposed 2026-11-21): cluster holds at 111 rows (109 open, 2 `[x]`) — today's 2 new ones already landed via this window's own content-gap drain; tonight's `--write` pass filed zero further rows. Still unpromoted, 34 days.
- `pulse.mjs`'s held-line counter only matches the bold human-authored format (score 3.2, proposed 2026-11-16): reproduced again (7th instance) — spec 17's fresh unbolded auto-promoted line is invisible to `pulse.mjs`'s "2 held" count against a real 3. Still unpromoted, 39 days.
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): 13th reproduction — the gate-leg `pnpm e2e` (1862 passed, 8.3m) and the nightly `SMOKE_SAMPLE=full pnpm e2e` (1862 passed, 8.3m) again ran the identical canonical-URL set. Still unpromoted, 32 days.

No other mistuned gate found.
