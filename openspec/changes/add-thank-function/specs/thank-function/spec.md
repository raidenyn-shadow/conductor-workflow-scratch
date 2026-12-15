## Purpose

The `thank-function` capability provides `thank(name)`, which thanks a name or a friend.

## ADDED Requirements

### Requirement: Thanks by name
The module `src/thank.mjs` SHALL export `thank(name)`, which SHALL return `Thanks, <name>!` for a
non-empty name.

#### Scenario: A name is given
- **WHEN** `thank("Ada")` is called
- **THEN** it returns `Thanks, Ada!`

### Requirement: Thanks without a name
`thank` SHALL return `Thanks, friend!` when the name is empty or missing, that is, falsy (`''`,
`undefined`, `null`). Any other string, a blank one included, MUST be used as it is.

#### Scenario: Empty name
- **WHEN** `thank("")` is called
- **THEN** it returns `Thanks, friend!`

#### Scenario: Missing name
- **WHEN** `thank()` is called
- **THEN** it returns `Thanks, friend!`

#### Scenario: Null name
- **WHEN** `thank(null)` is called
- **THEN** it returns `Thanks, friend!`

#### Scenario: Blank name
- **WHEN** `thank("  ")` is called
- **THEN** it returns `Thanks,   !`
