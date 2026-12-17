# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A productive ~20-hour window: a field-research pass, two full content-gap drains, and a critique pass — plus tonight's breadth pass green across the board.** Since the last digest (`6170862c`, 2026-12-16T20:24:56Z), the loop shipped 9 commits across 4 real cloud `march` dispatches: a field-research pass (`3584dba5`, 3 re-evidence entries added to 3 already-pending candidates — customs/duty shifts, switch-comparison force-curve tools, magnetic adjustable-actuation switches — no new candidates filed), a full news-pillar content-gap drain (issue `#1116` opened and closed in the same tick, article "2026's group-buy calendar closed on September 22. It hasn't reopened.", `c5a33101`/`1303d44d`), a full trends-pillar content-gap drain the same way (`#1117`, "Cherry's Illuma and Emerald Reef cleared the hype bar. The adoption bar hasn't moved.", `e2527878`/`60480731`, with a newsletter-cadence row auto-filed alongside it, `ea51ddb6`), and critique pass 34 (`57f2ed0d`, 3 findings — 0 high, 2 medium, 1 low). Three clean `heartbeat` watchdogs, zero silent `night` runs, zero no-op `march` ticks. Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (167+156+46+32+6+938 tests across packages/apps), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (100 records), `build` (clean), `size` (OK, largest page still 147.2 KB vs. 175 KB budget), `e2e` (1834/1834, 7.8m) — plus the nightly `SMOKE_SAMPLE=full pnpm e2e` (1834/1834, 7.8m, a tenth reproduction of the still-unpromoted "nightly sample never wired" candidate, now 24 days unpromoted). All seven content/data breadth scripts ran: `content-fact-audit`, `article-internal-consistency-check`, `group-buy-article-staleness-check`, `truncation-call-site-check`, `heading-semantics-coverage-check`, and `itemlist-jsonld-parity-check` filed nothing new (every mismatch found was already pending); `stale-updated-at-check` filed 2 fresh rows for tonight's own two freshly-shipped articles (their `updatedAt` went stale the moment the cross-link survey touched their bodies). `plan/AUDIT.md`'s real open-findings count is now **240** (up from 220 at the last digest — two content-ship windows' worth of cross-link + stale-`updatedAt` accrual, ordinary operation, not drift). One small hygiene gap noticed in passing, zero production impact: neither of tonight's two content ships (`c5a33101`, `e2527878`) was followed by the usual `chore: regenerate manifests for new article` commit the prior content ship (`239f05d4`) got — `apps/web`'s own `prebuild` step regenerates `manifest.generated.json`/`index.generated.json` fresh before every `next build` regardless, so Vercel's own build (and tonight's gate `pnpm build`) already serve both articles correctly; only the *committed* copies of those generated files are stale. Not a gate finding, not fixed here (the digest commit is notes-only) — discarded locally after tonight's build regenerated them, same as every prior digest. Deploy is READY at HEAD (`57f2ed0d`); will reconfirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-16 20:24:56 | *(last digest committed, `6170862c`)* | baseline |
| 22:52 → 23:11 | cloud `march` (scheduled) | **shipped** — field-research pass, 3 new candidates (`3584dba5`) |
| 23:58 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 2026-12-17 02:58 → 03:31 | cloud `march` (scheduled) | **shipped** — news content-gap drain: opened + closed `#1116` (`d0d1b616`/`1303d44d`), article `c5a33101` |
| 05:43 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 09:29 → 09:57 | cloud `march` (scheduled) | **shipped** — newsletter-gap row filed (`ea51ddb6`), trends content-gap drain: opened + closed `#1117` (`06638885`/`60480731`), article `e2527878` |
| 12:54 | cloud `heartbeat` (scheduled) | no-op watchdog, clean |
| 16:14 → 16:24 | cloud `march` (scheduled) | **shipped** — critique pass 34, 3 findings (`57f2ed0d`) |
| 16:44 → (now) | `night` (this tick) | in progress |

Since the last digest: **9 commits shipped** across 4 real `march` dispatches, 0 no-op `march` ticks, 3 clean `heartbeat`s, 0 silent `night` runs, 2 GitHub issues opened and closed in the same tick each (`#1116`, `#1117`, both loop content-dispatch housekeeping — not user issues), 0 new needs-user-call issues (the same 5 open ones — `#1112`, `#1103`, `#1100`, `#1092`, `#1068` — all predate this window, plus `#1108` the open veto-deadline loose end).

## Shipped

