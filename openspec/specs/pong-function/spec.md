# pong-function Specification

## Purpose

The `pong-function` capability provides `pong()`, which answers with the constant `ping`.

## Requirements

### Requirement: Answer ping
The module `src/pong.mjs` SHALL export `pong()`, which SHALL declare no parameters and SHALL return the
string `'ping'`.

#### Scenario: Calling pong
- **WHEN** `pong()` is called
- **THEN** it returns `'ping'`

#### Scenario: No declared parameters
- **WHEN** `pong.length` is read
- **THEN** it is `0`
