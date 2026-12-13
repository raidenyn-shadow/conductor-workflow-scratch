# AGENTS.md

Scratch repository for proving the `project-conductor` task run as a T3 workflow. Nothing here ships.

## Process

1. A task is started on the branch the run named. Open no other branch.
2. Plan with an OpenSpec change opened by `openspec-ff-change`, with the task as its input. Keep the change small: a proposal, one spec, a short design and tasks.
3. Implement with `openspec-apply-change` from the change folder, then archive the change (`openspec archive <name> --yes`) in the same branch.
4. Open a pull request that closes the issue and mark it ready. Commits and the PR title follow Conventional Commits.

The code of a task lives under `src/`, with a test next to it run by `node --test src/`. The check `test` runs `node --test src/` and `openspec validate --all` on every pull request.
