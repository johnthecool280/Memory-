# MEM-015 — Dashboard GitHub API snapshot

## Status
In Progress — Coding Specialist. Owner-approved MEMORY-only reliability work.

## Problem
The dashboard repeatedly calls GitHub REST endpoints from each visitor's browser. Task data can load while the additional Issues/Pull Requests request fails with HTTP 403. Activity and sync-health panels also poll GitHub endpoints repeatedly.

## Implementation
- The existing authenticated 15-minute sync generates a timestamped snapshot with open issues, open pull requests, recent commits, and workflow-run summaries for MEMORY and DUN.
- Dashboard read-only views and new-PR notifications consume the snapshot rather than polling GitHub REST endpoints from the browser.
- The manual PR merge flow remains separate and still requires the owner's locally stored token and explicit confirmation.
- The dashboard displays snapshot freshness and unavailable states.

## Verification
GitHub Actions validation run #50707690446 passed on commit `213a6b74335d3baccc3bb22611bd0749b1da3918`: dashboard JavaScript syntax, GitHub sync safety/idempotency tests, validator fixtures, and real `tasks.json`/`KANBAN.md` validation. A final small freshness adjustment was made after that run and is awaiting its own validation. Real-iPhone verification is NOT RUN.

## Release gate
No merge or deployment is authorized by this task. Owner review is required after checks complete.
