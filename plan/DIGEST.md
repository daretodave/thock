# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A busy window: since the last digest (`29754202`, 2026-12-04T19:47:37Z), cloud `march` fired 3 times over ~17.4 hours — all 3 shipped, 0 no-ops, 0 failures.** One plan depth-promotion (spec 15, auto-promoted, veto until 2026-12-05) and two full content-gap drains (newsletter issue 16; a trends pillar article on GMK CYL Zombie's stalled production status), each opening an issue, shipping the content, and closing the finding in the same tick. Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (938 web + 156 data + 167 content + 46 seo + 32 ui + 6 e2e-unit tests), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (98 records), `build` (clean), `size` (OK, largest page 147.2 KB vs. 175 KB budget) — plus `e2e` (1806/1806, 8.4m). `SMOKE_SAMPLE=full pnpm e2e` reran the identical 1806/1806 crawl clean (8.3m), reconfirming the already-filed, still-unpromoted candidate that the nightly-only sample flag is wired nowhere. Of the seven content/data breadth scripts, six found nothing new; `stale-updated-at-check.mjs --write` filed one fresh row — today's own newly-shipped trends article (`gmk-cyl-zombie-production-status.mdx`) already reads stale, because its `updatedAt` was set to match its gap-filled `publishedAt` (2026-11-30) rather than its real creation date. The trends ship's own cross-link survey also filed 6 fresh pairs. Net: `plan/AUDIT.md`'s real open-findings count moved 184 → 191; `pulse.mjs` still reads "3 pending" (the same long-known undercount, fresh evidence appended below). Incidentally, re-running `pnpm test:run`'s `pretest:run` step tonight regenerated `manifest.generated.json` with a real content diff against the committed version from `89566404` (a heading changed from "This week's reading" to "The 2026-W49 reading" — the committed manifest lagged one draft behind the committed `.mdx`, not just a `generatedAt` bump); discarded locally rather than committed, since this digest ships notes only, but it's a fresh instance of the already-open `[2.4]` "committed generated manifests drift" engineering finding, now confirmed from a content ship too, not only data-only commits. No new tuning proposal — three existing candidates got fresh same-mechanism evidence instead.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-04 19:47:37 | *(last digest committed, `29754202`)* | baseline |
| 19:48 → 21:20 | *(no scheduled fire logged)* | **quiet** — ~1.5h gap, no error signal |
| 21:20 → 21:39 | cloud `march` (scheduled) | **shipped** — plan depth promotion: spec 15 auto-promoted, veto until 2026-12-05 (`d0181265`) |
| 21:39 → 2026-12-05 03:18 | *(no scheduled fire logged)* | **quiet** — ~5.6h gap, no error signal |
| 03:18 → 03:40 | cloud `march` (scheduled) | **shipped** — newsletter content-gap drain: issue #1110 opened, "thock weekly — issue 16" shipped, finding closed (`ee48e08e`, `4f408393`, `e349db14`) |
| 03:40 → 12:54 | *(no scheduled fire logged)* | **quiet** — ~9.2h gap, no error signal |
| 12:54 → 13:20 | cloud `march` (scheduled) | **shipped** — trends content-gap drain: issue #1111 opened, "GMK CYL Zombie's tracker score breaks two months of stall with a dated production status" shipped, finding closed (`01437bb1`, `89566404`, `aa89b8f9`) |
| 13:20 → 18:54 | *(no scheduled fire logged)* | **quiet** — ~5.6h gap, no error signal |
| 18:54 → (now) | night (this tick) | in progress |

