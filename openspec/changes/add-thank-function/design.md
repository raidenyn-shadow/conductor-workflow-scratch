## Context

`src/greet.mjs` and `src/farewell.mjs` each export one function with a `name || 'world'` fallback,
each covered by a `node:test` file using `node:assert/strict`. The repository has no `package.json`
and no dependency; `.mjs` files run as ES modules.

## Goals / Non-Goals

**Goals:**
- `thank(name)` in `src/thank.mjs`, proved by `src/thank.test.mjs`.

**Non-Goals:**
- Any change to `greet`, `farewell`, or any file other than the two new `src/thank` files, this
  change's own OpenSpec files and the spec that archiving it adds.

## Decisions

- **`name || 'friend'`**, over a default parameter: a default parameter covers only `undefined`, so
  `thank("")` would return `Thanks, !`. The `||` form is what `greet` and `farewell` use.
- **No shared helper** with the sibling modules: the duplication is one line, and the task keeps
  other files out of scope.

## Risks / Trade-offs

- [A falsy non-string such as `0` reads as a missing name] → the function takes a name string, and
  the sibling functions behave the same.

## Migration Plan

None: new files only.

## Open Questions

None.
