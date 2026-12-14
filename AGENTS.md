# AGENTS.md

Scratch repository for proving the `project-conductor` task run as a T3 workflow. Nothing here ships.

## Process

1. A task is started on the branch the run named. Open no other branch.
2. Plan with an OpenSpec change opened by `openspec-ff-change`, with the task as its input. Keep the change small: a proposal, one spec, a short design and tasks.
3. Implement with `openspec-apply-change` from the change folder, then archive the change (`openspec archive <name> --yes`) in the same branch.
4. Open a pull request that closes the issue and mark it ready. Commits and the PR title follow Conventional Commits.

The code of a task lives under `src/`, with a test next to it run by `node --test src/`. Run that and `openspec validate --all` before every push; the repository has no CI checks.

## Hook-delivered rules
<!-- hooked-rules:begin -->
- In a conductor run, hand off the phase before you stop; see task-run. — .agents/hooked-rules/repo-conductor-run.md
- Superspec: before each step reread its instructions; decide by openspec/decision-policy.md — .agents/hooked-rules/superspec-reminder.md
<!-- hooked-rules:end -->
