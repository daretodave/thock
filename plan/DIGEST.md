# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**The ~21h scheduler silence didn't recur, and the quota ceiling is healthy again.** Since the last digest (`6717db3c`, 2026-12-15T08:23:36Z), 5 commits shipped across two cloud `march` ticks: a `critique` pass (pass 32, 1 medium finding) folded into the 08:14 tick, then the 04:04→04:53 tick ran a full content pipeline end to end — `content-gap-survey.mjs` auto-filed a deep-dives row (Rule 1 hot pursuit), opened issue #1115, dispatched `/ship-content`, shipped "The factory lube job that caught up to the workbench" (`239f05d4`), closed the audit finding and issue #1115 together, then regenerated manifests. `march` fired on schedule four times in the window (08:14, 22:32 — a clean no-op, 04:04) with no gap; `heartbeat` fired once (09:59), also clean. Tonight's own quota reading from the 04:04 `march` run: `seven_day utilization 0.05` against `NEXUS_QUOTA_MAX 0.80`, resetting 2026-12-21T08:00:00Z — a full recovery from the 0.83-stuck reading that blocked ticks for most of the prior week. Tonight's breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (167+938+6+… tests across packages/apps), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (100 records), `build` (clean), `size` (OK, largest page 147.2 KB vs. 175 KB budget), `e2e` (1826/1826, 7.6m) — plus the nightly `SMOKE_SAMPLE=full pnpm e2e` (1826/1826, 7.7m, an eighth reproduction of the still-unpromoted "nightly sample never wired" candidate, now at 23 days unpromoted). All seven content/data breadth scripts ran clean or filed only already-known classes of finding: `content-fact-audit`, `article-internal-consistency-check`, `group-buy-article-staleness-check`, `truncation-call-site-check`, `heading-semantics-coverage-check`, and `itemlist-jsonld-parity-check` found nothing new; `stale-updated-at-check` filed one new row for tonight's new article (same 105-row cluster, now 106). `plan/AUDIT.md`'s real open-findings count moved to **220** (up from 205) — entirely organic growth from the new article: 13 new cross-link-gap rows (shares tags with 13 existing deep-dives) + 1 new content-gap row (news pillar, hot pursuit) + 1 new stale-`updatedAt` row. Regenerated manifest/search-index files carried only a `generatedAt` timestamp bump and were discarded locally. Deploy is READY at HEAD; will re-confirm after tonight's commit.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-15 08:23:36 | *(last digest committed, `6717db3c`)* | baseline |
| 08:14 → 08:33 | cloud `march` (scheduled) | **shipped** — critique pass 32 (`eecf3d61`, 1 medium finding) |
| 09:59 | `heartbeat` (scheduled) | no-op watchdog, clean |
| 22:32 → 22:33 | cloud `march` (scheduled) | no-op — nothing ready to dispatch |
| 2026-12-16 04:04 → 04:53 | cloud `march` (scheduled) | **shipped** — content-gap survey row + issue #1115 (`7cfa4c37`, `f0801dcc`), article "The factory lube job that caught up to the workbench" (`239f05d4`), finding+issue close (`e4571c59`), manifest regen (`ff3bd504`) |
| 04:47 → (now) | night (this tick) | in progress |

