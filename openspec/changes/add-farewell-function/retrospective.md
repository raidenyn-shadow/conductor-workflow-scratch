# Retrospective — add-farewell-function

## Wins

- The change was small enough that the whole plan (brief, TDD, both reviews) ran end to end in one
  workflow turn sequence with no fix round: task review and whole-branch review both returned
  0 critical, 0 high; `node --test src/` was 6 pass / 0 fail on every run.
- The spec's sharp edge — a blank name (`'  '`) is a name and must stay `Goodbye,   !` — was pinned by an
  explicit test scenario, so the falsy fallback could not silently swallow it.
- `openspec validate --all --json` passed (2 items, 0 failed) on both the task's own run and the verify run.

## Misses

- The three falsy-name scenarios share one `test` block (copied verbatim from the approved plan), so a
  regression in `''` would mask `undefined`/`null`; both reviews raised it as low. Ledgered, not fixed:
  the plan mandated the shape and the whole-branch loop had no round left to re-review a fix.
- The TDD red step was `ERR_MODULE_NOT_FOUND`, not a failing assertion — the plan anticipated this, but
  it is weaker evidence than an assertion failure.

## Plan deviations

- None in files or behavior. The receipt, verify and finalize steps are the flow's own artifacts.
- A review-prompt and whole-branch review both noted the pre-existing `spec/greeting-function` placeholder
  Purpose warning; left untouched as `design.md`'s Non-Goals require.

## Skill/workflow compliance

- `openspec-apply-change` + `subagent-driven-development` (2a): one implementer subagent, task review and
  whole-branch review run as separate read-only CLI children on the run mark's reviewer cell.
- Both review verdict lines were read from the combined output of the CLI children; exit statuses were 0.

## Surprises

- The planning commit had already been pushed by the plan phase, so the feature branch existed on origin
  at `cdefdec` before apply began; `finalize` step 3's `pull --ff-only` was a no-op.
- `openspec validate --all` still reports a warning (not a failure) for `spec/greeting-function`.

## Promote candidates

- Split the falsy-name scenarios into three `test` blocks the next time `src/farewell.test.mjs` is touched.
- Replace the `TBD` Purpose in `openspec/specs/greeting-function/spec.md` in a separate change so
  validation output is warning-free.
