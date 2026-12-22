# MEM-017 — Minor Bugs project

**Application:** DUN MP3  
**Repository:** https://github.com/johnthecool280/Mp3  
**DUN tracking issue:** https://github.com/johnthecool280/Mp3/issues/5  
**MEMORY tracking issue:** https://github.com/johnthecool280/Memory-/issues/23  
**Status:** Backlog — implementation not started  
**Priority:** High

## Project rules

- Inspect the current DUN implementation and trace the real source of each behavior before editing.
- Do not assume the current architecture or apply a superficial UI-only fix.
- Keep each of the four fixes scoped and independently reviewable where practical.
- Do not redesign unrelated UI, remove features, or change unrelated modes.
- Work in a task-specific branch and submit a pull request to `main`.
- Test on iPhone-sized layouts. Clearly distinguish automated/browser checks from real-iPhone checks.
- Record exact changed files, test commands, results, remaining risks, and a handoff report.
- Do not mark the work Done without Final Testing PASS evidence.
- Do not merge or deploy without explicit owner approval.

## MIN-001 — Rename Loudness to Volume and implement real dB gain

### Current problem
The existing Loudness slider does not do what the owner expects. The requested behavior is to change the actual audio level, not another audio property or effect.

### Required behavior
1. Rename the setting and slider label from **Loudness** to **Volume**.
2. Make the slider apply actual audio gain measured in decibels (dB).
3. Moving upward increases gain; moving downward reduces gain.
4. The control must not alter playback speed, pitch, or an unrelated effect.
5. Keep the displayed value consistent with the applied gain and make changes smooth/immediate.
6. Preserve the setting across song changes where appropriate.
7. Prevent unwanted clipping and distortion; document the usable gain range and any limiting behavior.
8. Preserve normal device/system-volume behavior.

### Technical direction
Trace the current audio playback architecture and determine what Loudness currently controls. Use an appropriate audio-gain path (for example, Web Audio API GainNode if compatible with the existing player). Do not blindly add a second audio graph or stack gain nodes each time a track changes. Check source switching, cleanup, autoplay constraints, and any existing audio effects.

### Acceptance
The slider audibly changes actual playback level in the expected direction, and the applied gain corresponds to the displayed dB value.

## MIN-002 — Strict playback isolation between Library and Content/TikTok

### Current problem
Playback initiated in one mode can affect another mode. The owner wants each mode to remain separate.

### Required behavior
- Starting a song in Library keeps playback in Library and must not navigate to, activate, or auto-skip into Content/TikTok.
- Starting a song in Content/TikTok must not activate Library or let Library take over its playback.
- Keep playback ownership, navigation state, events, and controls isolated.
- Prevent duplicate audio playback and cross-mode control/event handling.
- Preserve Convert Page behavior and other unrelated modes.

### Technical direction
Trace player instances, shared state, route/mode transitions, event listeners, and playback-origin metadata. Fix the underlying ownership and event-routing issue; hiding buttons or suppressing navigation alone is not sufficient. Preserve intended behavior when the user deliberately navigates between modes.

### Acceptance
A song started in either mode stays owned and controlled by that mode; neither mode unexpectedly activates or controls the other, and no duplicate playback is introduced.

## MIN-003 — Lyrics toggle controls vinyl position in Content/TikTok only

### Required behavior
**Lyrics ON**
1. Move the vinyl/player toward the top of the Content/TikTok screen.
2. Show lyrics underneath the vinyl.
3. Make room for the lyrics and keep text readable.
4. Avoid overlap with important controls and safe-area regions.
5. Use a smooth transition and preserve lyric synchronization.

**Lyrics OFF**
1. Hide the lyrics completely.
2. Return the vinyl/player to its original middle position.
3. Remove leftover blank space.
4. Restore the original Content/TikTok layout smoothly.

### Isolation
This behavior applies only to Content/TikTok. Do not reposition the vinyl or change lyrics layout in Library Mode or Convert Page.

### Acceptance
Lyrics ON moves the vinyl upward and shows lyrics; Lyrics OFF hides lyrics and restores the original middle position without layout gaps or regressions.

## MIN-004 — Separate Convert and Content filenames

### Current problem
Renaming a file in Convert Page/Mode also changes the filename in Content Mode. The owner wants the editable names in those modes to be independent.

### Required behavior
1. Renaming in Convert Page/Mode changes only the Convert Mode name.
2. The Content Mode name remains unchanged.
3. Renaming in Content Mode must not unexpectedly change the Convert Mode name.
4. Preserve original uploaded-file identity and the relationship between source and converted output.
5. Preserve conversion, downloads, playback, and file identification.
6. Downloads must use the intended filename for the relevant output.
7. Do not duplicate files as a workaround.

### Technical direction
Trace whether both modes share a file object, mutable metadata, state variable, or reference. Separate editable display-name state where appropriate while keeping source-file identity and conversion metadata correct. Avoid breaking persistence or references used by playback and download flows.

### Acceptance
Changing a filename in either mode changes only that mode's editable name. File conversion, downloads, playback, and identification continue to work correctly.

## Final verification checklist

- [ ] Volume label replaces Loudness.
- [ ] Slider changes actual audio gain in dB.
- [ ] Gain value matches the applied level; no unwanted clipping/distortion.
- [ ] Library playback remains in Library and does not activate Content/TikTok.
- [ ] Content/TikTok playback does not activate or get controlled by Library.
- [ ] No duplicate audio or cross-mode event/control ownership.
- [ ] Convert Page behavior remains intact.
- [ ] Lyrics ON moves vinyl upward and displays lyrics underneath in Content/TikTok.
- [ ] Lyrics OFF hides lyrics and restores vinyl to the original middle position.
- [ ] Library and Convert layouts are unaffected by the lyrics change.
- [ ] Convert rename does not change Content filename.
- [ ] Content rename does not change Convert filename.
- [ ] Conversion, downloads, playback, and file identification still work.
- [ ] JavaScript/runtime errors and regressions checked.
- [ ] Browser-only and real-iPhone testing clearly distinguished.
- [ ] Final Testing PASS report linked before task is marked Done.

**No implementation or app code changes have been made as part of creating this project record.**
