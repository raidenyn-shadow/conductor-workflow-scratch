## Context

`src/` holds one ES module per function with a `node:test` file beside it (`src/triple.mjs`,
`src/triple.test.mjs`). The RFC decision "Ping helper shape" fixes the behavior.

## Goals / Non-Goals

**Goals:**
- `ping()` from `src/ping.mjs` returns `'pong'`, proved by `node --test src/`.

**Non-Goals:**
- Network behavior, arguments or configuration.
- Changes to `greet`, `farewell` or `triple`, or any code or document change outside `src/`.
- New dependencies.

## Decisions

- **A function declaration, `export function ping()`**, as in `src/triple.mjs`. An arrow
  constant would work but differs from the existing modules.
- **No parameters**, so `ping.length` is `0`; a test asserts it.

## Risks / Trade-offs

- None beyond one more small module in a scratch repository.
