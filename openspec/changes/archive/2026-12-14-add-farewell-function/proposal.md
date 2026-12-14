## Why

The scratch repository can greet but not say goodbye. A second small task
(https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/4) gives the workflow
conductor another real run to prove itself on, including a restart of its plan phase.

## What Changes

- Add `src/farewell.mjs`, exporting `farewell(name)`, which returns `Goodbye, <name>!`, and
  `Goodbye, world!` for an empty or missing name.
- Add `src/farewell.test.mjs`, run by `node --test src/`.

## Capabilities

### New Capabilities
- `farewell-function`: `farewell(name)` returns a goodbye to a name or to the world.

### Modified Capabilities

None.

## Impact

Two new files under `src/`. No existing code, API or dependency changes.
