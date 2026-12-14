## Context

`src/` holds only `.gitkeep`; there is no `package.json`, `scripts/` folder or CI. Node 26 runs the
tests with its built-in runner, and `node --test src/` accepts the directory.

## Goals / Non-Goals

**Goals:**
- `greet(name)` and its test.
- A slow check that reports the test result as its own exit status.

**Non-Goals:**
- A package manifest, a command line interface, localisation or input cleaning.

## Decisions

- ES modules (`.mjs`), as the task names the files; no `package.json` is needed.
- `name || 'world'` rather than a default parameter, which would miss the empty string.
- The slow check uses `setTimeout` from `node:timers/promises`, then `spawnSync` of
  `process.execPath` with `--test src/`, `stdio: 'inherit'`, and `cwd` set to the repository root
  (the parent of `scripts/`). It exits with the child's status, or 1 when there is none.

## Risks / Trade-offs

- [The check takes over two minutes, longer than a default command timeout] → run it in the
  background or with a timeout of at least five minutes.
