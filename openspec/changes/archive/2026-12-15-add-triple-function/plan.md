# Triple Function Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development
> to implement this plan task-by-task.

**Goal:** `src/triple.mjs` exports `triple(n)`, which returns `n` multiplied by 3.

**Architecture:** One ES module with one pure function, next to its `node:test` file, like
`src/greet.mjs` and `src/farewell.mjs`.

**Tech Stack:** Node.js ES modules, `node:test`, `node:assert/strict`; no `package.json`.

**Spec:** `specs/triple-function/spec.md` and `design.md` in this change folder.

## Global Constraints

- No new dependency.
- Outside this change's folder, create only `src/triple.mjs` and `src/triple.test.mjs`; modify no existing file.
- Exact results: `triple(4)` is `12`, `triple(0)` is `0`, `triple(-2)` is `-6`.
- Commits follow Conventional Commits.

## Review Focus

- `triple(0)` must equal `0` under `assert.equal` (strict, `Object.is`): `0 * 3` is `0`, not `-0`. Pinned by Task 1.

---

## Task 1: triple function (tasks.md 1.1 to 1.3)

**Files:**
- Create: `src/triple.mjs`
- Test: `src/triple.test.mjs`

**Interfaces:**
- Produces: `export function triple(n)`, returning a number.

- [ ] **Step 1: Write the failing test** in `src/triple.test.mjs`

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { triple } from './triple.mjs';

test('triples a positive number', () => assert.equal(triple(4), 12));
test('triples zero', () => assert.equal(triple(0), 0));
test('triples a negative number', () => assert.equal(triple(-2), -6));
```

- [ ] **Step 2: See it fail.** Run `node --test src/`. Expected: FAIL, `Cannot find module` for `triple.mjs`; the other tests still pass.
- [ ] **Step 3: Implement `triple(n)`** in `src/triple.mjs`: `export function triple(n) { return n * 3; }`
- [ ] **Step 4: See it pass.** Run `node --test src/`. Expected: every test passes, 0 fail.
- [ ] **Step 5: Validate.** Run `openspec validate --all`. Expected: 0 failed. Tick 1.1 to 1.3 in `tasks.md`.
- [ ] **Step 6: Commit**

```bash
git add src/triple.mjs src/triple.test.mjs openspec/changes/add-triple-function/tasks.md
git commit -m "feat: add triple function"
```
