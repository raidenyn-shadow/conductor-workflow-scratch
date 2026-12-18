## Why

The Pilot refresh milestone of the accepted RFC "Add a pong helper" asks for one small function, so the
workflow conductor has a real task to run end to end
(https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/25).

## What Changes

- Add `src/pong.mjs`, exporting `pong()`, which takes no arguments and returns `'ping'`.
- Add `src/pong.test.mjs`, run by `node --test src/`.

## Capabilities

### New Capabilities
- `pong-function`: `pong()` returns `'ping'`.

### Modified Capabilities

None.

## Impact

Two new files under `src/`. No existing code, API or dependency changes.