- `plan: research — 3 field candidates` (`3584dba5`) — field-research pass added 3 re-evidence entries to already-pending `plan/CANDIDATES.md` rows (customs/duty shifts affecting group-buy landed cost, switch-comparison tools standardizing on force-curve charts, magnetic switches with adjustable actuation); no new candidates filed, each `+0` score.
- `content: news — "2026's group-buy calendar closed on September 22. It hasn't reopened."` (`c5a33101`) — news-pillar content-gap drain, issue `#1116` opened and closed in the same tick.
- `content: trends — "Cherry's Illuma and Emerald Reef cleared the hype bar. The adoption bar hasn't moved."` (`e2527878`) — trends-pillar content-gap drain, issue `#1117` opened and closed in the same tick.
- `critique: pass 34 — 3 findings (0 high, 2 medium, 1 low)` (`57f2ed0d`) — fresh fresh-eyes pass; 3 new findings filed to `plan/CRITIQUE.md` Pending for the next `/iterate` pick.

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`); pulse.mjs reports **2 held** — correct tonight, both still blocked on the same `ACTIONS_PAT` push-permission root cause as every prior digest this window. `held-11.1` is 26d old (since 2026-11-21), 12 days past its 14-day max_age (escalated by the loop itself as `#1112`). `held-15.1` is 11d of 14, 3 days from its own max_age.
- audit: pulse.mjs reports **6 pending** (the `## Pending` section's own count — the known undercount, see Tuning proposals); real count (headers minus `[x]`, across both the `## Pending` and `## Open findings` sections) is **240**, up from 220 at the last digest — two content-ship windows' worth of cross-link + stale-`updatedAt` accrual.
- critique: 28 pending (+3 from pass 34), last pass ~1h ago (pass 34, `57f2ed0d`).
- candidates: 10 pending (**8 >21d**), oldest 46d ago (pulse-reported — the known date-math bug, see Tuning proposals; this is the first reproduction where the reported figure actually crosses the 45d silting-alert threshold while the real figure doesn't) — real oldest-*open* row is still 38d (2026-11-09, the `pendingSection()` candidate).
- data backlog: 0 pending (all 3 rows under `## Pending` are already `[x]`-checked, not yet archived to Done — no actual open work).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`57f2ed0d`), reconfirmed via `pnpm deploy:check` this tick (before tonight's own commit).
- quota: freshest cloud reading, logged at the end of this afternoon's 16:14 `march` run: `seven_day utilization 0.61` against `NEXUS_QUOTA_MAX 0.80`, resetting 2026-12-21T08:00:00Z — up from the 0.51 gate-check reading at the start of that same run. Rising steadily with ticks, nowhere near the 0.80 cap.
- motion: shipped 1 / baseline 11.25 (2026-W50 vs. 2026-W46..49, **3 so far in 2026-W51**) · floor 5.63 · **stalled** by design — the `stalled` verdict reads W50's own completed-week figure (1, fixed), which tonight's `content:` ships (this window's news and trends articles) don't retroactively change; they do count toward the running W51 tally shown alongside it (3 so far), which only resolves `ok`/`stalled` once that week closes.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 26 days old — 12 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 11 days old (3 days from its own 14-day max_age).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open, unchanged).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror).
- loose end: `#1108` ("Auto-promoted: march.yml's crash-issue dedupe... close to veto") has sat open past its stated 2026-12-05 veto deadline, unchanged. The loop already built the referenced work (spec 15, chunk `15.1`, gated green) — it's now Held on the unrelated `ACTIONS_PAT` push block, not pending a veto decision — but the issue itself was never closed out to reflect that.
- **oversight needed: candidate queue silting (8 pending >21d, oldest 46d)** — above the 5-row flag; note the oldest-46d figure is the known pulse date-math artifact (see Queues now and Tuning proposals) — the real oldest-*open* row is 38d, which does not independently exceed the separate 45d-*exceeds* flag, but the 5-row `>21d` count trips the alert regardless of which oldest figure is used.
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (`sweep`: clean, no Held lines awaiting a veto/release decision).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-16` → none).
- motion stalled: shipped 1 / baseline 11.25 · 2026-W50 against 2026-W46..2026-W49 (3 so far in 2026-W51, including tonight's two `content:` ships) — W50's completed-week figure, unchanged by design; not plan/candidate starvation, see Queues now.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker. The two content-gap hot-pursuit rows that were open at the last digest are both drained now, so the next `march` dispatch's most likely pick is either the freshly-filed newsletter-cadence row (score 4.0, issue 017 due, ready via `/ship-content`) or an `/iterate` drain of the critique queue's freshest finding (pass 34's 2 medium + 1 low findings) against the AUDIT queue's top tier — still the stale-`updatedAt` cluster (now 108 rows at `[5.4]`), waiting on its cluster-drain candidate (score 5.6, proposed 2026-11-21, now 26 days unpromoted) to land as a structural fix instead of another single-row bump.

## Tuning proposals

No new candidate filed tonight — every mistuned-gate signal this window reproduces a mechanism already tracked in `plan/CANDIDATES.md`. Fresh evidence added to four existing entries:
- Stale-`updatedAt` backlog has no cluster-drain path (score 5.6, proposed 2026-11-21): cluster grew to 108 rows (from 106) off tonight's own breadth pass filing 2 more for this window's fresh content ships. Still unpromoted, 26 days.
- `pulse.mjs`'s `pendingSection()` AUDIT-header miss (score 4.0, proposed 2026-11-09): real count now 240 vs. the reported 6 — gap driven by two content-ship windows since the last update. Still unpromoted, 38 days.
- `pulse.mjs`'s candidates "oldest" figure sources from an already-addressed row's date (score 3.6, proposed 2026-12-06): eighth reproduction, and the first where the reported figure (46d) actually crosses the digest's own 45d silting-alert threshold while the real figure (38d) doesn't — the false-positive case this row's `impact` line predicted at filing has now happened.
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): tenth reproduction — gate-leg and nightly `=full` legs both walked the identical 1834-URL set.

No other mistuned gate found.
