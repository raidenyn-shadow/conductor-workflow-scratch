# RFC: Add a ping helper

| Field | Value |
|---|---|
| Status | Accepted |
| Author | raidenyn-shadow |
| Decider | raidenyn |
| Review by | 2026-12-16 |
| Created / Updated | 2026-12-16 / 2026-12-16 |
| Links | Pilot planning-item proof for raidenyn/agentic-development-skills#189 |

Reading order: Summary and What changes (2 min) · add How it works today, Proposal, Contracts, Milestones, Drawbacks and risks (10 min) · Decisions to approve last.

## Summary

The scratch repository gets one small function, `ping()`, so a workflow conductor planning item has a real milestone to break down and publish. One routine decision is recorded and needs no call.

## Problem and context

The workflow conductor needs a small planning item whose breakdown ends in published tasks. The scratch repository has no ping helper.

## How it works today

`src/` holds `greet.mjs`, `farewell.mjs` and `triple.mjs`, each with a `node --test src/` test. There is no `src/ping.mjs`.

## Goals and non-goals

- **Goals:** `src/ping.mjs` exports `ping()` returning `pong`; `node --test src/` proves it.
- **Non-goals:** network behavior, arguments or configuration.

## What changes

| Component | Today | Proposed | Change | Decision / milestone |
|---|---|---|---|---|
| Functions | No ping helper | `src/ping.mjs` exports `ping()` returning `pong`, proved by `node --test src/` | NEW | Pilot planning |

No UNCHANGED row is needed; only `src/` gains one module and its test.

## Proposal

Add one module `src/ping.mjs` exporting `ping()` returning `pong`, and its test `src/ping.test.mjs`.

> **Needs your call: none.** Routine decision: no arguments, one constant return, recorded in this RFC.

## Contracts

No contract is shared by two or more milestones.

### Left to implementation

- Whether `ping` takes any arguments; the task's implementer leaves it with none in this pilot.

## Alternatives

| Criterion | Proposed | Do nothing |
|---|---|---|
| A planning item can publish a task | Yes | No |

Doing nothing leaves no small milestone to break down for the pilot.

### Abandoned ideas

A network ping: more work and no extra proof for the conductor.

## Drawbacks and risks

None beyond a trivial extra file in the scratch repository.

## Cross-cutting concerns

Not applicable because this is a scratch proof; no security, migration, observability or runtime cost.

## Milestones

| Milestone | Outcome (what works when done) | Produces | Consumes | Depends on | Size |
|---|---|---|---|---|---|
| Pilot planning | `src/ping.mjs` exports `ping()` returning `pong`, proved by `node --test src/` | none | none | none | ~1 PR |

## Decisions to approve

| Decision | In one sentence | Needs your call? | Status | Reason (once agreed) | Argued in |
|---|---|---|---|---|---|
| Ping helper shape | `ping()` takes no arguments and returns `pong`. | routine (this RFC) | agreed | Kept small for the pilot. | Proposal |

## Open questions

None.

## Decision outcome

Accepted on 2026-12-16 by raidenyn for the pilot proof; no conditions.

## Review log

2026-12-16: accepted as a small scratch RFC for pilot planning-item proof.

## Appendix

None.
