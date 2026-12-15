# Thanks Function Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development
> to implement this plan task-by-task.

**Goal:** `src/thanks.mjs` exports `thanks(name)`, which returns `Thanks, <name>!`.

**Architecture:** One ES module with one pure function, next to its `node:test` file, like
`src/farewell.mjs` and `src/farewell.test.mjs`. It does not import from a sibling (see `design.md`).

**Tech Stack:** Node.js ES modules, `node:test`, `node:assert/strict`; no `package.json`.

**Spec:** `specs/thanks-function/spec.md` and `design.md` in this change folder.

## Global Constraints

- No new dependency.
- Outside this change's folder, create only `src/thanks.mjs` and `src/thanks.test.mjs`; modify no existing file (only tick `tasks.md` in this change folder).
- Exact strings: `Thanks, <name>!` for a non-empty name, `Thanks, world!` for a falsy one (`''`, `undefined`, `null`).
- Commits follow Conventional Commits.

## Review Focus

- A blank name (`'  '`) is a name and is kept as it is: `Thanks,   !`. Pinned by Task 1.
- `null` is a missing name, not the text `null`: `Thanks, world!`. Pinned by Task 1.

---

## Task 1: thanks function (tasks.md 1.1 to 1.3)

**Files:**
- Create: `src/thanks.mjs`
- Test: `src/thanks.test.mjs`

**Interfaces:**
- Produces: `export function thanks(name)`, returning a string.

- [ ] **Step 1: Write the failing test** in `src/thanks.test.mjs`

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { thanks } from './thanks.mjs';

test('thanks by name', () => assert.equal(thanks('Ada'), 'Thanks, Ada!'));
test('thanks the world without a name', () => {
  assert.equal(thanks(''), 'Thanks, world!');
  assert.equal(thanks(), 'Thanks, world!');
  assert.equal(thanks(null), 'Thanks, world!');
});
test('keeps a blank name', () => assert.equal(thanks('  '), 'Thanks,   !'));
```

- [ ] **Step 2: See it fail.** Run `node --test src/`. Expected: FAIL, `Cannot find module` for `thanks.mjs`; the other tests still pass.
- [ ] **Step 3: Implement `thanks(name)`** in `src/thanks.mjs`, using `name || 'world'` as `greet` and `farewell` do.
- [ ] **Step 4: See it pass.** Run `node --test src/`. Expected: every test passes, 0 fail.
- [ ] **Step 5: Validate.** Run `openspec validate --all`. Expected: 0 failed. Tick 1.1 to 1.3 in `tasks.md`.
- [ ] **Step 6: Commit**

```bash
git add src/thanks.mjs src/thanks.test.mjs openspec/changes/add-thanks-function/tasks.md
git commit -m "feat: add thanks function"
```
