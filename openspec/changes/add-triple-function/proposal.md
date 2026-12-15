## Why

The scratch repository has `greet` and `farewell` but no arithmetic. A third small task
(https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/11) gives the workflow conductor a
real run to prove its care turns on.

## What Changes

- Add `src/triple.mjs`, exporting `triple(n)`, which returns `n` multiplied by 3.
- Add `src/triple.test.mjs`, run by `node --test src/`.

## Capabilities

### New Capabilities
- `triple-function`: `triple(n)` returns `n` multiplied by 3.

### Modified Capabilities

None.

## Impact

Two new files under `src/`. No existing code, API or dependency changes.
