## Purpose

The `thanks-function` capability provides `thanks(name)`, which gives thanks to a name or the world.

## ADDED Requirements

### Requirement: Thanks by name
The module `src/thanks.mjs` SHALL export `thanks(name)`, which SHALL return `Thanks, <name>!`
for a non-empty name.

#### Scenario: A name is given
- **WHEN** `thanks("Ada")` is called
- **THEN** it returns `Thanks, Ada!`

### Requirement: Thanks without a name
`thanks` SHALL return `Thanks, world!` when the name is empty or missing, that is, falsy (`''`,
`undefined`, `null`). Any other string, a blank one included, MUST be used as it is.

#### Scenario: Empty name
- **WHEN** `thanks("")` is called
- **THEN** it returns `Thanks, world!`

#### Scenario: Missing name
- **WHEN** `thanks()` is called
- **THEN** it returns `Thanks, world!`

#### Scenario: Null name
- **WHEN** `thanks(null)` is called
- **THEN** it returns `Thanks, world!`

#### Scenario: Blank name
- **WHEN** `thanks("  ")` is called
- **THEN** it returns `Thanks,   !`
