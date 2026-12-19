# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A slow ~22-hour window: one real content ship, one candidate auto-promoted to a spec awaiting its veto window, two single-row mechanical fixes — then the quota ceiling re-tripped and has held the loop dark for the last 5 scheduled ticks. Tonight's own breadth pass is fully green.** Since the last digest (`9c2d430b`, 2026-12-17T17:12:05Z), the loop shipped 9 commits across 4 real cloud `march` dispatches: a newsletter content-gap drain (issue `#1118` opened and closed in the same tick, "thock weekly — issue 17", `85bb7a78`/`afb656f1`), `/expand` pass 448 (1 candidate auto-promoted on age to spec 16 — "Group-buy lifecycle status index", `4050fc2b`, issue `#1119` opened for veto, **closes today, 2026-12-19**), and two single-row stale-`updatedAt` `[5.4]` fixes (`75-percent-default`, `68ae098f`/`aea11ffe`; `acoustic-spec-rise`, `757ce55a`/`76ab858c`). The 2026-12-18T13:36 tick that shipped the second of those fixes also tipped `seven_day utilization` from 0.79 to 0.81, crossing `NEXUS_QUOTA_MAX` 0.80 mid-tick — every scheduled `march` run since (5 in a row: 18:36, 22:36, 01:51, 07:24, 13:48, spanning ~19h so far) has quota-skipped on that same frozen 0.81 reading, which resets 2026-12-21T08:00:00Z (~40h out from this tick). Logged as the 6th update to the standing quota-ceiling `plan/AUDIT.md` row rather than a new finding. Separately, the 2026-12-18T16:23→16:34 `night` run completed cleanly (`is_error: false`, 78 turns, $1.75) but shipped no `digest:` commit — a 5th reproduction of the known "night ships nothing silently" AUDIT finding, breaking the one clean night the prior digest had observed; logged as that row's own next update. Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (167+6+938 tests across packages/apps), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (100 records), `build` (clean), `size` (OK, largest page 147.2 KB vs. 175 KB budget), `e2e` (1838/1838, 10.0m) — plus all seven content/data breadth scripts (`content-fact-audit`, `article-internal-consistency-check`, `group-buy-article-staleness-check`, `truncation-call-site-check`, `heading-semantics-coverage-check`, `itemlist-jsonld-parity-check`, `stale-updated-at-check`), every one filing nothing new (every mismatch already pending). The nightly `SMOKE_SAMPLE=full pnpm e2e` leg was not run as a separate pass — a fresh repo-wide grep confirms `SMOKE_SAMPLE` still has zero references anywhere outside this candidate's own filing text (11th reproduction of the still-unpromoted "never wired" candidate), so it would have been byte-identical to the gate-leg `pnpm e2e` already run (1838/1838). `plan/AUDIT.md`'s real open-findings count is **237** (down from 240 at the last digest — the two stale-`updatedAt` fixes above). Deploy is READY at HEAD (`76ab858c`); will reconfirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-17 17:12:05 | *(last digest committed, `9c2d430b`)* | baseline |
| 20:54 → 21:15 | cloud `march` (scheduled) | **shipped** — newsletter content-gap drain: opened + closed `#1118`, article `85bb7a78` |
| 21:59 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 2026-12-18 00:09 → 00:29 | cloud `march` (scheduled) | **shipped** — `/expand` pass 448: 1 candidate auto-promoted (aged) to spec 16, `#1119` opened for veto (`4050fc2b`) |
| 05:11 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 06:10 → 06:32 | cloud `march` (scheduled) | **shipped** — stale-`updatedAt` fix: `75-percent-default` (`68ae098f`/`aea11ffe`) |
| 12:34 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 13:36 → 13:53 | cloud `march` (scheduled) | **shipped** — stale-`updatedAt` fix: `acoustic-spec-rise` (`757ce55a`/`76ab858c`); own quota check crossed 0.80 by the tick's end |
| 16:23 → 16:34 | `night` (scheduled) | **no-op, silent** — completed clean (78 turns, $1.75), shipped no `digest:` commit (5th reproduction) |
| 18:36 → 18:37 | cloud `march` (scheduled) | no-op — quota-skip (`seven_day utilization 0.81 ≥ 0.80`) |
| 21:53 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 22:36 → 22:37 | cloud `march` (scheduled) | no-op — quota-skip |
| 2026-12-19 01:51 → 01:52 | cloud `march` (scheduled) | no-op — quota-skip |
| 05:00 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 07:24 → 07:25 | cloud `march` (scheduled) | no-op — quota-skip |
| 11:55 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 13:48 → 13:49 | cloud `march` (scheduled) | no-op — quota-skip |
| 15:30 → (now) | `night` (this tick) | in progress |

