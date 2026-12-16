## Context

`src/triple.mjs` and its neighbours each export one pure function, with a `node:test` file next to them
using `node:assert/strict`. The repository has no `package.json` and no dependency; `.mjs` files run as ES
modules. The RFC decision "Pong helper shape" fixes the shape: no arguments, one constant return.

## Goals / Non-Goals

**Goals:**
- `pong()` in `src/pong.mjs`, proved by `src/pong.test.mjs`.

**Non-Goals:**
- Network behavior, arguments or configuration.
- Any change to `greet`, `farewell`, `triple`, or to files outside `src/` other than this change's own
  OpenSpec files.

## Decisions

- **A function returning the literal `'ping'`**, over an exported constant: the RFC names `pong()`.
- **Own module, no shared helper**: there is nothing to share.

## Risks / Trade-offs

- [A caller passes an argument] → it is ignored; the RFC's non-goals exclude arguments.

## Migration Plan

None: new files only.

## Open Questions

None.
