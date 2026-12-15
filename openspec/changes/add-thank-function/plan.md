# Thank Function Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development
> to implement this plan task-by-task.

**Goal:** `src/thank.mjs` exports `thank(name)`, which returns `Thanks, <name>!`, and `Thanks, friend!`
for an empty or missing name.

**Architecture:** One ES module with one pure function, next to its `node:test` file, like
`src/farewell.mjs` and `src/farewell.test.mjs`. It imports from no sibling module (see `design.md`).

**Tech Stack:** Node.js ES modules, `node:test`, `node:assert/strict`; no `package.json`.

**Spec:** `specs/thank-function/spec.md` and `design.md` in this change folder.

## Global Constraints

- No new dependency.
- Outside this change's folder, create only `src/thank.mjs` and `src/thank.test.mjs`; modify no existing file
  (archiving later adds `openspec/specs/thank-function/spec.md`).
- Exact strings: `Thanks, <name>!` for a non-empty name, `Thanks, friend!` for a falsy one (`''`, `undefined`, `null`).
- Commits follow Conventional Commits.
- Before every push, run `node --test src/` and `openspec validate --all`.

## Review Focus

- A blank name (`'  '`) is a name and is kept as it is: `Thanks,   !`. Pinned by Task 1.
- `null` is a missing name, not the text `null`: `Thanks, friend!`. Pinned by Task 1.

---

## Task 1: thank function (tasks.md 1.1 to 1.3)

**Files:**
- Create: `src/thank.mjs`
- Test: `src/thank.test.mjs`

**Interfaces:**
- Produces: `export function thank(name)`, returning a string.

- [ ] **Step 1: Write the failing test** in `src/thank.test.mjs`

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { thank } from './thank.mjs';

test('thanks by name', () => assert.equal(thank('Ada'), 'Thanks, Ada!'));
test('thanks a friend without a name', () => {
  assert.equal(thank(''), 'Thanks, friend!');
  assert.equal(thank(), 'Thanks, friend!');
  assert.equal(thank(null), 'Thanks, friend!');
});
test('keeps a blank name', () => assert.equal(thank('  '), 'Thanks,   !'));
```

- [ ] **Step 2: See it fail.** Run `node --test src/`. Expected: FAIL, `Cannot find module` for `thank.mjs`; the `greet` and `farewell` tests still pass.
- [ ] **Step 3: Implement `thank(name)`** in `src/thank.mjs`, using `name || 'friend'`.
- [ ] **Step 4: See it pass.** Run `node --test src/`. Expected: every test passes, 0 fail.
- [ ] **Step 5: Validate.** Run `openspec validate --all`. Expected: 0 failed. Tick 1.1 to 1.3 in `tasks.md`.
- [ ] **Step 6: Commit**

```bash
git add src/thank.mjs src/thank.test.mjs openspec/changes/add-thank-function/tasks.md
git commit -m "feat: add thank function"
```
