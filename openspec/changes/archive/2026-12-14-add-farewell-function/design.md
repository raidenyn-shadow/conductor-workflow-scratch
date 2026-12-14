## Context

`src/greet.mjs` exports `greet(name)` with a `name || 'world'` fallback, and `src/greet.test.mjs`
covers it with `node:test` and `node:assert/strict`. The repository has no `package.json` and no
dependency; `.mjs` files run as ES modules.

## Goals / Non-Goals

**Goals:**
- `farewell(name)` in `src/farewell.mjs`, proved by `src/farewell.test.mjs`.

**Non-Goals:**
- Any change to `greet`, the slow check, or other files outside this change's own OpenSpec files.

## Decisions

- **Same missing-name rule as `greet`** (`name || 'world'`), over a bare template literal: a bare one
  returns `Goodbye, undefined!` and makes the two sibling functions disagree. A default parameter is
  not enough either: it covers only `undefined`, not `''` or `null`.
- **No shared helper** with `greet.mjs`: the duplication is one line, and the task keeps other files
  out of scope.

## Risks / Trade-offs

- [The fallback is beyond the task's one sentence] → it changes no result for a non-empty name, and it is
  listed in the pull request under "Decided without you".

## Migration Plan

None: new files only.

## Open Questions

None.
