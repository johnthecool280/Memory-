# Specialist Handoff

- **Task ID/title:** MEM-016 — Dashboard and workflow upgrade
- **Sending role:** Coding Specialist
- **Receiving role:** Integration, then Final Testing
- **Status:** Review
- **Date:** 2026-12-21

## Work completed
1. Removed the 3D ROOM INTRO panel, its CSS and script, and `dunscene.js` from the dashboard. The DUN app (`Mp3`) is untouched.
2. Added `scripts/build_board.py`: generates `KANBAN.md` (reusing the Kanban renderer of the 15-minute sync), `CHANGELOG.md` (from `changelog/*.md`, older history kept below a marker) and `START_HERE.md`. `--check` reports stale files. The sync workflow now refreshes these after each run (non-blocking).
3. Fixed a bug in `sync_github.kanban()`: placeholder lines such as "_No completed tasks…_" were treated as notes and re-added every run, so KANBAN.md grew with each pass.
4. Dashboard: merge-readiness badge, "stacked on another branch" warning, suggested merge order and task tag on each open pull request; stale flag for review-stage tasks whose Issue has been quiet 3+ days; owner device checklist (saved in the browser, optionally posted as an Issue comment); "Report a bug" form (private copy or public Issue after confirmation); token auto-expiry after 30 days.
5. CI: `scripts/test_dashboard_page.py` (balanced tags, one style block, no CSS/code text on the page, 3D panel stays removed) and `scripts/test_build_board.py` run in `validate-memory.yml`.
6. Documented DUN pull request previews (`docs/MP3_PR_PREVIEWS.md`, `templates/mp3-pr-preview.yml`). Not installed.

## Files and paths
`index.html`, `dunscene.js` (deleted), `scripts/build_board.py`, `scripts/sync_github.py`, `scripts/test_build_board.py`, `scripts/test_dashboard_page.py`, `.github/workflows/validate-memory.yml`, `.github/workflows/sync-github.yml`, `AGENT_INSTRUCTIONS.md`, `README.md`, `START_HERE.md`, `CHANGELOG.md`, `KANBAN.md`, `changelog/`, `docs/`, `templates/`, `tasks.json`.

## Checks performed
- Validator, validator self-tests, sync tests, generator tests and dashboard JS syntax check all pass locally.
- Page check proven to fail on a reintroduced stray `</style>`.
- Headless Chromium 390x844 with mocked GitHub: no stray text, panel gone, merge badges and order, stacked warning, stale flag, checklist post (bearer token sent, correct body), token expiry removes the key, bug report text, Issue creation blocked without a token.

## Not run
- A real iPhone, the real GitHub API (merge states, comment and Issue creation with a real token), a real Actions run of the changed workflows (`sync-github.yml` new step, `validate-memory.yml`).
- No Issue exists for MEM-016 yet.

## Risks
- The new sync step pushes to `main` as the Actions bot; if branch protection blocks that, the step fails without breaking the sync (`continue-on-error`).
- The checklist and bug form need a token with Issues: Read and write.
