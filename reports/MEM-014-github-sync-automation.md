# MEM-014 — GitHub sync automation handoff

- **Task:** MEM-014 — Automate GitHub status sync and dashboard freshness
- **Status:** Review
- **Owner role:** Project Manager
- **Implementation branch:** `overdrive/mem014-github-sync-automation`
- **Related issue:** [#18](https://github.com/johnthecool280/Memory-/issues/18)
- **DUN app repository:** Read-only integration; no DUN files changed.

## Scope implemented

- Added a 15-minute GitHub Actions sync workflow using the short-lived workflow `GITHUB_TOKEN`.
- Reconciles linked PR state from MEMORY and DUN: open, merged, and closed without merge.
- A merged PR does not bypass Final Testing. Tasks requiring a final test move to `final_testing` until a PASS report is recorded.
- Tasks that satisfy their completion gate are moved from `tasks.json` and the active Kanban into `archive/tasks-archive.json`; linked task Issues are closed as completed.
- API read failures fail closed: task/archive/issue changes are not applied when required source reads fail.
- Adds dashboard visibility for the latest sync workflow run, latest commit, latest automated check, latest deployment, and stale/degraded states.
- Changes Pages deployment to manual `workflow_dispatch`, keeping deployment separate from merging.

## Safety and design notes

- Historical task records, evidence, PR links, and merge history are retained in the archive and GitHub.
- Closed-unmerged PRs do not automatically close or archive their tasks.
- The sync excludes its own bot-generated commits from the source-commit display to avoid a self-triggered commit loop.
- Sync metadata is only committed when its underlying source/task data changes; the actual latest sync time is read from GitHub Actions.
- No personal access token is added to source code or browser storage.

## Verification

- Local command: `python scripts/test_github_sync.py`
- Result: **PASS — 5 tests** covering merged PR/final-test gating, completed-task archival and linked issue closure, fail-closed API errors, closed-unmerged behavior, and repeat-run idempotency.
- Local syntax check: `python -m py_compile scripts/sync_github.py scripts/test_github_sync.py` — **PASS**.
- Dashboard JavaScript syntax: **PASS** via `scripts/test_dashboard_js.py` (Node.js `--check` on every inline script block).
- Task/Kanban structural check through GitHub file reads: **PASS — 14 unique task IDs and 14 unique board entries; no missing or extra IDs**.
- GitHub Actions PR validation: **PASS** on commit `b0541b73e807e45d6275317e356098b4204dd9c6` (run [#50702260939](https://github.com/johnthecool280/Memory-/actions/runs/50702260939)). Dashboard JavaScript syntax, sync safety/idempotency tests, validator self-tests, and real task/Kanban validation all passed.
- Live scheduled sync: **NOT RUN** (workflow is on an unmerged branch).
- Dashboard deployment / live iPhone verification: **NOT RUN**. Pages deployment is intentionally manual.

## Remaining work

1. Review the implementation PR and its passing Actions checks.
2. Review the complete diff and fix any failing checks.
3. Ask the owner to approve merge.
4. After merge, ask separately before manually deploying the dashboard.
5. Verify the first scheduled sync and inspect the actual archive/issue updates before reporting activation as successful.
