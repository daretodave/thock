# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A fully productive window, and the crash pattern from two nights ago has not recurred.** Since the last digest (`b8de8370`, 2026-12-23T17:58:23Z), 8 scheduled `march` ticks ran — all clean, zero `api_error_status: 403` crashes — and 3 `heartbeat` watchdogs stayed clean throughout. Real shipped work: spec 16 ("Group-buy lifecycle status index") went from chunked to fully shipped and closed across both its chunks (16.1, 16.2); a critique pass (35) filed 2 medium findings; a content-gap drain shipped a new ideas-pillar article, "Spring ping: what's actually ringing, and the smallest fix that works," and addressed its own finding same-day; a research pass re-evidenced 2 field candidates. `pulse.mjs --motion` now reads `shipped 4 / baseline 9 · floor 4.5 · ok` (5 so far in 2026-W52, already past this week's floor) — the motion-stalled condition flagged across the last several digests has broken. Tonight's own breadth pass: `pnpm verify` (all 9 legs green, run as sequential foreground calls) plus all 7 nightly-only checks — only `stale-updated-at-check.mjs --write` filed anything new (1 row, `spring-ping-cause-and-fix`, staled by its own same-day follow-up commit), and `SMOKE_SAMPLE=full pnpm e2e` passed clean at 1850/1850 in 7.0m. Real open-findings count (`## Pending` + `## Open findings` in `plan/AUDIT.md`) is **239**, up from 238 at the last digest. Deploy is READY at HEAD; will reconfirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-23 17:58 | *(last digest committed, `b8de8370`)* | baseline |
| 20:25 → 20:29 | cloud `march` | no-op, clean |
| 20:29 → 20:43 | cloud `march` (retry) | shipped `plan: veto sweep — released 16` (`5d9e1b21`) |
| 20:42 → 21:05 | cloud `march` (chain) | shipped `critique: pass 35 — 2 findings (0 high, 2 medium, 0 low)` (`c2dab10a`) |
| 21:05 → 21:09 | cloud `march` (chain) | shipped `plan: chunk spec 16` (`611f23a5`) |
| 22:51 | cloud `heartbeat` | no-op watchdog, clean |
| 2026-12-24 01:07 → 01:55 | cloud `march` | shipped spec 16.1 — group-buy lifecycle status index (`5d9c43fb`, closed, settled) |
| 01:55 → 02:35 | cloud `march` (chain) | shipped spec 16.2 — cross-link /group-buys ↔ /group-buys/lifecycle (`a3aa6552`, closed, settled) |
| 05:56 | cloud `heartbeat` | no-op watchdog, clean |
| 08:15 → 08:27 | cloud `march` | shipped content-gap row auto-fill + opened `#1129` (deep-dives pillar refill) |
| 13:43 | cloud `heartbeat` | no-op watchdog, clean |
| 16:06 → 16:45 | cloud `march` | shipped research re-evidence (`13349785`) + ideas article "Spring ping..." (`01a6d69b`) + content-gap addressed (`2e1e9d6c`) |
| 17:22 → (now) | `night` (this tick) | in progress |

Since the last digest: **14 commits shipped**, 8 clean/productive `march` ticks (0 crashes — the 2026-12-20→23 API-403 pattern has not recurred), 3 clean `heartbeat` watchdogs, 0 prior `night` ticks. No new needs-user-call issues opened in the window — the same 6 (`#1068`, `#1092`, `#1100`, `#1103`, `#1112`, `#1128`) predate it; one new non-needs-user tracking issue opened for the content-gap refill (`#1129`).

## Shipped

