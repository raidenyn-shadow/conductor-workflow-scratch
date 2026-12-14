## 1. Greeting function

- [x] 1.1 Write the failing test `src/greet.test.mjs` for a given, an empty, a missing (`undefined`, `null`) and a blank name
- [x] 1.2 Add `src/greet.mjs` exporting `greet(name)` until `node --test src/` passes

## 2. Slow check

- [x] 2.1 Add `scripts/slow-check.mjs`: wait 150 seconds, run `node --test src/`, exit with its status
- [x] 2.2 Run `node scripts/slow-check.mjs` and see it pass, before the pull request is opened

After the last task: write the receipt and verify as the `apply:` block of `openspec/schemas/superspec/schema.yaml` says.