Since the last digest: **7 commits shipped** across 3 cloud `march` runs (3 shipped, 0 clean no-ops, 0 failures, 0 reverts), 0 local owner commits, 2 new GitHub issues opened (#1110, #1111), 2 issues closed (same two, self-closed by the loop on shipping their fix).

## Shipped

- `d0181265` — plan: depth promotion — auto-promoted spec 15 (`march.yml` crash-issue dedupe gap), veto until 2026-12-05, issue #1109.
- `ee48e08e` / `4f408393` / `e349db14` — newsletter content-gap drain: opened #1110 ("Weekly digest — issue 016 due"), shipped `thock-weekly-016.mdx`, closed the finding.
- `01437bb1` / `89566404` / `aa89b8f9` — trends content-gap drain: opened #1111 (trends-pillar hot pursuit), shipped `gmk-cyl-zombie-production-status.mdx` (~1070 words, 6 sections, `publishedAt` gap-filled to 2026-11-30), closed the finding.

## Queues now

- plan: 2 specs (`11`, `15`), 1 chunk left (`11.1`); pulse.mjs reports **1 held**, real is **2** (`11.1` bolded + spec 15's unbolded auto-promoted line both active — known undercount, evidence appended below)
- audit: pulse.mjs reports **3 pending** (the `## Pending` section's 3 external-issue rows: `#1068`, `#1092`, `#1103`); real count is **191** (`### [` headings minus `[x]`) — up from 184 last digest, driven entirely by tonight's two content ships, not breadth drift (known, unpromoted candidate below). Top score `[7]`, 1 row (fresh guides-pillar hot-pursuit, filed today); next tier `[5.4]`, 103 tied rows (stale-`updatedAt` cluster, +1); next `[4.5]`, 51 tied rows (cross-link gaps, +6).
- critique: 18 pending, last pass 30h ago (pass 28, `16759b33`)
- candidates: 8 pending (4 >21d), oldest 34d — down from 9 pending (4 >21d), oldest 76d, because spec 15's promotion removed the prior oldest row from the queue
- data backlog: 0 pending (3 `[x]` rows not yet archived to Done — no actual open work)
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d
- deploy: READY at HEAD (`aa89b8f9`)
- quota: seven_day utilization unknown (no cached reading — `night.yml` carries no quota cache step)
- motion: shipped 16 / baseline 17.5 (2026-W48 vs. 2026-W44..47, 5 so far in 2026-W49) · floor 8.75 · **ok**

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); waiting on a repo admin to confirm the PAT's `workflow` scope. Since 2026-11-21, **now at its 14-day max_age today** (no `fallback` field set on this lock, unlike the auto-promoted ones — stays held until a repo admin acts or `/oversight` intervenes).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) is now 23d old, 9 days past its 14d max_age (mirrored by the loop itself as `#1100`, still open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer," informational self-report), `#1100` (the lock-overdue mirror above).
- candidate queue silting: **not triggered tonight** — 4 pending candidates are >21d old (below the 5-row flag) and the oldest is 34d (below the 45d flag), both under threshold for the first time in several digests, because spec 15's promotion dropped the prior 76d-old row out of Pending.
- `Promote: aged` sweep: auto-promoted none, 1 awaiting (spec 15, veto until 2026-12-05, `#1109`).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-04` → none).
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — spec `11.1` remains Held (now at its lock's 14-day max_age, still waiting on a repo-admin word on `ACTIONS_PAT` scope), and spec 15 isn't chunked yet (needs `/plan-a-spec` once its 1-day veto window clears, 2026-12-05). The freshest actionable finding is tonight's own `[7]` HOT PURSUIT row: the guides pillar has gone 30+ days without a second article — `/ship-content` is the next dispatch. Failing that, the next autonomous pick is still one of the 103 tied-`[5.4]` stale-`updatedAt` rows, a single-row bump rather than a structural fix, until the cluster-drain candidate (score 5.6, `plan/CANDIDATES.md`) is promoted.

## Tuning proposals

None new tonight. Three existing candidates got fresh same-mechanism evidence appended (`plan/CANDIDATES.md`), no re-scoring:
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): second reproduction — tonight's gate-leg `pnpm e2e` and the nightly `=full` rerun both walked the identical, now-larger 1806-URL set.
- `pulse.mjs`'s `pendingSection()` AUDIT-pending undercount (score 4.0, proposed 2026-11-09, 26d unpromoted): gap widened to 191 vs. the reported 3 (64x off), traced entirely to tonight's two content ships, not breadth drift.
- `pulse.mjs`'s held-counter misses the unbolded auto-promoted Held-line shape (score 3.2, proposed 2026-11-16, 19d unpromoted): fifth instance, spec 15's fresh auto-promoted line again invisible to the "1 held" number.

No other mistuned gate found.
