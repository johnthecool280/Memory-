# MEM-009 — OVERDRIVE shared workflow upgrade

- **Date:** 2026-12-19
- **Owner:** Project Manager
- **Status:** Complete
- **Scope:** Improve the shared development process in MEMORY. No DUN application code changed.

## Changes
- Added `OVERDRIVE.md` as the high-rigor workflow from request and context review through decomposition, specialist review passes, controlled implementation, verification, adversarial review, integration, and transparent closeout.
- Clarified that role-based parallelism is not evidence of separate AI agents. Parallel work is allowed only for independent work packages with non-overlapping files or agreed interfaces.
- Strengthened AI operating instructions with task claiming, scoped work, branch/PR expectations, evidence, stop conditions, and release authorization.
- Updated the specialist workflow to use the OVERDRIVE protocol while retaining the mandatory Final Testing → Project Manager failure route.
- Updated the README and pull request template so contributors can discover and follow the same process.
- Added this workflow upgrade to the task board.

## Verification
- Reviewed the existing MEMORY workflow, task schema, validator, self-tests, PR template, and dashboard integration before editing.
- Automated validator and negative-case tests are to be run against the committed candidate; results will be recorded in the final handoff.
- No DUN application code was changed.
- No claim is made that independent AI agents were launched or that a live Pages deployment was verified.

## Remaining boundary
The protocol coordinates assistants/tools and people. It does not itself create autonomous agents, execute tasks in the background, or guarantee real-device testing.