Since the last digest: **9 commits shipped** across 4 real `march` dispatches, 5 consecutive quota-skip no-op `march` ticks (~19h and counting), 6 clean `heartbeat`s, 1 silent `night` run (shipped nothing, 5th reproduction), 1 GitHub issue opened and closed in the same tick (`#1118`, loop content-dispatch housekeeping — not a user issue), 1 fresh veto-window issue (`#1119`, closes today), 0 new needs-user-call issues (the same 5 open ones — `#1112`, `#1103`, `#1100`, `#1092`, `#1068` — all predate this window, plus `#1108` the open veto-deadline loose end).

## Shipped

- `content: newsletter — "thock weekly — issue 17"` (`85bb7a78`) — newsletter content-gap drain, issue `#1118` opened and closed in the same tick.
- `expand: pass 448` (`4050fc2b`) — 1 candidate auto-promoted on age to spec 16 ("Group-buy lifecycle status index"), issue `#1119` opened for veto (closes 2026-12-19, today); no new candidates filed.
- `seo: bump stale updatedAt on 75-percent-default` + `audit: finding [5.4] addressed` (`68ae098f`/`aea11ffe`) — single-row mechanical fix, cluster-drain candidate (score 5.6) still unpromoted.
- `seo: bump stale updatedAt on acoustic-spec-rise` + `audit: finding [5.4] addressed` (`757ce55a`/`76ab858c`) — same shape, same unpromoted cluster-drain candidate.

## Queues now

