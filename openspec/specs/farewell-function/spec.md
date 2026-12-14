# farewell-function Specification

## Purpose

The `farewell-function` capability provides `farewell(name)`, which says goodbye to a name or the world.

## Requirements

### Requirement: Farewell by name
The module `src/farewell.mjs` SHALL export `farewell(name)`, which SHALL return `Goodbye, <name>!`
for a non-empty name.

#### Scenario: A name is given
- **WHEN** `farewell("Ada")` is called
- **THEN** it returns `Goodbye, Ada!`

### Requirement: Farewell without a name
`farewell` SHALL return `Goodbye, world!` when the name is empty or missing, that is, falsy (`''`,
`undefined`, `null`). Any other string, a blank one included, MUST be used as it is.

#### Scenario: Empty name
- **WHEN** `farewell("")` is called
- **THEN** it returns `Goodbye, world!`

#### Scenario: Missing name
- **WHEN** `farewell()` is called
- **THEN** it returns `Goodbye, world!`

#### Scenario: Null name
- **WHEN** `farewell(null)` is called
- **THEN** it returns `Goodbye, world!`

#### Scenario: Blank name
- **WHEN** `farewell("  ")` is called
- **THEN** it returns `Goodbye,   !`