- Spec 16 ("Group-buy lifecycle status index") — fully shipped and closed: chunk 16.1 (`5d9c43fb`) and chunk 16.2 (`a3aa6552`), both closed and settled. The spec table is down to 2 remaining specs (`11`, `15`), both still Held.
- Critique pass 35 — 2 findings filed (0 high, 2 medium, 0 low) (`c2dab10a`).
- Content-gap drain — new ideas-pillar article "Spring ping: what's actually ringing, and the smallest fix that works" (`01a6d69b`), its own content-gap finding addressed same-day (`2e1e9d6c`).
- Plan research — 2 field candidates re-evidenced (`13349785`).

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`), pulse.mjs reports **2 held** — correct against the real 2 right now (spec 16's unbolded auto-promoted Held line cleared on shipping, so the known bold-format undercount isn't live tonight). `held-11.1` is 33d old (since 2026-11-21), 19 days past its 14-day max_age (already escalated as `#1112`). `held-15.1` is 18d old (since 2026-12-06), 4 days past its own max_age (already escalated as `#1128`).
- audit: pulse.mjs reports **7 pending** (matches the `## Pending` section's own count exactly — the pendingSection()-vs-real-total gap is still real, just not visible in this particular number); real total open findings across `## Pending` + `## Open findings` is **239**, up from 238 at the last digest (this tick's one new row, the `spring-ping-cause-and-fix` stale-`updatedAt` finding).
- critique: 30 pending, last pass ~21h ago (pass 35, `c2dab10a`, 2 medium findings added, none drained this window).
- candidates: 9 pending (**7 >21d**), oldest 46d ago (pulse-reported; real oldest-open is 2026-11-09, 45d — a one-day rounding gap, not the addressed-row-sourcing bug, since no `[x]` row sits in the Pending section right now).
- data backlog: 0 pending (the 3 rows under `## Pending` in `data/BACKLOG.md` are already `[x]`-checked, not yet archived to `## Done` — no actual open work; unchanged from prior digests).
- Support (fix-all): 0 open user issues · first response 64.5h mean (2 of 2 opened in 7d) · close 64.5h mean (2 closed in 7d) — the 2 open issues counted at the last digest both closed in this window.
- deploy: READY at HEAD (`2e1e9d6c`) before tonight's commit; will reconfirm after.
- quota: `seven_day utilization: unknown (no cached reading)` — unchanged from the last digest; not a blocker this window, since every tick dispatched cleanly with no quota-skip logged.
- motion: shipped 4 / baseline 9 (2026-W51 vs. 2026-W47..50) · floor 4.5 · **ok** — 5 so far in 2026-W52, already past this week's floor. The motion-stalled condition flagged across the last several digests has broken.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 33 days — 19 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 18 days — 4 days past its own 14-day max_age (already escalated by the loop itself as `#1128`).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA, all predating this window and unchanged: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror), `#1128` (the `15.1` lock-overdue mirror).
- **oversight needed: candidate queue silting (7 pending >21d, oldest 46d)** — above the 5-row flag and past the 45-day oldest threshold.
- `Promote: aged` sweep (`promote.mjs sweep`): clean — 0 Held lines due for release/veto action right now.
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-23` → none).
- secrets: 0 events; nothing to rotate.

## Today's intent

Nothing is mechanically ready to build right now: both `11.1` and `15.1` stay Held on the same `ACTIONS_PAT` blocker, both now well past their own max_age and already escalated as issues (`#1112`, `#1128`) — an owner decision, not something this loop can resolve itself. The top mechanical pick for `/iterate` is unchanged in shape from recent nights: any one of the 107 tied `[5.4]` stale-`updatedAt` rows (e.g. tonight's own fresh `spring-ping-cause-and-fix` row) — a single frontmatter date bump each, through a full gate run apiece, until the cluster-drain candidate below is promoted.

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to four existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 5.6, proposed 2026-11-21): cluster grew to 109 rows (107 open, 2 `[x]`), up from 108 — tonight's one new filing. Still unpromoted, 33 days.
- `pulse.mjs`'s `pendingSection()` AUDIT-header miss (score 4.0, proposed 2026-11-09): real open-findings count is 239 vs. the `## Pending`-only reported 7 (34x off). Still unpromoted, 45 days.
- `pulse.mjs`'s held-line counter only matches the bold human-authored format (score 3.2, proposed 2026-11-16): does not reproduce tonight — spec 16's unbolded auto-promoted line cleared on shipping, so the real held count (2) matches pulse's reported 2 right now. Noted for continuity; the next auto-promotion will still hit the same miss. Still unpromoted, 38 days.
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): 12th reproduction — the gate-leg `pnpm e2e` (1850 passed, 6.9m) and the nightly `SMOKE_SAMPLE=full pnpm e2e` (1850 passed, 7.0m) again ran the identical canonical-URL set. Still unpromoted, 31 days.

No other mistuned gate found.
