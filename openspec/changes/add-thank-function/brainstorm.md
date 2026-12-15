## Design Summary

Input and design approval: the task of https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/8.

Reconciled with `main` at 6134c2e: `src/` holds `greet.mjs`, `farewell.mjs` and their tests, and
nothing named `thank` exists, so nothing of the task exists yet and nothing conflicts with it.

- `src/thank.mjs` exports `thank(name)`: `Thanks, <name>!`, and `Thanks, friend!` for an empty or
  missing name.
- `src/thank.test.mjs` proves it with `node:test`, run by `node --test src/`.

No dependency is added. Nothing else in the repository changes, apart from this change's OpenSpec
files and the spec that archiving them adds.

## Alternatives Considered

### Alternative A: fallback with `||`, as `greet` and `farewell` do
- **Approach**: `` `Thanks, ${name || 'friend'}!` `` in its own module
- **Pros**: one line; behaves like the two sibling functions; covers `''`, `undefined` and `null`
- **Cons**: any other falsy value (`0`, `false`) also reads as missing
- **Why not chosen**: chosen; see Agreed Approach

### Alternative B: default parameter
- **Approach**: `thank(name = 'friend')`
- **Pros**: states the fallback in the signature
- **Cons**: covers only `undefined`, so `thank("")` returns `Thanks, !`
- **Why not chosen**: fails the task's acceptance criterion

## Agreed Approach

Alternative A: the smallest module that meets the task's criterion, written the way `src/greet.mjs`
and `src/farewell.mjs` already are.

## Key Decisions

- A missing or empty name is any falsy value; any other string, a blank one included, is used as it
  is (the rule of `greeting-function` and `farewell-function`).
- `thank` lives in its own module and imports from neither sibling: one line is not worth a shared
  helper, and the task keeps other files out of scope.

## Review mode

Mode: batch
Source: criteria
- Scope (2 or fewer capabilities): holds — one new capability, `thank-function`
- No breaking spec change: holds — only added requirements
- No migration: holds — new files only
- Small work (8 or fewer checkboxes): holds — 3 expected
- No sensitive area: holds — a pure string function and its test
Re-check: holds
Batched review: 1 rounds, clean

## Decided without you

- Review mode: `batch` (by the criteria).
- Re-check: holds
- Reviewer: opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for planning reviews (owner instruction: "Use opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for review.")
- A blank name is kept and `null` counts as missing: the task leaves both open, and `greet` and `farewell` do the same.
- Batched review: 1 rounds, clean

## Open Questions

None.
