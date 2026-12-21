## 2026-12-20
- Started MEM-014, an owner-approved MEMORY-only automation upgrade. It adds scheduled GitHub lifecycle reconciliation, evidence-gated task archival, sync health and source timestamps, and manual-only Pages deployment. Implementation is in progress; merge and deployment are not authorized yet.

# Changelog

## 2026-12-20
- Archived MEM-013 from the active dashboard after DUN MP3 PR #4 was merged (replacing the stale PR #3 reference). Its handoff report is retained for history and records that real-iPhone, real-audio, and latest-commit browser regression checks were not run. No GitHub Issue was linked to MEM-013; the merged PR remains in GitHub as the permanent code-change record.

## 2026-12-20
- Approved and moved MEM-010 to Done after reviewing the owner's iPhone recording. MEMORY task validation and Pages deployment were already passing on commit 8fbfd319. Occasional GitHub API 403 responses remain documented as a non-blocking limitation; no remediation was included.

## 2026-12-20
- Logged MEM-013, the first Bug Hunt fix: the content-mode pager no longer moves while the Library is open (Mp3 pull request 3). In Review; not tested on a real iPhone.

## 2026-12-20
- Created MEM-012, the Bug Hunt project: it fixes bugs the owner finds on any DUN page and activates when MEM-011 is Done. It is in Backlog and depends on MEM-011.

## 2026-12-20
- Started MEM-006 (DUN makeover). Scope agreed with the owner: TikTok mode layout only, move things and do not add or delete anything.
- MEM-011 now also hides the TikTok-mode lyric lines for now (owner request); the lyric code is kept.
- Logged MEM-011: move the vinyl, name and title to the middle of the screen (Mp3 pull request #2, in Review, headless checks only).

## 2026-12-19
- Added the OVERDRIVE high-rigor development protocol with scoped decomposition, safe parallel role lanes, evidence-based verification, adversarial review, release gates, and transparent closeout.
- Updated AI operating instructions, specialist workflow, README, and pull-request template to use the same process. Recorded MEM-009 and its report.

## 2026-12-19
- Completed a read-only DUN source audit for MEM-003, documenting the current inline room renderer, TikTok Room intro toggle, simple vinyl branch, scene asset path, service-worker cache version, and a stale README.txt reference. Live iPhone behavior remains explicitly untested.

# Changelog

## 2026-12-20
- Added a LIVE WORKSHOP section to the MEMORY dashboard with interactive previews for the three published DUN GLB models, an embedded live DUN website preview, and recent commit activity from both repositories.
- Clarified that repository activity is not a live screen recording or proof of active specialist work.

Meaningful project-memory, workflow, and coordination changes are recorded here. Newest entries go first.

## 2026-12-19
- Fixed the dashboard showing raw CSS text at the top of the page. A merge-conflict fix had left a stray style closing tag in `index.html`, so the new panel styles printed as text.

## 2026-12-19
- Logged MEM-008, the TikTok-mode vinyl and title tweak, with its Mp3 pull request. Status is Review: it was checked in a headless browser only.
- New working rule: every change to the DUN app is logged on this board as a task linked to its pull request.

## 2026-12-19
- Added MEM-007 for the DUN content-mode 3D room intro (walk to table, shelf search, record placed on the turntable, needle drop, zoom-out with lyrics) and its handoff report. Status is Review: it passed headless browser checks only and has not been tested on a real iPhone.
- The dashboard task cards now show each task's work note.
- The dashboard now slides a notification in from the right side when a new pull request is opened. It checks every 2 minutes (every 30 seconds when a token is saved) while the page is open and visible. The first visit only records the existing pull requests, so it does not flood old ones.

## 2026-12-19
- Added an Approve & merge button to each open pull request on the dashboard. It asks for confirmation, then squash-merges into main using a fine-grained GitHub token the owner saves in their own browser. Without a token it does nothing.

## 2026-12-19
- Added a 3D ROOM INTRO panel to the MEMORY dashboard. It plays the DUN content-mode intro in the browser (walk to the table, shelf search, record onto the turntable, needle drop, zoom-out) with Replay, Skip to needle and Fast x2 buttons. The scene file loads from the live DUN site on first play. There is no audio.
- Added `dunscene.js`, the renderer used by the panel.

## 2026-12-19
- Created the initial MEMORY repository documentation structure.
- Defined the Project Manager → specialist roles → Integration → Final Testing → DUN ZIP workflow.
- Defined the failed-test loop: Final Testing reports the exact problem to the Project Manager, who reassigns the work to the appropriate specialist.
- Kept the MEMORY repository separate from the DUN application repository.

# Changelog

## 2026-12-19
- Added AI and Specialist Instructions to define how assistants claim tasks, follow handoffs, update statuses, and report work honestly.
- Added a dependency-free Python validator for task structure, unique IDs, failure routing, and Final Testing gates.
- Added a GitHub Actions workflow to run task validation when relevant files change.
- Expanded the task schema with explicit final-test requirements and added MEM-005 to verify the automation.
- Updated the Kanban board and README to document the new workflow.

## 2026-12-20
- Strengthened the task validator to check `KANBAN.md` against `tasks.json`, including missing, duplicate, unknown, and incorrectly placed task entries.
- Updated GitHub Actions to run synchronization validation whenever either task data or the Kanban board changes.
- Clarified MEM-004 acceptance criteria and evidence links.

## 2026-12-20
- Completed MEM-001 repository structure audit; confirmed required root files and folders are present and every repository-relative README link resolves.

- 2026-12-20: MEM-013 updated with an explicit rule and code guard keeping Library-origin playback out of the 3D Room Intro; PR #3 remains open pending latest-commit regression and device testing.
