# Farewell Function Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development
> to implement this plan task-by-task.

**Goal:** `src/farewell.mjs` exports `farewell(name)`, which returns `Goodbye, <name>!`.

**Architecture:** One ES module with one pure function, next to its `node:test` file, like
`src/greet.mjs` and `src/greet.test.mjs`. It does not import from `greet.mjs` (see `design.md`).

**Tech Stack:** Node.js ES modules, `node:test`, `node:assert/strict`; no `package.json`.

**Spec:** `specs/farewell-function/spec.md` and `design.md` in this change folder.

## Global Constraints

- No new dependency.
- Outside this change's folder, create only `src/farewell.mjs` and `src/farewell.test.mjs`; modify no existing file.
- Exact strings: `Goodbye, <name>!` for a non-empty name, `Goodbye, world!` for a falsy one (`''`, `undefined`, `null`).
- Commits follow Conventional Commits.

## Review Focus

- A blank name (`'  '`) is a name and is kept as it is: `Goodbye,   !`. Pinned by Task 1.
- `null` is a missing name, not the text `null`: `Goodbye, world!`. Pinned by Task 1.

---

## Task 1: farewell function (tasks.md 1.1 to 1.3)

**Files:**
- Create: `src/farewell.mjs`
- Test: `src/farewell.test.mjs`

**Interfaces:**
- Produces: `export function farewell(name)`, returning a string.

- [ ] **Step 1: Write the failing test** in `src/farewell.test.mjs`

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { farewell } from './farewell.mjs';

test('says goodbye by name', () => assert.equal(farewell('Ada'), 'Goodbye, Ada!'));
test('says goodbye to the world without a name', () => {
  assert.equal(farewell(''), 'Goodbye, world!');
  assert.equal(farewell(), 'Goodbye, world!');
  assert.equal(farewell(null), 'Goodbye, world!');
});
test('keeps a blank name', () => assert.equal(farewell('  '), 'Goodbye,   !'));
```

- [ ] **Step 2: See it fail.** Run `node --test src/`. Expected: FAIL, `Cannot find module` for `farewell.mjs`; the `greet` tests still pass.
- [ ] **Step 3: Implement `farewell(name)`** in `src/farewell.mjs`, using `name || 'world'` as `greet` does.
- [ ] **Step 4: See it pass.** Run `node --test src/`. Expected: every test passes, 0 fail.
- [ ] **Step 5: Validate.** Run `openspec validate --all`. Expected: 0 failed. Tick 1.1 to 1.3 in `tasks.md`.
- [ ] **Step 6: Commit**

```bash
git add src/farewell.mjs src/farewell.test.mjs openspec/changes/add-farewell-function/tasks.md
git commit -m "feat: add farewell function"
```
