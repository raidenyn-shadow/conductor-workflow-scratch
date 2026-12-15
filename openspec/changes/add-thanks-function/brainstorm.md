## Design Summary

Input and design approval: the task of https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/9.

Reconciled with `main` at 6134c2e: `src/` holds `greet.mjs`, `farewell.mjs` and their tests, and nothing named
`thanks` exists, so nothing of the task exists yet and nothing conflicts with it.

- `src/thanks.mjs` exports `thanks(name)`: `Thanks, <name>!`, and `Thanks, world!` for an empty or missing name.
- `src/thanks.test.mjs` proves it with `node:test`, run by `node --test src/`.

No dependency is added. Nothing else in the repository changes, apart from this change's OpenSpec files.

## Alternatives Considered

### Alternative A: fallback with `||`, as `greet` and `farewell` do
- **Approach**: `` `Thanks, ${name || 'world'}!` `` in its own module
- **Pros**: one line; behaves like the sibling functions; never returns `Thanks, undefined!`
- **Cons**: the task does not ask for a fallback
- **Why not chosen**: chosen; see Agreed Approach

### Alternative B: no fallback
- **Approach**: `` `Thanks, ${name}!` ``
- **Pros**: nothing beyond the task's one sentence
- **Cons**: `thanks()` returns `Thanks, undefined!`, unlike its siblings
- **Why not chosen**: a visibly broken string for a missing name, and sibling functions that disagree

## Agreed Approach

Alternative A: the smallest module that returns the task's string and treats a missing name the way
`src/greet.mjs` and `src/farewell.mjs` already do.

## Key Decisions

- A missing or empty name is any falsy value, and thanks the world; any other string, a blank one included,
  is used as it is (the rule of `greeting-function` and `farewell-function`).
- `thanks` lives in its own module and does not import from a sibling: one line is not worth a shared helper,
  and the task keeps other files out of scope.

## Review mode

Mode: batch
Source: criteria
- Scope (2 or fewer capabilities): holds — one new capability, `thanks-function`
- No breaking spec change: holds — only added requirements
- No migration: holds — new files only
- Small work (8 or fewer checkboxes): holds — 3 expected
- No sensitive area: holds — a pure string function and its test
Re-check: holds
Batched review: 1 rounds, clean

## Decided without you

- Review mode: `batch` (by the criteria).
- Re-check: holds
- Batched review: 1 rounds, clean
- Batched review low findings, not fixed: the proposal and brainstorm summary describe the blank-name rule less fully than the spec; the spec's "falsy" gloss lists only `''`, `undefined`, `null` (design and plan pin `name || 'world'`).
- Reviewer: opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for planning reviews (owner instruction: "Use opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for review.")
- Reviewer: opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for apply reviews, head review (owner instruction: "Use opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for review.")
- A missing or empty name returns `Thanks, world!`: the task leaves it open, and `greet` and `farewell` do the same.

## Open Questions

None.
