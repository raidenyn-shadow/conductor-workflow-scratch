## Why

The scratch repository can greet and say goodbye but not say thanks. A small task
(https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/8) gives the pilot proof of the
workflow conductor's tick a real run to prove itself on. Nothing here ships.

## What Changes

- Add `src/thank.mjs`, exporting `thank(name)`, which returns `Thanks, <name>!`, and
  `Thanks, friend!` for an empty or missing name.
- Add `src/thank.test.mjs`, run by `node --test src/`.

## Capabilities

### New Capabilities
- `thank-function`: `thank(name)` returns thanks to a name or to a friend.

### Modified Capabilities

None.

## Impact

Two new files under `src/`. No existing code, API or dependency changes.
