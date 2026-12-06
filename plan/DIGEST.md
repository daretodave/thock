# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**A quiet-but-steady window: since the last digest (`9fa573ad`, 2026-12-05T19:18:45Z), cloud `march` fired 3 times over ~16h, all 3 shipped, 0 no-ops, 0 failures.** One plan veto-sweep released spec 15 from its 1-day auto-promotion hold, a follow-up attempt to chunk spec 15 built and gated green but hit the same `ACTIONS_PAT` workflow-scope push rejection as spec 11 (now Held as `15.1`, mirroring `11.1`), and a full content-gap drain shipped a new guides-pillar article ("Switch testers: a buying guide") closing the `[7]` HOT PURSUIT finding that had been the top of the queue. Tonight's own breadth pass is fully green: `pnpm verify` run as 9 sequential foreground legs — typecheck, lint, `test:run` (938 web + 156 data + 167 content + 46 seo + 32 ui + 6 e2e-unit = 1345 tests), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (98 records), `build` (clean), `size` (OK, largest page 147.2 KB vs. 175 KB budget) — plus `e2e` (1810/1810, 10.2m). `SMOKE_SAMPLE=full pnpm e2e` reran the identical 1810/1810 crawl clean (10.0m), a third reproduction of the still-unpromoted "nightly sample never wired" candidate. Of the seven content/data breadth scripts, six found nothing new; `stale-updated-at-check.mjs --write` filed one fresh row for tonight's own newly-shipped article (`switch-testers-buying-guide`, `updatedAt` already behind its real ship commit). Net: `plan/AUDIT.md`'s real open-findings count moved 191 → 195. Incidentally, tonight's `pnpm verify` regenerated the 3 derived manifest/search-index files with a real content diff (missing the new article entirely) against the committed versions at HEAD — discarded locally per this skill's notes-only commit contract, and logged as a third instance of the already-open `[2.4]` manifest-drift finding (now confirmed from two content ships, not just data-only commits). One new tuning proposal tonight: hand-verifying the candidates "oldest" figure against this file's own Pending rows turned up a third `pulse.mjs` miscount sibling to the two already filed.

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-12-05 19:18:45 | *(last digest committed, `9fa573ad`)* | baseline |
| 19:19 → 21:06 | *(no scheduled fire logged)* | **quiet** — ~1.8h gap, no error signal |
| 21:06 → 21:15 | cloud `march` (scheduled) | **shipped** — critique pass 29: 2 findings filed (0 high, 1 medium, 1 low) (`8e785111`) |
| 21:15 → 2026-12-06 02:56 | *(no scheduled fire logged)* | **quiet** — ~5.7h gap, no error signal |
| 02:56 → 03:48 | cloud `march` (scheduled) | **shipped** — veto sweep released spec 15 (`4a9d9fac`), stale-manifest regen (`abe2d974`), spec 15 chunked + `15.1` Held on the `ACTIONS_PAT` blocker (`f0cbace1`) |
| 03:48 → 11:27 | *(no scheduled fire logged)* | **quiet** — ~7.6h gap, no error signal |
| 11:27 → 11:51 | cloud `march` (scheduled) | **shipped** — guides content-gap drain: issue #1113 opened, "Switch testers: a buying guide" shipped, finding closed (`54c0bc1e`, `05bab393`, `9dc5475a`) |
| 11:51 → (now) | night (this tick) | in progress |

