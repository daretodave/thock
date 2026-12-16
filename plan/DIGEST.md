# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A quiet daytime window: one cloud `march` tick, one critique pass, everything else holding steady.** This is a second `/digest` tick on 2026-12-16 (cloud-dispatched), so the window is short — since the morning digest (`b9c61ada`, 2026-12-16T05:18:13Z) only ~15 hours have passed. In that window: a clean `heartbeat` (05:53), one real `march` dispatch (15:45→16:08) that ran critique pass 33 (`117f7a0a`, 1 medium finding about home vs. `/trends/tracker` disagreeing on whether Durock T1 is "falling" or "quietly steady"), and another clean `heartbeat` (17:06). No chunk, data, or content work shipped — both plan chunks stay Held on the same `ACTIONS_PAT` push-permission block as every prior digest this window, the data backlog is empty, and no content-gap hot-pursuit row is open. Tonight's breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (167+156+46+32+6+938 tests across packages/apps), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (100 records), `build` (clean), `size` (OK, largest page 147.2 KB vs. 175 KB budget), `e2e` (1826/1826, 7.0m) — plus the nightly `SMOKE_SAMPLE=full pnpm e2e` (1826/1826, 7.0m, a ninth reproduction of the still-unpromoted "nightly sample never wired" candidate, now at 23 days unpromoted, unchanged from this morning). All seven content/data breadth scripts ran clean or found only already-known findings: `content-fact-audit`, `article-internal-consistency-check`, `group-buy-article-staleness-check`, `truncation-call-site-check`, `heading-semantics-coverage-check`, and `itemlist-jsonld-parity-check` filed nothing new; `stale-updated-at-check` found only rows already pending in the 106-row cluster. `plan/AUDIT.md`'s real open-findings count stays at **220**, unchanged since this morning (nothing shipped to grow or shrink it). Regenerated manifest/search-index files carried only a `generatedAt` timestamp bump and were discarded locally. Deploy is READY at HEAD; will re-confirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-16 05:18:13 | *(morning digest committed, `b9c61ada`)* | baseline |
| 05:53 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 15:45 → 16:08 | cloud `march` (scheduled) | **shipped** — critique pass 33 (`117f7a0a`, 1 medium finding) |
| 17:06 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 19:58 → (now) | `night` (this tick) | in progress |

Since the morning digest: **1 commit shipped** (1 critique pass) across 1 real `march` dispatch, 0 no-op `march` ticks, 2 clean `heartbeat`s; 0 silent `night` runs; 0 local owner commits; 0 new GitHub issues opened or closed; 0 new needs-user-call issues (the same 5 open ones — `#1112`, `#1103`, `#1100`, `#1092`, `#1068` — all predate it, plus `#1108` the open veto-deadline loose end).

## Shipped

- `critique: pass 33 — 1 finding (0 high, 1 medium, 0 low)` (`117f7a0a`) — scripted UI walk (desktop) surfaced a comprehension mismatch: the home Trending strip and `/trends/tracker`'s own summary card disagree on whether the same switch (Durock T1, this week's snapshot) is "falling" (red, home) or "quietly steady" (neutral gray, Tracker's sleeper pick) with no explanation for the reader. Finding filed to `plan/CRITIQUE.md` Pending for the next `/iterate` pick.

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`); pulse.mjs reports **2 held** — correct tonight, both still blocked on the same `ACTIONS_PAT` push-permission root cause as every prior digest this window. `held-11.1` is 25d old (since 2026-11-21), 11 days past its 14-day max_age (escalated by the loop itself as `#1112`). `held-15.1` is 10d of 14, 4 days from its own max_age.
- audit: pulse.mjs reports **6 pending** (the `## Pending` section's own count, unchanged from this morning — the known undercount, see Tuning proposals); real count (headers minus `[x]`, across both the `## Pending` and `## Open findings` sections) is **220**, unchanged since this morning — no breadth check filed anything new, nothing closed since the last digest.
- critique: 25 pending (+1 from pass 33), last pass ~4h ago (pass 33, `117f7a0a`).
- candidates: 10 pending (**8 >21d**), oldest 45d ago (pulse-reported, one day further than this morning's "44d" within the same calendar date — a second-tick artifact of the date-math bug itself, see Tuning proposals) — real oldest-*open* row is still 37d (2026-11-09, the `pendingSection()` candidate).
- data backlog: 0 pending (all 3 rows under `## Pending` are already `[x]`-checked, not yet archived to Done — no actual open work).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`117f7a0a`), reconfirmed via `pnpm deploy:check` this tick.
- quota: unknown locally this run (`night.yml` doesn't restore the `.nexus/quota.json` cache in this environment). The freshest cloud reading, logged at the end of this afternoon's 15:45 `march` run: `seven_day utilization 0.42` against `NEXUS_QUOTA_MAX 0.80`, resetting 2026-12-21T08:00:00Z — up from the 0.35 gate-check reading at the start of that same run, and from `0.05` logged by this morning's 04:04 run. Rising steadily with ticks, nowhere near the 0.80 cap.
- motion: shipped 1 / baseline 11.25 (2026-W50 vs. 2026-W46..49, **1 so far in 2026-W51**) · floor 5.63 · **stalled** (unchanged from this morning — W50's completed-week figure doesn't move mid-week; tonight's critique pass doesn't count as a shipped motion unit).

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 25 days old — 11 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 10 days old (4 days from its own 14-day max_age).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged since this morning).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror).
- loose end: `#1108` ("Auto-promoted: march.yml's crash-issue dedupe... close to veto") has sat open past its stated 2026-12-05 veto deadline, unchanged since this morning. The loop already built the referenced work (spec 15, chunk `15.1`, gated green) — it's now Held on the unrelated `ACTIONS_PAT` push block, not pending a veto decision — but the issue itself was never closed out to reflect that.
- **oversight needed: candidate queue silting (8 pending >21d, oldest 45d)** — above the 5-row flag; the oldest-45d figure stays below the separate 45d-*exceeds* flag either way it's read (the real oldest-*open* row is 37d).
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (`sweep`: clean, no Held lines awaiting a veto/release decision).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-16` → none).
- motion stalled: shipped 1 / baseline 11.25 · 2026-W50 against 2026-W46..2026-W49 (1 so far in 2026-W51) — W50's completed-week figure, unchanged by design; not plan/candidate starvation, see Queues now.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker, and no content-gap hot-pursuit row is open. The next `march` dispatch's most likely pick is an `/iterate` drain of the critique queue's freshest finding (pass 33's home-vs-tracker Trending/sleeper mismatch, filed tonight) or the AUDIT queue's top tier — still the 106-row `[5.4]` stale-`updatedAt` cluster, waiting on its cluster-drain candidate (score 5.6, proposed 2026-11-21, now 25 days unpromoted) to land as a structural fix instead of another single-row bump.

## Tuning proposals

No new candidate filed tonight — this window's only breadth activity was a clean critique pass and all-green checks, not a newly mistuned gate. Two existing `plan/CANDIDATES.md` entries got fresh same-mechanism evidence from this (second) tick today:
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): ninth reproduction — this tick's gate-leg `pnpm e2e` and the nightly `=full` rerun both walked the identical 1826-URL set, unchanged since this morning.
- `pulse.mjs`'s candidates "oldest" figure still sources from an already-addressed row's date (score 3.6, proposed 2026-12-06): seventh reproduction — "45d" reported this tick vs. "44d" this morning (same calendar date, a second-tick artifact), vs. 37d real oldest-open.

No other mistuned gate found.
