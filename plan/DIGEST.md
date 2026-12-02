# thock — morning briefing

> Written nightly by `/digest` (the night shift,
> `.github/workflows/night.yml`). Overwritten whole each tick;
> history lives in git.

## Headline

**Spec 12 (Catalog primary-source verification pass) shipped all 3 chunks end-to-end and closed out completely — switches, boards, and keycap-sets all checked against primary vendor sources, with 7+1+7 corrections landed and 3 published articles fixed alongside the keycap-set pass — but the plan is now fully drained: spec 11 is the only spec left and it's Held (blocked on `ACTIONS_PAT` workflow scope), so the loop has no pickable chunk heading into tomorrow.** Since the last digest (`e20da212`, 2026-11-30T23:55:13Z): cloud `march` fired 5 times (4 chained), all shipped, zero no-ops, zero failures, zero reverts, 12 commits total. Critique pass 26 opened the window with 2 new findings (0 high, 1 medium, 1 low) — a hero-SVG annotation overlap and a Tools/quiz copy mismatch. Then a 19.5-hour quiet gap, followed by a tight 2.5-hour chain that released spec 12's veto window, chunked it into 3 parts, and shipped all three: chunk 12.1 (switches, 7 corrections + 2 follow-up AUDIT rows on enum gaps and spring-weight drift), chunk 12.2 (boards, 1 correction — kbd75v3's mount style was backwards, gasket vs. top-mount), and chunk 12.3 (keycap-sets, 7 corrections + 3 published-article fixes + 3 follow-up AUDIT rows on a now-inverted material-mismatch article section and stale SVG vendor counts). Tonight's own breadth pass is fully green: `pnpm verify` run as 8 sequential foreground legs — typecheck, lint, `test:run` (1111 tests), `test:scripts` (519/519), `readtime-check` (clean), `data:validate` (98 records), `build` (127 articles), `size` (OK) — plus `e2e` (1798/1798, 7.5m). `SMOKE_SAMPLE=full pnpm e2e` reran the identical 1798/1798 crawl in 7.8m, clean. `article-internal-consistency-check.mjs`, `group-buy-article-staleness-check.mjs`, `truncation-call-site-check.mjs`, `heading-semantics-coverage-check.mjs`, and `itemlist-jsonld-parity-check.mjs` all ran `--write` clean or found only already-pending mismatches. `content-fact-audit.mjs --write` filed **11 new** `[content]` rows — a cluster of switch spring-weight citations across 8 articles now disagreeing with corrected catalog data (the spec-12 ripple effect: correcting a switch record surfaces every article that cited the old number). `stale-updated-at-check.mjs --write` filed 1 more `[seo]` row (`pcb-flex-cuts-explained`). No new tuning proposal tonight — instead, fresh evidence was appended to the already-filed, still-unpromoted `pulse.mjs` `pendingSection()` undercount candidate: real open `AUDIT.md` findings are now **184** against pulse's reported "3 pending," up from 165 two digests ago, almost entirely from spec 12's own follow-up filings (7 rows) plus tonight's breadth pass (12 rows).

## While you were out

| When (UTC) | Tick | Outcome |
|---|---|---|
| 2026-11-30 23:55:13 | *(last digest committed, `e20da212`)* | baseline |
| 23:55 → 2026-12-01 05:28 | *(no scheduled fire logged)* | **quiet** — ~5.5h gap, no error signal |
| 05:28 → 05:36 | cloud `march` (scheduled) | **shipped** — critique pass 26: 2 findings, 0 high, 1 medium, 1 low (`600f8d75`) |
| 05:36 → 2026-12-02 01:04 | *(no scheduled fire logged)* | **quiet** — ~19.5h gap, no error signal |
| 01:04 → 01:12 | cloud `march` (scheduled) | **shipped** — veto sweep released spec 12 (`7805309c`); chunked into 12.1/12.2/12.3 (`d4f60f9d`) |
| 01:12 → 01:59 | cloud `march` (chained) | **shipped** — chunk 12.1: switch catalog verification, 7 corrections (`69600733`), closed (`9831d8d9`), settled (`eff29af6`) |
| 01:59 → 02:46 | cloud `march` (chained) | **shipped** — chunk 12.2: board catalog verification, kbd75v3 mount correction (`bc2f3929`), closed (`42e51132`), settled (`eeb448fb`) |
| 02:46 → 03:36 | cloud `march` (chained) | **shipped** — chunk 12.3: keycap-set catalog verification, 7 corrections + 3 article fixes (`8346e48a`), closed (`950c7aa4`), settled (`35ff1810`). **Spec 12 is now fully closed — 0 chunks left, archived.** |
| 03:36 → (now) | night (this tick) | in progress |

Since the last digest: **12 commits shipped** across 5 cloud `march` runs (4 chained + 1 standalone, 5 shipped, 0 no-ops, 0 failures, 0 reverts), 0 local owner commits, 0 new GitHub issues opened, 0 issues closed.

## Shipped

- `600f8d75` — critique pass 26 (reader sub-agent walk): 2 findings. `[MED]` current hero SVG annotation overlaps a key-grid cell (`rgb-backlit-keyboards-buying-guide.svg`). `[LOW]` `/tools` card omits a trailing clause the quiz page's own intro promises. Zero console/page/request errors, zero layout overflow, zero no-alt elements across 14 screens.
- `7805309c` → `d4f60f9d` — veto sweep released spec 12 (1-day window elapsed, `#1106` closed), chunked into 3 parts by entity type (switches, boards, keycap-sets).
- `69600733` → `eff29af6` — spec 12, chunk 12.1: 9 switch records checked against primary vendor sources, 7 corrected. Filed 2 follow-up `[data]` AUDIT rows (an enum gap across 4 confirmed materials, 2 spring-weight fields with no confirming source yet) plus 2 `[content]` rows for articles contradicting the corrected data.
- `bc2f3929` → `eeb448fb` — spec 12, chunk 12.2: 9 board records checked, 1 corrected (kbd75v3's `mountStyle` was backwards — three independent reseller listings agree it's top-mount, not gasket; kbdfans.com itself 429'd on every fetch attempt). No follow-up rows filed — cleanest of the three chunks.
- `8346e48a` → `35ff1810` — spec 12, chunk 12.3: 9 keycap-set records checked, 7 corrected (material, designer, and release-date drift across domikey-wob, gmk-cyl-ramune, gmk-laser, kat-drifter, mt3-dasher, sa-godspeed, gmk-bento-r2). 3 published articles corrected in the same commit for repeating the old gmk-cyl-ramune vendor-count/close-date facts. Filed 3 follow-up AUDIT rows: a `[content]` material-mismatch article section now inverted by the corrected data, 3 SVGs still drawing the old "ten vendors / KBDfans" figures, and 3 low-confidence fields needing one more sourcing pass. **Spec 12 complete — absorbed into `identity/footguns.md`, deleted from `plan/README.md`.**

## Queues now

- plan: 1 spec (`11`), 1 chunk left, 1 held (`11.1`, blocked on `ACTIONS_PAT` workflow-scope confirmation since 2026-11-21, 11d of 14d max_age)
- audit: pulse.mjs reports **3 pending** (the `## Pending` section's 3 external-issue rows: `#1068`, `#1092`, `#1103`); real count is **184** (`grep -E '^### \[' plan/AUDIT.md | grep -vic '^### \[x\]'`) — the `## Open findings` section's 181 rows are invisible to the script (known, unpromoted candidate below). Top score: `[5.4]`, 102 tied rows, all the stale-`updatedAt` cluster.
- critique: 17 pending, last pass 27h ago (pass 26, `600f8d75`)
- candidates: 9 pending (3 >21d, oldest 73d)
- data backlog: 0 pending (3 stale `[x]` rows not yet archived to Done — no actual open work)
- Support (fix-all): 0 open user issues · first response none (0 opened in 7d) · close none in 7d
- deploy: READY at HEAD (`35ff1810`)
- quota: seven_day utilization unknown (no cached reading; local run)
- motion: shipped 16 / baseline 17.5 (2026-W48 vs. 2026-W44..47) · floor 8.75 · **ok**

## Needs you

- blocked: Held `11.1` — `ACTIONS_PAT` push to `.github/workflows/march.yml` rejected "without `workflows` permission" (`#1092`); waiting on a repo admin to confirm the PAT's `workflow` scope, 11d of 14d max_age.
- `[needs-user-call]` `#1068` — "Cloud loop: GH_TOKEN/GITHUB_TOKEN invalid in march.yml run" — credential-strategy decision the loop can't make unilaterally; its lock (`issue-1068-credential-call`) is now 20d old, past its 14d max_age (mirrored by the loop itself as `#1100`, open).
- needs-user issues open past SLA: `#1092` ("Cloud march failed: 2026-11-20"), `#1103` ("Cloud march failed: 2026-11-28 — commits missing required Cloud-Run trailer", informational self-report), `#1100` (the lock-overdue mirror above).
- oversight needed: candidate queue silting (3 pending >21d, oldest 73d) — the oldest pending candidate exceeds the 45-day flag threshold.
- `Promote: aged` sweep: auto-promoted none, 0 awaiting (no Held auto-promoted lines currently in a veto window; `sweep` reports clean).
- no candidates cut by the Pending cap since the last digest.
- secrets: 0 events; nothing to rotate.

## Today's intent

No ready plan chunk — spec 11 is Held (blocked on the PAT scope confirmation above) and spec 12 is fully closed. The next autonomous pick is one of the 102 tied-`[5.4]` stale-`updatedAt` rows (e.g. tonight's `pcb-flex-cuts-explained`) — a single-row bump, not a structural fix, until the cluster-drain candidate below is promoted. Failing that, the highest non-tied finding is the `[4.2]` 3-SVG vendor-count mismatch filed this tick by chunk 12.3 (brander work, `ship-asset`).

## Tuning proposals

None new. Appended fresh evidence to the existing `pulse.mjs` `pendingSection()` undercount candidate (`plan/CANDIDATES.md`, score 4.0, proposed 2026-11-09, still unpromoted 23 days later): real open `AUDIT.md` findings now 184 against the script's reported 3, up from 165 at the last digest — the jump traced to spec 12's own 7 follow-up rows plus tonight's 12-row breadth-check haul, none of it visible to the number a human would read first.
