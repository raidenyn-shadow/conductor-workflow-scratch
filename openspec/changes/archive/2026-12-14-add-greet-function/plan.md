# Greet Function Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development
> to implement this plan task-by-task.

**Goal:** Add `greet(name)` with its test, and a slow check that runs the tests after 150 seconds.

**Architecture:** One ES module under `src/` with its `node:test` file beside it. One standalone
Node script under `scripts/` that sleeps and then spawns the test runner.

**Tech Stack:** Node 26, `node:test`, `node:assert/strict`, `node:timers/promises`,
`node:child_process`. No dependency and no `package.json`.

**Spec:** `openspec/changes/add-greet-function/specs/greeting-function/spec.md` (design:
`openspec/changes/add-greet-function/design.md`)

## Global Constraints

- Only `src/greet.mjs`, `src/greet.test.mjs` and `scripts/slow-check.mjs` are added outside `openspec/`.
- Commit messages follow Conventional Commits.
- `node --test src/` and `openspec validate --all` pass before every push.
- A command that runs the slow check needs a timeout of at least 5 minutes, or runs in the background.

## Review Focus

- `greet(null)` returns `Hello, world!` (Task 1 test).
- `greet("  ")` keeps the spaces as a name: `Hello,   !` (Task 1 test).
- The slow check started from another directory still runs the repository's tests (Task 2, step 3).
- A failing test makes the slow check exit non-zero (Task 2, step 2).

---

## Task 1: Greeting function

**Files:**
- Create: `src/greet.mjs`
- Test: `src/greet.test.mjs`

**Interfaces:**
- Produces: `export function greet(name)`, a named export returning a string

- [ ] **Step 1:** Write `src/greet.test.mjs`, importing `{ greet }` from `./greet.mjs`, with these
  `assert.equal` checks:

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { greet } from './greet.mjs';

test('greets by name', () => assert.equal(greet('Ada'), 'Hello, Ada!'));
test('greets the world without a name', () => {
  assert.equal(greet(''), 'Hello, world!');
  assert.equal(greet(), 'Hello, world!');
  assert.equal(greet(null), 'Hello, world!');
});
test('keeps a blank name', () => assert.equal(greet('  '), 'Hello,   !'));
```

- [ ] **Step 2:** Run `node --test src/`. Expected: FAIL, `Cannot find module` for `greet.mjs`.
- [ ] **Step 3:** Implement `greet(name)` in `src/greet.mjs`, falling back with `name || 'world'`.
- [ ] **Step 4:** Run `node --test src/`. Expected: 3 passing, 0 failing.
- [ ] **Step 5:** Tick 1.1 and 1.2 in `tasks.md`, then commit `feat: add greet function`.

## Task 2: Slow check

**Files:**
- Create: `scripts/slow-check.mjs`

**Interfaces:**
- Consumes: the tests under `src/`
- Produces: `node scripts/slow-check.mjs`, exit status that of `node --test src/`

- [ ] **Step 1:** Write `scripts/slow-check.mjs`: `await setTimeout(150_000)` from
  `node:timers/promises`, then
  `spawnSync(process.execPath, ['--test', 'src/'], { cwd, stdio: 'inherit' })`, where `cwd` is the
  parent of the script's folder (`fileURLToPath(new URL('..', import.meta.url))`). Set
  `process.exitCode` to the child's `status ?? 1`.
- [ ] **Step 2:** Change `'Hello, Ada!'` in the test to `'Hello, Eve!'`, run
  `node scripts/slow-check.mjs` (timeout of at least 5 minutes, or in the background). Expected:
  exit 1. Then restore with `git checkout -- src/greet.test.mjs`.
- [ ] **Step 3:** On the restored tree, from `src/`, run `time node ../scripts/slow-check.mjs` (same
  timeout rule). Expected: at least 150 seconds, 3 passing, exit 0.
- [ ] **Step 4:** Tick 2.1 and 2.2 in `tasks.md`, then commit `feat: add slow check`.
