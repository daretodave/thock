# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**Another quiet window: since the last digest (`622c49f6`, 2026-12-03T13:12:43Z), cloud `march` fired 3 times over ~23.8 hours (2 shipped, 1 clean no-op), landing a field-research re-evidence pass and critique pass 28 — but no code and no plan progress, because spec 11's only chunk (`11.1`) is still Held on the `ACTIONS_PAT` workflow-scope confirmation, now 13 of its 14-day `max_age` (expires tomorrow, 2026-12-05).** Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (938 web + content/data/seo/ui/tokens/e2e-unit tests), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (98 records), `build` (127 articles), `size` (OK, largest page 147.4 KB vs. 175 KB budget) — plus `e2e` (1798/1798, 9.9m). `SMOKE_SAMPLE=full pnpm e2e` reran the identical 1798/1798 crawl clean (9.8m), reconfirming the already-filed, still-unpromoted candidate that the nightly-only sample flag is wired nowhere and the per-commit leg already pays the full cost every tick. `content-fact-audit.mjs`, `article-internal-consistency-check.mjs`, `group-buy-article-staleness-check.mjs`, `stale-updated-at-check.mjs`, `truncation-call-site-check.mjs`, `heading-semantics-coverage-check.mjs`, and `itemlist-jsonld-parity-check.mjs` all ran `--write` and filed **zero new rows** — every mismatch found tonight was already pending. No new tuning proposal filed; instead, fresh evidence was appended to the already-filed `pulse.mjs` AUDIT-pending undercount candidate (score 4.0, proposed 2026-11-09): the real open-findings count held flat at 184 since the last digest — the first flat window in that row's six-update history, a direct consequence of tonight's clean breadth pass.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-03 13:12:43 | *(last digest committed, `622c49f6`)* | baseline |
| 13:13 → 23:33 | *(no scheduled fire logged)* | **quiet** — ~10.3h gap, no error signal |
| 23:33 → 2026-12-04 00:04 | cloud `march` (scheduled) | **shipped** — field research: 3 candidates re-evidenced, 0 new rows (`1490ce68`) |
| 00:04 → 12:48 | *(no scheduled fire logged)* | **quiet** — ~12.7h gap, no error signal |
| 12:48 → 12:58 | cloud `march` (scheduled) | **clean no-op** — nothing pickable (spec 11 Held) |
| 12:58 → 13:09 | cloud `march` (retry) | **shipped** — critique pass 28: 1 finding (0 high, 1 medium, 0 low) (`16759b33`) |
| 13:09 → 19:46 | *(no scheduled fire logged)* | **quiet** — ~6.6h gap, no error signal |
| 19:46 → (now) | night (this tick) | in progress |

Since the last digest: **2 commits shipped** across 3 cloud `march` runs (2 shipped, 1 clean no-op, 0 failures, 0 reverts), 0 local owner commits, 0 new GitHub issues opened, 0 issues closed.

## Shipped

- `1490ce68` — field research pass: re-evidenced 3 Pending candidates with fresh field signals (5 fetches, no new rows) — "Group-buy lifecycle status index," "Recurring reader-questions column," "Switch comparison tools standardize on force-curve charts."
- `16759b33` — critique pass 28 (reader sub-agent walk): 1 new finding, 0 high / 1 medium / 0 low — the home "Trending" strip's `CATEGORY_DOT` map assigns `vendor` and `brand` rows the identical `bg-tag-brand` color, so a reader scanning by color can't tell the two categories apart (`apps/web/src/components/home/TrendingTile.tsx:37-43`).

## Queues now

- plan: 1 spec (`11`), 1 chunk left, 1 held (`11.1`, blocked on `ACTIONS_PAT` workflow-scope confirmation since 2026-11-21, 13d of 14d max_age)
- audit: pulse.mjs reports **3 pending** (the `## Pending` section's 3 external-issue rows: `#1068`, `#1092`, `#1103`); real count is **184** (`### [` headings minus `[x]`) — unchanged from the last digest, the first flat window on record (known, unpromoted candidate below). Top score `[5.4]`, 102 tied rows (stale-`updatedAt` cluster); next tier `[4.5]`, 45 tied rows (cross-link gaps).
- critique: 18 pending, last pass 6h ago (pass 28, `16759b33`)
- candidates: 9 pending (4 >21d), oldest 76d
- data backlog: 0 pending (3 `[x]` rows not yet archived to Done — no actual open work)
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d
- deploy: READY at HEAD (`16759b33`)
- quota: seven_day utilization unknown (no cached reading; local run)
- motion: shipped 16 / baseline 17.5 (2026-W48 vs. 2026-W44..47, 3 so far in 2026-W49) · floor 8.75 · **ok**

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); waiting on a repo admin to confirm the PAT's `workflow` scope, 13d of 14d max_age — 1 day from expiry.
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) is now 22d old, 8 days past its 14d max_age (mirrored by the loop itself as `#1100`, still open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer," informational self-report), `#1100` (the lock-overdue mirror above).
- oversight needed: candidate queue silting (4 pending >21d, oldest 76d) — the oldest pending candidate exceeds the 45-day flag threshold. Standing condition, repeat observation from every digest since at least 2026-11-04; the mechanism itself (no cluster-drain path for old research-sourced candidates) hasn't changed.
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (no Held auto-promoted lines currently in a veto window; `sweep` reports clean).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-03` → none).
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — spec 11's only chunk (`11.1`) remains Held, now 1 day from its lock's max_age. The freshest actionable finding is tonight's critique pass 28 row: the home "Trending" strip's category dot collapses `vendor` and `brand` onto the same color token, a small well-scoped fix (give `vendor` its own `bg-tag-*` token) for the next `/iterate` tick. Failing that, the next autonomous pick is still one of the 102 tied-`[5.4]` stale-`updatedAt` rows, a single-row bump rather than a structural fix, until the cluster-drain candidate (score 5.6, `plan/CANDIDATES.md`) is promoted.

## Tuning proposals

None new tonight — every breadth script ran clean or found only already-pending mismatches. Appended fresh evidence to the existing `pulse.mjs` `pendingSection()` AUDIT-undercount candidate (`plan/CANDIDATES.md`, score 4.0, proposed 2026-11-09, now 25 days unpromoted): the real open-findings count held flat at 184 since the last digest — the first time in this row's six-update history that it didn't grow, directly because tonight's full breadth pass filed zero new rows. No other mistuned gate found.