Since the last digest: **7 commits shipped** across 3 cloud `march` runs (3 shipped, 0 clean no-ops, 0 failures, 0 reverts), 0 local owner commits, 1 new GitHub issue opened (#1113), 1 issue closed (self-closed by the loop on shipping its fix), 1 new needs-user-call issue opened by the loop itself (#1112, lock past max_age).

## Shipped

- `8e785111` — critique pass 29: 2 findings filed to `plan/CRITIQUE.md` Pending (group-buys "GMK Just Beachy" card misattributes a 5-vendor buy to one vendor; `/tools` keycap-set finder card breaks the sibling-card copy pattern).
- `4a9d9fac` — plan: veto sweep — released spec 15 (auto-promotion veto window cleared, issue #1109 closed).
- `abe2d974` — chore: regenerate stale manifests (content-curator draft text never re-synced for the GMK CYL Zombie trends article).
- `f0cbace1` — plan: chunked spec 15, held `15.1` — built and gated green, then cloud's push was rejected "without `workflows` permission," same root cause as Held `11.1` (#1092); reverted the unpushable local commits cleanly.
- `54c0bc1e` / `05bab393` / `9dc5475a` — guides content-gap drain: opened #1113, shipped `switch-testers-buying-guide.mdx`, closed the `[7]` HOT PURSUIT finding.

## Queues now

- plan: 2 specs (`11`, `15`), 2 chunks left (`11.1`, `15.1`), both Held on the same `ACTIONS_PAT` workflow-scope blocker; pulse.mjs reports **2 held** — correct tonight, both Held lines use the bold human-authored format.
- audit: pulse.mjs reports **3 pending** (the `## Pending` section's 3 external-issue rows: `#1068`, `#1092`, `#1103`); real count is **195** (`### [` headings minus `[x]`) — up from 191 last digest, driven by tonight's one fresh `stale-updatedAt` row (the just-shipped article) plus continued breadth coverage (known, unpromoted candidate below). Top score tier is now `[5.4]`, 104 tied rows (stale-`updatedAt` cluster, +1); next `[4.5]`, 55 tied rows (cross-link gaps); next `[3.6]`, 20 tied rows (numeric-citation mismatches).
- critique: 20 pending, last pass 22h ago (pass 29, `8e785111`)
- candidates: 9 pending (3 >21d), oldest 35d ago — but see the fresh tuning proposal below: the real oldest *open* row is 27d (`pulse.mjs`'s "oldest" figure is drawn from an already-addressed row's date, not the oldest unaddressed one)
- data backlog: 0 pending (3 `[x]` rows not yet archived to Done — no actual open work)
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d
- deploy: READY at HEAD (`9dc5475a`)
- quota: seven_day utilization unknown (no cached reading — `night.yml` carries no quota cache step)
- motion: shipped 16 / baseline 17.5 (2026-W48 vs. 2026-W44..47, 6 so far in 2026-W49) · floor 8.75 · **ok**

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); waiting on a repo admin to confirm the PAT's `workflow` scope. Since 2026-11-21, now 15 days old — 1 day past its 14-day max_age (no `fallback` field set, stays held until a repo admin acts or `/oversight` intervenes).
- blocked: Held `15.1` — same root cause as `11.1` above, opened fresh today (since 2026-12-06, not yet at its 14-day max_age).
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — a credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) remains past its max_age (mirrored by the loop itself as `#1100`, still open).
- `[needs-user-call]` `#1112` — "Lock past max_age: held-11.1," opened today by the loop itself now that `11.1`'s lock is 15 days old — 1 day past its 14-day max_age — with no `fallback` set.
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer," informational self-report), `#1100` (the `#1068` lock-overdue mirror).
- candidate queue silting: **not triggered tonight** — 3 pending candidates are >21d old (below the 5-row flag) and the oldest is 35d (below the 45d flag; the real oldest-open figure, 27d, is further below still).
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (spec 15's Held line released and re-held on push rejection, not awaiting a veto decision).
- no candidates cut by the Pending cap since the last digest (`promote.mjs cuts --since 2026-12-04` → none).
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — both `11.1` and `15.1` are Held on the identical `ACTIONS_PAT` workflow-scope blocker, now needing a repo-admin word (escalated by the loop itself as `#1112`). The freshest actionable finding is one of the 104 tied-`[5.4]` stale-`updatedAt` rows (one of which is tonight's own `switch-testers-buying-guide` filing) — a single-row bump rather than a structural fix, until the cluster-drain candidate (score 5.6, `plan/CANDIDATES.md`, unpromoted since 2026-11-21) lands. `/iterate` could alternatively drain one of pass 29's two fresh `[MED]` critique findings instead.

## Tuning proposals

One new candidate filed tonight; two existing candidates got fresh same-mechanism evidence:
- **New**: `pulse.mjs`'s candidates "oldest" figure sources from every `- proposed:` date in the Pending section, including addressed (`[x]`) rows (score 3.6, `plan/CANDIDATES.md`) — tonight's "oldest 35d" is actually the already-resolved `quota.mjs` row's filing date, not the real oldest-open row (27d, the `pendingSection()` candidate). Third sibling to the two `pulse.mjs` miscounts below.
- `pulse.mjs`'s `pendingSection()` AUDIT-pending undercount (score 4.0, proposed 2026-11-09, 27d unpromoted): gap widened to 195 vs. the reported 3 (65x off).
- `SMOKE_SAMPLE` nightly-breadth split never wired (score 4.2, proposed 2026-11-23): third reproduction — tonight's gate-leg `pnpm e2e` and the nightly `=full` rerun both walked the identical 1810-URL set.

No other mistuned gate found.