- plan: 3 specs (`11`, `15`, `16`), 2 chunks left (`11.1`, `15.1`); pulse.mjs reports **2 held** — undercounts the real **3** Held lines (`plan/README.md` now carries `11.1`, `15.1`, and `16`'s freshly auto-promoted `- 16 · auto-promoted, veto until 2026-12-19...` line, which doesn't use the bold `**NN.k**` format pulse's regex matches — see Tuning proposals). `held-11.1` is 28d old (since 2026-11-21), 14 days past its 14-day max_age (escalated by the loop itself as `#1112`). `held-15.1` is 13d of 14, 1 day from its own max_age. `16` isn't a blocked Held in the same sense — it's a fresh auto-promotion awaiting its veto window (`#1119`, closes today) and not yet chunked.
- audit: pulse.mjs reports **6 pending** (the `## Pending` section's own count — the known undercount, see Tuning proposals); real count (headers minus `[x]`, across both the `## Pending` and `## Open findings` sections) is **237**, down from 240 at the last digest (the two stale-`updatedAt` fixes above).
- critique: 28 pending, last pass ~47h ago (pass 34, `57f2ed0d`) — unchanged; no new critique pass ran in this window.
- candidates: 9 pending (**7 >21d**), oldest 41d ago (pulse-reported; real oldest-open is 40d, 2026-11-09 — the two are within a day of each other tonight, not a reproduction of the known addressed-row-sourcing bug, since no addressed row currently sits in the Pending section with a stale date).
- data backlog: 0 pending (the same 3 rows under `## Pending` are already `[x]`-checked, not yet archived to Done — no actual open work).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`76ab858c`), reconfirmed via `pnpm deploy:check` this tick (before tonight's own commit).
- quota: `seven_day utilization 0.81` against `NEXUS_QUOTA_MAX 0.80` — frozen since the 2026-12-18T13:53:55Z tick that crossed it, resets 2026-12-21T08:00:00Z (~40h out). Every scheduled `march` tick since has quota-skipped on this identical reading (5 in a row). See Headline and the quota-ceiling AUDIT row's 6th update.
- motion: shipped 1 / baseline 11.25 (2026-W50 vs. 2026-W46..49, **4 so far in 2026-W51**) · floor 5.63 · **stalled** by design — W50's own completed-week figure is fixed and unaffected by this window's ships; the running W51 tally (4 so far) is unlikely to grow further until the quota reset above lands.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 28 days — 14 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 13 days (1 day from its own 14-day max_age).
- **veto window closes today**: `#1119` ("Auto-promoted: Group-buy lifecycle status index — close to veto") — spec 16 was auto-promoted 2026-12-18 by `/expand` pass 448 (score 6.0, 36 days old at promotion, filed 2026-11-12 via field research). Close the issue by 2026-12-19 to veto; left open, the loop builds it (not yet chunked).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror).
- loose end: `#1108` ("Auto-promoted: march.yml's crash-issue dedupe... close to veto") has sat open past its stated 2026-12-05 veto deadline, unchanged. The loop already built the referenced work (spec 15, chunk `15.1`, gated green) — it's now Held on the unrelated `ACTIONS_PAT` push block, not pending a veto decision — but the issue itself was never closed out to reflect that.
- **oversight needed: candidate queue silting (7 pending >21d, oldest 41d)** — above the 5-row flag.
- `Promote: aged` sweep: auto-promoted none, 1 awaiting (`#1119` for spec 16, veto until 2026-12-19 — today).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-17` → none).
- motion stalled: shipped 1 / baseline 11.25 · 2026-W50 against 2026-W46..2026-W49 (4 so far in 2026-W51) — the proximate cause this window is the quota ceiling (5 consecutive dark ticks), not plan/candidate starvation; see Queues now.
- secrets: 0 events; nothing to rotate.

## Today's intent

The loop is quota-dark: 5 consecutive scheduled `march` ticks have quota-skipped since 2026-12-18T18:36 (cached `seven_day utilization 0.81` against the 0.80 cap), and the cache resets 2026-12-21T08:00:00Z (~40h out) — per the 2026-12-14→15 precedent, the gate likely goes stale and fails open right around that reset, and the next tick after that dispatches for real. Both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker regardless of quota. When the loop resumes: no HOT PURSUIT content row and no HIGH critique finding are open right now, so the top mechanical pick is still a single-row stale-`updatedAt` `[5.4]` bump (106 open, the cluster-drain candidate at score 5.6 still unpromoted, 28 days) — unless `/oversight` promotes that candidate first, or closes/leaves `#1119` (spec 16's veto closes today) and triggers a `/plan-a-spec` chunking pass on spec 16 instead.

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to three existing entries, one not reproduced:
- Stale-`updatedAt` backlog has no cluster-drain path (score 5.6, proposed 2026-11-21): cluster now 106 open rows (down from 108 — two single-row fixes landed this window). Still unpromoted, 28 days.
- `pulse.mjs`'s `pendingSection()` AUDIT-header miss (score 4.0, proposed 2026-11-09): real open-findings count is 237 vs. the reported 6 — same mechanism, gap essentially unchanged from the last update. Still unpromoted, 40 days.
- `pulse.mjs`'s held-line counter only matches the bold human-authored format (score 3.2, proposed 2026-11-16): a fresh, clean reproduction — `plan/README.md` now carries 3 Held lines (`11.1`, `15.1`, and `16`'s machine-authored `- 16 · auto-promoted...` line), and tonight's `pulse.mjs` reports "2 held," missing exactly the one line that isn't bold. Still unpromoted, 33 days.
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): 11th reproduction — a fresh repo-wide grep for `SMOKE_SAMPLE` still returns zero hits outside this candidate's own filing text; the nightly leg would be byte-identical to tonight's gate-leg `pnpm e2e` (1838/1838 either way). Still unpromoted, 26 days.

Not reproduced tonight: the candidates "oldest" figure sourcing from an already-addressed row's date (score 3.6) — the Pending section currently holds no addressed row with a stale `- proposed:` date, so pulse's reported 41d and the real oldest-open 40d land within a day of each other. Noting for the record rather than claiming a reproduction.

No other mistuned gate found.
