# ping-function Specification

## Purpose

The `ping-function` capability provides `ping()`, which takes no arguments and returns `'pong'`.

## Requirements

### Requirement: Answer a ping
The module `src/ping.mjs` SHALL export `ping()`, which SHALL declare no parameters and SHALL
return the string `'pong'`.

#### Scenario: A call
- **WHEN** `ping()` is called
- **THEN** it returns `'pong'`

#### Scenario: No parameters
- **WHEN** `ping.length` is read
- **THEN** it is `0`
