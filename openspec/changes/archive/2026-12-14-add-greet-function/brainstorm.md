## Design Summary

Input and design approval: the task of https://github.com/raidenyn-shadow/conductor-workflow-scratch/issues/1.

Reconciled with `main` at 425687f: `src/` holds only `.gitkeep`, there is no `scripts/` folder and
no `package.json`, so nothing of the task exists yet and nothing conflicts with it.

- `src/greet.mjs` exports `greet(name)`: `Hello, <name>!`, and `Hello, world!` for an empty or
  missing name.
- `src/greet.test.mjs` proves it with `node:test`, run by `node --test src/`.
- `scripts/slow-check.mjs` waits 150 seconds, then runs `node --test src/` and exits with its status.

No dependency is added.

## Alternatives Considered

### Alternative A: fallback with `||`
- **Approach**: `` `Hello, ${name || 'world'}!` ``
- **Pros**: one line; covers both the empty and the missing name
- **Cons**: other falsy values such as `null` also greet the world, which the task leaves open
- **Why not chosen**: it was chosen

### Alternative B: default parameter
- **Approach**: `greet(name = 'world')`
- **Pros**: states the default in the signature
- **Cons**: covers only `undefined`; `greet("")` would return `Hello, !`
- **Why not chosen**: fails an acceptance criterion

## Agreed Approach

Alternative A, with the slow check as a plain Node script that sleeps with `node:timers/promises`
and spawns the test runner.

## Key Decisions

- A missing or empty name is any falsy value; a whitespace-only string is a name and is kept as is.
- The slow check runs the tests from the repository root, whatever directory it is started from.
- The 150-second wait is fixed, with no override: the task asks for that duration.

## Review mode

Mode: batch
Source: criteria
- Scope (2 or fewer capabilities): holds — one new capability, `greeting-function`
- No breaking spec change: holds — only added requirements
- No migration: holds — new files only
- Small work (8 or fewer checkboxes): holds — 4
- No sensitive area: holds — a pure string function and a test script
Re-check: holds
Batched review: 1 rounds, clean

## Decided without you

- Review mode: `batch` (by the criteria).
- Re-check: holds
- Batched review: 1 rounds, clean
- Reviewer: opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for planning reviews (owner instruction: "Use opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for review.")
- Reviewer: opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for apply reviews, head review (owner instruction: "Use opencode/ollama-cloud/deepseek-v4.1-flash:1017#high for review.")
- Apply reviews: executor `subagent-driven-development`, reviewer the run mark's cell, started by OpenCode's read-only CLI recipe (`opencode run --standalone --agent probe-reviewer -m ollama-cloud/deepseek-v4.1-flash:1017#high`).
- Apply, task 1 review: 1 round, clean — `Verdict: 0 critical, 0 high, 0 low`, spec compliant, approved.
- Apply, task 2 review: 1 round, clean — `Verdict: 0 critical, 0 high, 2 low`, spec compliant, approved.
- Apply, whole-branch review: round 1 of 1 (cap 1) on `425687f..a1dd9e2`, clean — `Verdict: 0 critical, 0 high, 3 low`, ready to merge. No fix wave: no round was left to re-review a low-fix, so the low findings are ledgered and left as they are.
- Apply, low findings left open (none critical or high): `scripts/slow-check.mjs:8-10` drops `spawnSync`'s `error` field, so a failed spawn exits 1 with no diagnostic; `scripts/slow-check.mjs:8` sets no `timeout`, so a hung test process hangs the slow check; `scripts/slow-check.mjs:5` the 150-second wait prints nothing.
- Head review: 1 rounds, reviewer opencode/ollama-cloud/deepseek-v4.1-flash:1017#high, clean, head 8cafcf6baf05ad49761d7a4b147b3292b8902888.
- Head review, low findings left open (none critical or high; nothing fixed after the round): `openspec/specs/greeting-function/spec.md:5` the living spec's Purpose still begins `TBD —` (the archive sync's TBD placeholder); `scripts/slow-check.mjs:8` `spawnSync` is destructured to `{ status }` only, so a spawn failure exits 1 with no diagnostic; `scripts/slow-check.mjs:8` sets no `timeout`, so a hung test process hangs the slow check; `scripts/slow-check.mjs:5` prints nothing during the 150-second wait. Left as they are: fixing them after verify would change the tree the verification checked, and the head review passed with `Ready to merge? Yes`.
- Head review, declined to judge: non-string names (`0`, `false`, `NaN`) greet the world as any falsy value does; automated coverage of the slow check's two scenarios (the plan deliberately verifies them by recorded manual runs); the design's omitted Migration Plan section and the archived plan's unticked step boxes (planning bookkeeping; `tasks.md` is the tracked checklist); remote PR metadata (title, `Closes` line, draft state), which is not in the review package.

## Open Questions

None.
