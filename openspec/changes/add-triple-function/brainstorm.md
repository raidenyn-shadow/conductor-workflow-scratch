## Design Summary

Input and design approval: the task of https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/11.

Reconciled with `main` at 0f33d89: `src/` holds `greet.mjs`, `farewell.mjs` and their tests, and nothing
named `triple` exists, so nothing of the task exists yet and nothing conflicts with it.

- `src/triple.mjs` exports `triple(n)`, which returns `n` multiplied by 3.
- `src/triple.test.mjs` proves it with `node:test`, run by `node --test src/`: `triple(4)` is `12`,
  `triple(0)` is `0`, `triple(-2)` is `-6`.

No dependency is added. Nothing else in the repository changes, apart from this change's OpenSpec files.

## Alternatives Considered

### Alternative A: plain `n * 3`
- **Approach**: `export function triple(n) { return n * 3; }`
- **Pros**: one line; exactly the task; no input policy to invent
- **Cons**: none for the task
- **Why not chosen**: chosen; see Agreed Approach

### Alternative B: validate the argument
- **Approach**: throw a `TypeError` for a non-number
- **Pros**: fails loudly on misuse
- **Cons**: behaviour the task does not ask for, more code and tests
- **Why not chosen**: beyond the task's outcome and acceptance criteria

## Agreed Approach

Alternative A: the smallest module that returns `n * 3`.

## Key Decisions

- The three acceptance values (`4` → `12`, `0` → `0`, `-2` → `-6`) are the whole test set; `n * 3` gives each exactly.
- Non-number input is not handled; the task asks for no input policy.

## Review mode

Mode: batch
Source: criteria
- Scope (2 or fewer capabilities): holds — one new capability, `triple-function`
- No breaking spec change: holds — only added requirements
- No migration: holds — new files only
- Small work (8 or fewer checkboxes): holds — 3 expected
- No sensitive area: holds — a pure arithmetic function and its test
Re-check: holds
Batched review: 1 rounds, clean

## Decided without you

- Review mode: `batch` (by the criteria).
- Reviewer: opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for planning reviews (owner instruction: "Use opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for review.")
- Re-check: holds
- Batched review: 1 rounds, clean
- Batched review low findings, not fixed: the red step fails on the missing module rather than an assertion (as in the farewell change; one-line function).
- Non-number input is left unhandled: the task asks for no input policy.
- Apply, whole-branch review: round 1/1, head ddf37ea, 0 critical, 0 high, 2 low.
- Apply, whole-branch review low findings, not fixed (cap reached, no round left to
  re-review a fix): the RED step proves a missing module rather than a failing assertion
  (as listed for the batched review); the committed test set pins only the three spec
  values, so a fractional input (`triple(1.5)` is `4.5`) is correct but unasserted.

## Open Questions

None.
