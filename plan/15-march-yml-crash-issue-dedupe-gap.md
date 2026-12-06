# 15 — `march.yml`'s crash-issue dedupe silences itself once the first crash issue is triaged

> A one-line fix to `.github/workflows/march.yml`'s "Open GitHub
> issue for problematic execution" step: its open-issue dedupe
> query currently matches *any* open `"Cloud march execution had
> issues"` issue, including one labeled `triage:reviewed` (which
> stays open by design). Once that happens the gate stops filing
> new issues for every subsequent crash, forever, with no signal
> that it has gone silent.

## Why

Candidate `[score 6.0]` (`plan/CANDIDATES.md`, proposed
2026-09-20 by the nightly digest, 75 days old, re-evidenced 0 —
picked by `node scripts/plan/promote.mjs due` under
`promote_queue_depth: 2` with 1 open spec), auto-promoted (aged)
`/march` depth promotion.

The digest traced a genuine crash (run `35514877150`,
2026-09-20) that the gate's own "Inspect execution for problem
signals" step correctly flagged (`is_error=true`) but never
filed an issue for. Root cause: the dedupe query at
`.github/workflows/march.yml:471` (`gh issue list --search
'in:title "Cloud march execution had issues" state:open'`) skips
filing whenever **any** open issue with that title prefix
exists — it doesn't distinguish "an actively-relevant open crash
issue" from "a stale one that was triaged weeks ago and left
open by design." Issue `#929` (titled exactly `"Cloud march
execution had issues: 2026-08-25T08:28:04Z"`) carries
`triage:reviewed`, which per `skills/triage.md` means *seen, no
action, stays open* — not a close signal. The moment that
label landed, the gate went silent: 26 days and ~170 ticks
passed with zero new crash issues filed, caught only by the
digest's manual `gh run list` pulse-scan, confirmed again the
next day with 3 more unlogged crash ticks (09-21 update) and
reconfirmed by the live state of the query at 2026-12-04 (still
unchanged, still matching `#929`).

This is the project's own crash-detection safety net, silently
dead since 2026-08-25. The fix is a one-line dedupe-query
narrowing, mirroring the exclusion list `skills/triage.md`
already uses (`-label:triage:reviewed -label:triage:closed
-label:triage:needs-user`) so a triaged-and-shelved issue no
longer blocks the gate from filing a fresh one.

## Design

- **One-line edit**, `.github/workflows/march.yml`, the "Open
  GitHub issue for problematic execution" step (around line 471
  as of this filing): add `-label:triage:reviewed
  -label:triage:closed -label:triage:needs-user` to the
  `gh issue list --search` string, the same exclusion list
  `skills/triage.md`'s own re-scan query already uses (lines
  ~107, ~316). The query becomes:

  ```bash
  existing=$(gh issue list --search 'in:title "Cloud march execution had issues" state:open -label:triage:reviewed -label:triage:closed -label:triage:needs-user' --json number --jq 'length')
  ```

- Scope is exactly this one query. The sibling "Open cloud-failed
  issue if action crashed" step (`march.yml:622`, title prefix
  `"Cloud march tick crashed"`) is a different gate for a
  different failure class (non-zero exit vs. `is_error` inside a
  successful run) and is **not** part of this candidate's
  evidence or scope — leave it untouched.
- No schema, script, or dispatch-logic change. No other file
  carries a duplicate of this query.

### Decisions made upfront (do not ask)

- **Narrow the search, don't change the label policy.** The fix
  does not touch `skills/triage.md`'s definition of
  `triage:reviewed`, and does not retroactively close or
  relabel `#929`. It only stops that issue's continued
  open-and-labeled existence from masking new crashes.
- **Don't fold in the sibling "tick crashed" gate.** That step
  has its own dedupe query with the same shape, but no cited
  evidence here says it has gone stale the same way. Treating it
  is a separate candidate if evidence for it surfaces later.

## Acceptance

- **A1** `.github/workflows/march.yml`'s "Open GitHub issue for
  problematic execution" step's `gh issue list --search` query
  excludes `triage:reviewed`, `triage:closed`, and
  `triage:needs-user`-labeled issues from its existing-open-issue
  check.
- **A2** No other line in that step, and no other step in the
  workflow, changes.
- **A3** `node scripts/plan-check.mjs --since HEAD` green (plan
  structure; this phase touches no verify-gate-relevant source
  path, but the gate still runs per `agents.md` §3 before the
  commit).

## Open questions

None.

## Chunks

Measure: 3 open · 0 closed · next A4

- [ ] **15.1** narrow the crash-issue dedupe query's exclusion list
  · S · closes A1, A2, A3 · needs —
