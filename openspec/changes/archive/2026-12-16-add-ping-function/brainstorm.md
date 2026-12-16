## Design Summary

Add `src/ping.mjs`, an ES module exporting `ping()`, which takes no arguments and returns the
string `'pong'`, with `src/ping.test.mjs` beside it, run by `node --test src/`.

Input: task file in issue
https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/19, which is the design
approval. It implements the RFC decision "Ping helper shape"
(`openspec/design/archive/2026-12-pilot-planning/rfc-pilot-planning.md`).

Reconciled with the code on this branch: the task has no dependencies, start conditions or
assumptions; `src/ping.mjs` does not exist; `src/triple.mjs` and `src/triple.test.mjs` give the
layout the task names; `node --test src/` passes 10 tests before the change.

Acceptance criteria:

- `ping()` returns `'pong'`, proved by `src/ping.test.mjs`.
- `ping.length` is `0`, proved by a case in `src/ping.test.mjs`.
- `node --test src/` and `openspec validate --all` pass.

Out of scope: network behavior, arguments or configuration; changes to `greet`, `farewell` or
`triple`; any change outside `src/` (the planning files under `openspec/` are the process's own);
new dependencies.

## Alternatives Considered

### Alternative A: Function declaration in its own module
- **Approach**: `export function ping() { return 'pong'; }`, the layout of `src/triple.mjs`.
- **Pros**: matches the existing modules; `ping.length` is `0`.
- **Cons**: none found.

### Alternative B: Exported constant arrow function
- **Approach**: `export const ping = () => 'pong';`
- **Pros**: one line.
- **Cons**: differs from the existing modules.
- **Why not chosen**: the task names `src/triple.mjs` as the layout to copy.

### Alternative C: Network ping
- **Approach**: ping a host and report the answer.
- **Pros**: a real reachability check.
- **Cons**: needs arguments and network behavior.
- **Why not chosen**: the RFC abandons it and lists it as a non-goal.

## Agreed Approach

Alternative A.

## Key Decisions

- `ping()` takes no arguments and returns `'pong'` (RFC decision, not reopened).
- New capability `ping-function`, named like `triple-function`.

## Review mode

Mode: batch
Source: criteria
- Scope (2 or fewer capabilities): holds — one new capability, `ping-function`
- No breaking spec change: holds — only an added requirement
- No migration: holds — no data, config or install change
- Small work (8 or fewer checkboxes): holds — 3 in tasks.md
- No sensitive area: holds — a pure function returning a constant; no Ask or Stop row applies
Re-check: holds
Batched review: 1 rounds, clean

## Decided without you

- Review mode: `batch` (criteria).
- Re-check: holds
- Batched review: 1 rounds, clean
- Reviewer: claudeAgent/claude-opus-5-5#medium for planning reviews (owner instruction: "Use claudeAgent/claude-opus-5-5#medium for review.")
- Task 1 review: 1 round, reviewer claudeAgent/claude-opus-5-5#medium, clean (0 critical, 0 high, 0 low)
- Apply, whole-branch review: round 1/1, head 201c0cd, 0 critical, 0 high, 0 low, reviewer claudeAgent/claude-opus-5-5#medium (cap 1, effective cap 1; clean, so no re-review round)
- Head review: 1 rounds, reviewer claudeAgent/claude-opus-5-5#medium, clean, head 3e55155c5764b755b993ff71f6aeb7b08e0b67fa

## Open Questions

None.
