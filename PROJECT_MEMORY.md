# DUN — Project Memory

## Purpose
This repository is the shared source of truth for DUN project context, decisions, tasks, specialist handoffs, assets, and test reports. It exists so the user and any authorized AI coding tools can understand the project without repeatedly re-explaining it.

## Project
- **Name:** DUN
- **Type:** Music-player web app
- **Main application repository:** https://github.com/johnthecool280/Mp3
- **This repository:** https://github.com/johnthecool280/Memory-
- **Development context:** The user primarily works from an iPhone. Keep instructions practical for mobile use.
- **Important boundary:** This MEMORY repository is separate from the DUN application repository. Do not modify the app repository unless the user explicitly asks.

## Current goal
Build and maintain a reliable shared project-memory and Kanban workflow. Keep project facts, decisions, task status, and evidence up to date.

## Working rules
1. Read this file, `SPECIALISTS.md`, and `KANBAN.md` before starting project work.
2. Check the latest repository state before editing. Do not overwrite newer work.
3. Do not invent files, test results, completed work, or capabilities.
4. Record important decisions and meaningful changes in `CHANGELOG.md`.
5. Every task should have an owner role, status, priority, acceptance criteria, and a clear handoff when applicable.
6. Keep task notes concise but sufficient for another tool or specialist to continue.
7. Do not store passwords, API keys, tokens, private personal data, or other secrets in this repository.
8. Treat the DUN app repository as the source for application code; this repository stores coordination and project knowledge.
9. Every change made to the DUN app must also be logged here as a task on the board, linked to its pull request in the app repository (set `pull_request_url`), so the owner can see and control it from the dashboard. This is a standing instruction from the owner.

## Known project context
DUN has been discussed as a music-player web app with audio playback, a library, lyrics/LRC support, album-art or vinyl presentation, and visual/3D scene work. These are historical project areas, not claims that every feature currently works. Verify the current code and behavior before reporting status.

## Status policy
Use evidence-based statuses:
- **Backlog:** captured but not ready.
- **To Do:** defined and ready to start.
- **In Progress:** someone is actively working on it.
- **Review:** work is ready for review or specialist verification.
- **Blocked:** cannot proceed; explain the blocker.
- **Done:** acceptance criteria have been met and evidence is recorded.

## Handoff format
Each handoff should state:
- Task ID and title
- Current status
- What changed
- Files/paths affected
- Checks performed and results
- Known problems or risks
- Exact next action and receiving role
