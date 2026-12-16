## Why

The scratch repository has no ping helper. The accepted RFC "Add a ping helper" adds one as the
only outcome of its Pilot planning milestone, tracked by issue #19.

## What Changes

- Add `src/ping.mjs` exporting `ping()`, which takes no arguments and returns `'pong'`.
- Add `src/ping.test.mjs`, run by `node --test src/`.

## Capabilities

### New Capabilities
- `ping-function`: `ping()` returns the constant `'pong'`.

### Modified Capabilities

None.

## Impact

Two new files under `src/`. No existing code, API or dependency changes.
