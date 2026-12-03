# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**The quietest window in a while: since the last digest (`a1b67c90`, 2026-12-02T08:33:17Z), cloud `march` fired exactly once in ~28.6 hours and shipped critique pass 27 — 0 new findings, 1 re-observed — then the loop sat idle for the other ~28 hours because there's still nothing to pick: spec 12 closed out at the last digest, and spec 11's only chunk (`11.1`) remains Held on the `ACTIONS_PAT` workflow-scope confirmation, now 12 of its 14-day `max_age`.** Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (938 web + content tests), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (98 records), `build` (127 articles), `size` (OK, largest page 147.4 KB vs. 175 KB budget) — plus `e2e` (1798/1798, 8.1m). `SMOKE_SAMPLE=full pnpm e2e` reran the identical 1798/1798 crawl clean (8.3m). `content-fact-audit.mjs`, `article-internal-consistency-check.mjs`, `group-buy-article-staleness-check.mjs`, `stale-updated-at-check.mjs`, `truncation-call-site-check.mjs`, `heading-semantics-coverage-check.mjs`, and `itemlist-jsonld-parity-check.mjs` all ran `--write` and filed **zero new rows** — every mismatch found tonight was already pending. No new tuning proposal filed tonight, but while chasing the candidate queue's "oldest 75d" figure, found that the row behind it (`march.yml`'s crash-issue dedupe gap, score 6.0, filed 2026-09-20) has gone stale in a different way than expected: the blocking issue it diagnosed (`#929`) was closed six weeks ago by commit `a01a9118`, so the trap it describes is currently dormant even though the one-line code fix is still unlanded — appended as evidence to the existing row rather than filing a new one.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-02 08:33:17 | *(last digest committed, `a1b67c90`)* | baseline |
| 08:33 → 23:48 | *(no scheduled fire logged)* | **quiet** — ~15.25h gap, no error signal |
| 23:48 → 23:58 | cloud `march` (scheduled) | **shipped** — critique pass 27: 0 new findings, 1 re-observed (`49adfcde`) |
| 23:58 → 2026-12-03 13:10 | *(no scheduled fire logged)* | **quiet** — ~13.2h gap, no error signal |
| 13:10 → (now) | night (this tick) | in progress |

Since the last digest: **1 commit shipped** via 1 cloud `march` run (0 chained, 0 no-ops, 0 failures, 0 reverts), 0 local owner commits, 0 new GitHub issues opened, 0 issues closed.

## Shipped

- `49adfcde` — critique pass 27 (reader sub-agent walk, Path A2: `/`, `/news`, `/trends/tracker`, `/group-buys`, `/tools`, `/quiz/switch`, `/compare/switch`, desktop + mobile). 4 findings self-assessed, all rejected as phantoms (trending-tile category-dot color, footer copyright casing, missing mono accent on card headlines) or a duplicate (the "recently ended" phrase repeat on `/group-buys`, already an open LOW row from pass 13 — re-observed, no new occurrence, severity unchanged). Net: 0 new findings.

## Queues now

- plan: 1 spec (`11`), 1 chunk left, 1 held (`11.1`, blocked on `ACTIONS_PAT` workflow-scope confirmation since 2026-11-21, 12d of 14d max_age)
- audit: pulse.mjs reports **3 pending** (the `## Pending` section's 3 external-issue rows: `#1068`, `#1092`, `#1103`); real count is **184** (`### [ ]` headings minus `[x]`) — unchanged from the last digest; the `## Open findings` section's 181 rows remain invisible to the script (known, unpromoted candidate below). Top score: `[5.4]`, 102 tied rows, still the stale-`updatedAt` cluster.
- critique: 17 pending, last pass 13h ago (pass 27, `49adfcde`)
- candidates: 9 pending (3 >21d), oldest 75d
- data backlog: 0 pending (3 `[x]` rows not yet archived to Done — no actual open work)
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d
- deploy: READY at HEAD (`49adfcde`)
- quota: seven_day utilization unknown (no cached reading; local run)
- motion: shipped 16 / baseline 17.5 (2026-W48 vs. 2026-W44..47) · floor 8.75 · **ok**

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); waiting on a repo admin to confirm the PAT's `workflow` scope, 12d of 14d max_age — 2 days from expiry.
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) is now 21d old, past its 14d max_age (mirrored by the loop itself as `#1100`, open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer", informational self-report), `#1100` (the lock-overdue mirror above).
- oversight needed: candidate queue silting (3 pending >21d, oldest 75d) — the oldest pending candidate exceeds the 45-day flag threshold. See the headline/tuning note: the row behind that 75d figure (`march.yml` crash-dedupe gap, score 6.0) may be worth parking rather than promoting — its originally-diagnosed blocking issue (`#929`) closed six weeks ago and the trap is currently dormant.
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (`sweep` reports clean).
- no candidates cut by the Pending cap since the last digest.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — spec 11 is Held (2 days from its lock's max_age) and spec 12 is fully closed. The next autonomous pick is still one of the 102 tied-`[5.4]` stale-`updatedAt` rows, a single-row bump rather than a structural fix, until the cluster-drain candidate (score 5.6, `plan/CANDIDATES.md`) is promoted. Failing that, the highest non-tied finding is the `[4.5]` tier (56 tied rows) in `## Open findings`.

## Tuning proposals

None new. Appended evidence to the existing `march.yml` crash-issue dedupe candidate (`plan/CANDIDATES.md`, score 6.0, proposed 2026-09-20, 75 days old, unpromoted): its originally-diagnosed blocking issue (`#929`) was closed 2026-10-26 via commit `a01a9118`, so the dedupe trap it describes is currently dormant (zero open issues match either crash-title pattern tonight) even though the underlying one-line query fix is still unlanded in `.github/workflows/march.yml`. Flagged for `/oversight` to either land the now-cheap fix or explicitly park/re-score the row so it stops anchoring the candidate-silting alert for a gap that isn't currently costing anything.
