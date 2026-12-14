## Why

The scratch repository has no code yet. The first real run of the workflow conductor needs a small
task to carry from issue to merged pull request: a greeting function with a test, and a deliberately
slow check that gives the run something to wait for.

## What Changes

- Add `src/greet.mjs`, exporting `greet(name)`.
- Add its test `src/greet.test.mjs`, run by `node --test src/`.
- Add `scripts/slow-check.mjs`, which waits 150 seconds and then runs `node --test src/`.

## Capabilities

### New Capabilities
- `greeting-function`: what `greet(name)` returns, and the slow check that runs its tests.

### Modified Capabilities

## Impact

Three new files under `src/` and `scripts/`. No dependency, no existing code and no CI is touched.
