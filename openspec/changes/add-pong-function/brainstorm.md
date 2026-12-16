## Design Summary

Input and design approval: the task of https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/25
(RFC `openspec/design/archive/2026-12-pilot-refresh/rfc-pilot-refresh.md`, milestone Pilot refresh).

Reconciled with `main` at 031373d: `src/` holds `greet.mjs`, `farewell.mjs`, `triple.mjs` and their tests,
and nothing named `pong` exists. The task depends on no other task, has no start condition and no
assumption in force, so nothing differs from it in scope, criteria or contracts.

- `src/pong.mjs` exports `pong()`, which takes no arguments and returns `'ping'`.
- `src/pong.test.mjs` proves it with `node:test`: `pong()` is `'ping'`, `pong.length` is `0`.

No dependency is added. Nothing else in the repository changes, apart from this change's OpenSpec files.

## Alternatives Considered

### Alternative A: a function returning the constant
- **Approach**: `export function pong() { return 'ping'; }`
- **Pros**: exactly the RFC decision "Pong helper shape"; same layout as `src/triple.mjs`
- **Cons**: none for the task
- **Why not chosen**: chosen; see Agreed Approach

### Alternative B: an exported constant
- **Approach**: `export const pong = 'ping';`
- **Pros**: shorter
- **Cons**: not a function, so `pong()` cannot be called
- **Why not chosen**: contradicts the task's outcome and the RFC decision

## Agreed Approach

Alternative A: the smallest module whose `pong()` returns `'ping'`.

## Key Decisions

- The test set is the two acceptance cases, the returned value and `pong.length`.

## Review mode

Mode: batch
Source: criteria
- Scope (2 or fewer capabilities): holds — one new capability, `pong-function`
- No breaking spec change: holds — only added requirements
- No migration: holds — new files only
- Small work (8 or fewer checkboxes): holds — 3 expected
- No sensitive area: holds — a constant function and its test
Re-check: holds
Batched review: 1 rounds, clean

## Decided without you

- Review mode: `batch` (by the criteria).
- Re-check: holds
- Reviewer: opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for planning reviews (owner instruction: "Use opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for review.")
- `AGENTS.md` says the repository has no CI checks, but `.github/workflows/test.yml` runs a `test` job on
  pull requests, which the task's third acceptance criterion names. The workflow is taken as real;
  `AGENTS.md` is outside the task's scope and is not changed.
- Batched review: 1 rounds, clean
- Batched review low findings: fixed, the plan now carries the issue's pull request report list. Not fixed:
  the red step fails on the missing module rather than an assertion (one-line function); the OpenSpec-files
  wording of the non-goal does not name the main spec the archive writes (the plan does). Rejected: the
  reviewer line's scope stays `planning reviews`, the scope `task-run` gives the start instruction's sentence.

## Open Questions

None.
