# Ping Function Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development
> to implement this plan task-by-task.

**Goal:** `ping()` from `src/ping.mjs` returns `'pong'`, proved by `node --test src/`.

**Architecture:** One ES module with one function and a `node:test` file beside it, copying the
layout of `src/triple.mjs` and `src/triple.test.mjs`.

**Tech Stack:** Node.js ES modules, `node:test`, `node:assert/strict`.

**Spec:** `openspec/changes/add-ping-function/specs/ping-function/spec.md` (with `design.md`)

## Global Constraints

- `ping()` declares no parameters and returns the string `'pong'`.
- No new dependencies.
- No code or document change outside `src/`, apart from this change's own `openspec/` files.
- Do not change `greet`, `farewell` or `triple`, or their tests.
- Commits follow Conventional Commits.

## Review Focus

None: `ping()` takes no input, and both spec scenarios have a test.

---

## Task 1: Ping function

**Files:**
- Create: `src/ping.mjs`
- Test: `src/ping.test.mjs`

**Interfaces:**
- Consumes: nothing.
- Produces: `export function ping()` returning `'pong'`.

- [ ] **Step 1: Write the failing test** in `src/ping.test.mjs`

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ping } from './ping.mjs';

test('answers pong', () => assert.equal(ping(), 'pong'));
test('declares no parameters', () => assert.equal(ping.length, 0));
```

- [ ] **Step 2: Run it and see it fail.** Run: `node --test src/`. Expected: FAIL, `src/ping.mjs`
  not found.
- [ ] **Step 3: Implement** `export function ping()` in `src/ping.mjs`.
- [ ] **Step 4: Run it and see it pass.** Run: `node --test src/`. Expected: 12 tests, 0 failures.
- [ ] **Step 5: Run** `openspec validate --all`. Expected: every item passes.
- [ ] **Step 6: Commit** `src/ping.mjs`, `src/ping.test.mjs` and the ticked `tasks.md` as
  `feat: add a ping function`.
