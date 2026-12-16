# triple-function Specification

## Purpose

The `triple-function` capability provides `triple(n)`, which multiplies a number by 3.

## Requirements

### Requirement: Triple a number
The module `src/triple.mjs` SHALL export `triple(n)`, which SHALL return `n` multiplied by 3.

#### Scenario: A positive number
- **WHEN** `triple(4)` is called
- **THEN** it returns `12`

#### Scenario: Zero
- **WHEN** `triple(0)` is called
- **THEN** it returns `0`

#### Scenario: A negative number
- **WHEN** `triple(-2)` is called
- **THEN** it returns `-6`
