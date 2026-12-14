# greeting-function Specification

## Purpose

TBD — the greeting-function capability provides `greet(name)`, which greets a name or the world,
and the slow check that runs its tests after 150 seconds.

## Requirements

### Requirement: Greeting by name
The module `src/greet.mjs` SHALL export `greet(name)`, which SHALL return `Hello, <name>!` for a
non-empty name.

#### Scenario: A name is given
- **WHEN** `greet("Ada")` is called
- **THEN** it returns `Hello, Ada!`

### Requirement: Greeting without a name
`greet` SHALL return `Hello, world!` when the name is empty or missing, that is, falsy (`''`,
`undefined`, `null`). Any other string, a blank one included, MUST be used as it is.

#### Scenario: Empty name
- **WHEN** `greet("")` is called
- **THEN** it returns `Hello, world!`

#### Scenario: Missing name
- **WHEN** `greet()` is called
- **THEN** it returns `Hello, world!`

### Requirement: Slow check
`scripts/slow-check.mjs` SHALL wait 150 seconds, then run `node --test src/` from the repository
root, and MUST exit non-zero when the tests fail.

#### Scenario: The tests pass
- **WHEN** `node scripts/slow-check.mjs` is run and the tests pass
- **THEN** it takes at least 150 seconds and exits 0

#### Scenario: The tests fail
- **WHEN** `node scripts/slow-check.mjs` is run and a test fails
- **THEN** it exits non-zero
