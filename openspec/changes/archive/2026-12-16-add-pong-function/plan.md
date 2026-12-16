# Pong Function Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development
> to implement this plan task-by-task.

**Goal:** `src/pong.mjs` exports `pong()`, which returns `'ping'`.

**Architecture:** One ES module with one pure function, next to its `node:test` file, like
`src/triple.mjs`.

**Tech Stack:** Node.js ES modules, `node:test`, `node:assert/strict`; no `package.json`.

**Spec:** `specs/pong-function/spec.md` and `design.md` in this change folder.

## Global Constraints

- No new dependency.
- Outside this change's folder, create only `src/pong.mjs` and `src/pong.test.mjs`; modify no existing file
  (the archive step at finalize also adds `openspec/specs/pong-function/`).
- Exact results: `pong()` is `'ping'`, `pong.length` is `0`.
- Commits follow Conventional Commits.
- The pull request body also reports what the issue's "The pull request reports" section lists (evidence per
  acceptance criterion, areas changed, differences, size, effects on later tasks, discovered work).
- Run `node --test src/` and `openspec validate --all` before every push.

## Review Focus

None: `pong()` takes no input, and both spec scenarios are pinned by Task 1.

---

## Task 1: pong function (tasks.md 1.1 to 1.3)

**Files:**
- Create: `src/pong.mjs`
- Test: `src/pong.test.mjs`

**Interfaces:**
- Produces: `export function pong()`, returning the string `'ping'`.

- [ ] **Step 1: Write the failing test** in `src/pong.test.mjs`

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pong } from './pong.mjs';

test('pong answers ping', () => assert.equal(pong(), 'ping'));
test('pong declares no parameters', () => assert.equal(pong.length, 0));
```

- [ ] **Step 2: See it fail.** Run `node --test src/`. Expected: FAIL, `Cannot find module` for `pong.mjs`; the other tests still pass.
- [ ] **Step 3: Implement `pong()`** in `src/pong.mjs`: `export function pong() { return 'ping'; }`
- [ ] **Step 4: See it pass.** Run `node --test src/`. Expected: every test passes, 0 fail.
- [ ] **Step 5: Validate.** Run `openspec validate --all`. Expected: 0 failed. Tick 1.1 to 1.3 in `tasks.md`.
- [ ] **Step 6: Commit**

```bash
git add src/pong.mjs src/pong.test.mjs openspec/changes/add-pong-function/tasks.md
git commit -m "feat: add pong function"
```
