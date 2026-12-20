# AI and Specialist Operating Instructions

This file is the entry point for any AI assistant, coding tool, or person contributing to DUN through this MEMORY repository.

## Required reading order
1. `README.md`
2. `PROJECT_MEMORY.md`
3. `SPECIALISTS.md`
4. `KANBAN.md` and `tasks.json`
5. The assigned task's linked files, reports, and dependencies

## Before doing work
- Confirm the task exists in `tasks.json`.
- Confirm its status, owner, priority, dependencies, and acceptance criteria.
- Do not start a task owned by another role without Project Manager authorization.
- Check the latest version of relevant files before editing.
- Keep the change limited to the assigned task.
- Never modify the DUN app repository unless the user explicitly authorizes it.

## GitHub Issues and pull requests
- Each active task should have a matching GitHub Issue linked from `tasks.json`.
- Before starting, comment on the task Issue with the role/tool, intended scope, and what you are claiming. Do not silently take over another active claim.
- Keep the Issue updated with progress, blockers, report links, and the final outcome.
- Submit repository changes through a pull request when practical. Use `.github/pull_request_template.md` and include the task ID, linked Issue, changed paths, verification evidence, and handoff report.
- A pull request is proposed work, not proof that the task passed Final Testing. Review and test it before marking the task done.

## Claiming and updating a task
- A task is claimed by changing its status to `in_progress` and recording the responsible person/tool and a short work note.
- Do not claim work that has not started.
- When work is ready, move it to `review` and add a handoff report.
- Integration and Final Testing are separate gates; do not skip them when required.
- Keep `KANBAN.md` synchronized with `tasks.json`.

## Required task fields
Every task must have:
- Unique `id`
- `title`, `owner`, `status`, and `priority`
- `acceptance_criteria` as a non-empty list
- `evidence` as a list, even if empty
- `requires_final_test` as a boolean

## Failure routing
- If Final Testing fails, set status to `failed`.
- Add a report path and set `next_owner` to `Project Manager`.
- The Project Manager must review the report and create or assign the fix.
- Never route a failed task directly from Final Testing to a specialist.
- After the fix, repeat review, integration, and Final Testing as required.
- Never mark a task requiring Final Testing as `done` without a recorded PASS report.

## Reporting honestly
- Distinguish code review, automated checks, manual testing, and actual device testing.
- Record environment and commit where available.
- Say `not tested` when a check was not performed.
- Do not invent screenshots, reports, commits, agent activity, or test results.
- Specialist roles are a coordination model. Do not claim separate agents ran unless they actually did.

## Security
Never commit passwords, API keys, access tokens, private user data, or secrets. Use GitHub's supported secret storage for automation credentials; never put credentials in source files.

## Finish checklist
- [ ] Acceptance criteria addressed
- [ ] Changed paths listed
- [ ] Checks and results recorded truthfully
- [ ] Handoff report created when required
- [ ] `tasks.json` updated
- [ ] `KANBAN.md` synchronized
- [ ] Changelog updated for meaningful workflow or project changes
