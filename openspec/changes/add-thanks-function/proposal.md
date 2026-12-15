## Why

The scratch repository can greet and say goodbye but not give thanks. A small task
(https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/9) gives the workflow conductor a real
run to prove a genuine webhook delivery on.

## What Changes

- Add `src/thanks.mjs`, exporting `thanks(name)`, which returns `Thanks, <name>!`, and `Thanks, world!` for an
  empty or missing name.
- Add `src/thanks.test.mjs`, run by `node --test src/`.

## Capabilities

### New Capabilities
- `thanks-function`: `thanks(name)` returns thanks to a name or to the world.

### Modified Capabilities

None.

## Impact

Two new files under `src/`. No existing code, API or dependency changes.