Since the last digest: **4 commits shipped** (1 critique pass, 1 content article + its supporting audit/issue bookkeeping) across 2 real `march` dispatches, 1 no-op `march` tick, 1 clean `heartbeat`; 0 silent `night` runs; 0 local owner commits; 1 new GitHub issue opened and closed same-tick (#1115); 0 new needs-user-call issues this window (the same 5 open ones — `#1112`, `#1103`, `#1100`, `#1092`, `#1068` — all predate it, plus `#1108` the open veto-deadline loose end).

## Shipped

- `critique: pass 32 — 1 finding (0 high, 1 medium, 0 low)` (`eecf3d61`) — scripted walk of `/`, `/news`, `/trends/tracker`, `/group-buys`, `/tools`, `/quiz/switch`, `/compare/switch` (desktop + mobile). Finding filed to `plan/CRITIQUE.md` Pending for the next `/iterate` pick.
- `content: deep-dives — "The factory lube job that caught up to the workbench"` (`239f05d4`) — closed Rule 1's deep-dives hot-pursuit gap (1 article in 30d) via issue #1115, filed same tick by `content-gap-survey.mjs` and closed by the article commit. Supporting commits: the content-gap row filing (`7cfa4c37`), the finding-addressed + issue-close bookkeeping (`e4571c59`), and the manifest/search-index regen (`ff3bd504`).

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`); pulse.mjs reports **2 held** — correct tonight, both still blocked on the same `ACTIONS_PAT` push-permission root cause as every prior digest this window. `held-11.1` is 25d old (since 2026-11-21), 11 days past its 14-day max_age (escalated by the loop itself as `#1112`). `held-15.1` is 10d of 14, 4 days from its own max_age.
- audit: pulse.mjs reports **6 pending** (the `## Pending` section's 6 rows, unchanged in count — both `[loop]` scheduler rows got update notes tonight rather than new rows, see below); real count (headers minus `[x]`) is **220** — up from 205, entirely organic growth from tonight's new article (13 cross-link-gap rows against existing deep-dives sharing ≥2 tags, 1 content-gap row for the news pillar, 1 stale-`updatedAt` row). Top score tier unchanged in shape: `[5.4]`, now 106 tied rows (stale-`updatedAt` cluster, +1); next `[4.5]`, now 74 tied rows (cross-link gaps, +13); next `[3.6]`, 20 tied rows (numeric-citation mismatches, unchanged); a handful of smaller one-offs below that.
- critique: 24 pending (+1 from pass 32), last pass 21h ago (pass 32, `eecf3d61`).
- candidates: 10 pending (**8 >21d**), oldest 44d ago (pulse-reported) — real oldest-*open* row is 37d (2026-11-09, the `pendingSection()` candidate); the reported "44d" is still the already-addressed `quota.mjs` row's filing date (known `pulse.mjs` miscount, sixth reproduction tonight, see Tuning proposals).
- data backlog: 0 pending (all 3 rows under `## Pending` are already `[x]`-checked, not yet archived to Done — no actual open work).
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d.
- deploy: READY at HEAD (`ff3bd504`), reconfirmed via `pnpm deploy:check` this tick; will re-check again once tonight's commit lands.
- quota: unknown locally this run (`night.yml` doesn't restore the `.nexus/quota.json` cache). The freshest cloud reading, logged by tonight's 04:04 `march` run, is healthy: `seven_day utilization 0.05` against `NEXUS_QUOTA_MAX 0.80`, resetting 2026-12-21T08:00:00Z — a full recovery from the 0.83-at-cap reading that gated every scheduled tick for most of last week.
- motion: shipped 1 / baseline 11.25 (2026-W50 vs. 2026-W46..49, **1 so far in 2026-W51**) · floor 5.63 · **stalled** (W50's completed-week figure, unchanged by design). The 1-so-far count for the current week ticked up for the first time this window — tonight's `content:` commit — though the stalled classification itself won't move until W50 rolls out of the baseline.

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); since 2026-11-21, now 25 days old — 11 days past its 14-day max_age (already escalated by the loop itself as `#1112`).
- blocked: Held `15.1` — same root cause as `11.1` above, since 2026-12-06, now 10 days old (4 days from its own 14-day max_age).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age at 34d old (mirrored by the loop itself as `#1100`, still open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer"), `#1100` (the `#1068` lock-overdue mirror), `#1112` (the `11.1` lock-overdue mirror).
- loose end: `#1108` ("Auto-promoted: march.yml's crash-issue dedupe... close to veto") has sat open past its stated 2026-12-05 veto deadline for 11 days. The loop already built the referenced work (spec 15, chunk `15.1`, gated green) — it's now Held on the unrelated `ACTIONS_PAT` push block, not pending a veto decision — but the issue itself was never closed out to reflect that. Worth a close (or a comment pointing at `15.1`) whenever `11.1`/`15.1`'s push block clears.
- **oversight needed: candidate queue silting (8 pending >21d, oldest 44d)** — above the 5-row flag; the oldest-44d figure stays below the separate 45d flag either way it's read (the real oldest-*open* row is 37d).
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (`sweep`: clean, no Held lines awaiting a veto/release decision).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-15` → none).
- motion stalled: shipped 1 / baseline 11.25 · 2026-W50 against 2026-W46..2026-W49 (1 so far in 2026-W51) — W50's completed-week figure, unchanged by design; not plan/candidate starvation, see Queues now.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — both `11.1` and `15.1` stay Held on the `ACTIONS_PAT` blocker. The next `march` dispatch has a ready pick waiting regardless: the news-pillar content-gap row (score 7, hot pursuit, filed today) for `/ship-content`. Past that, the freshest structural finding is still the 106-row `[5.4]` stale-`updatedAt` cluster — a single-row bump per pick, still waiting on its cluster-drain candidate (score 5.6, proposed 2026-11-21, now 25 days unpromoted) to land as a structural fix instead.

## Tuning proposals

No new candidate filed tonight — this window's findings are all organic content growth or confirmations of already-tracked problems, not new mistuned gates. Two existing `plan/CANDIDATES.md` entries got fresh same-mechanism evidence:
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): eighth reproduction — tonight's gate-leg `pnpm e2e` and the nightly `=full` rerun both walked the identical 1826-URL set (up from 1822, the new article's canonical URLs).
- `pulse.mjs`'s candidates "oldest" figure still sources from an already-addressed row's date (score 3.6, proposed 2026-12-06): sixth reproduction, "44d" reported vs. 37d real oldest-open.

No other mistuned gate found.
