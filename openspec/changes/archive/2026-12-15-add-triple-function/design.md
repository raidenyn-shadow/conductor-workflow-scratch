## Context

`src/greet.mjs` and `src/farewell.mjs` each export one pure function, with a `node:test` file next to
them using `node:assert/strict`. The repository has no `package.json` and no dependency; `.mjs` files run
as ES modules.

## Goals / Non-Goals

**Goals:**
- `triple(n)` in `src/triple.mjs`, proved by `src/triple.test.mjs`.

**Non-Goals:**
- Any change to other files outside this change's own OpenSpec files.
- Handling of non-number input.

## Decisions

- **Plain `n * 3`**, over validating the argument: the task asks for the product only, and a validation
  policy (throw, coerce, return `NaN`) would be behaviour no document fixes.
- **Own module, no shared helper**: there is nothing to share.

## Risks / Trade-offs

- [A non-number argument gives JavaScript's own coercion result] → out of scope by the task; no caller
  exists.

## Migration Plan

None: new files only.

## Open Questions

None.
