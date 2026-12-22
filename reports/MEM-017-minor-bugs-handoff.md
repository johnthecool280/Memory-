# Specialist Handoff

- **Task ID/title:** MEM-017 — Minor Bugs (MIN-001 to MIN-004)
- **Sending role:** Coding Specialist
- **Receiving role:** Integration, then Final Testing
- **Status:** Review
- **Date:** 2026-12-21
- **Pull request:** https://github.com/johnthecool280/Mp3/pull/6 (branch `mem-017-minor-bugs`, one commit per fix plus a cache bump). Merged to `main` on 2026-12-22 at the owner's request; Pages build succeeded (live file not checked from here).

## Work completed
| Fix | Root cause | Change |
|---|---|---|
| MIN-001 Volume | "Loudness" mixed up to +18 dB gain, rising compression and saturation | Renamed to Volume, plain dB gain (-12 to +12), compressor fixed at ratio 1, peak guard replaces saturation, same gain in playback and MP3 export, presets set +3/+3/+6 dB |
| MIN-002 Playback ownership | One shared audio engine, no record of who owns the track; shared loader cleared the Library flag immediately | Library owns playback until a Convert file is picked; Content pager disabled while the Library owns it; picking a Convert file releases the Library |
| MIN-003 Lyrics ON/OFF | Lyrics hidden by a temporary rule; vinyl position fixed | ON: vinyl toward top, lyrics under; OFF: lyrics fade, vinyl back to middle; Content/TikTok only |
| MIN-004 Names | Did not reproduce on current main (Convert rename only drives download name and MP3 title; Content title reads the loaded file name) | Content title is its own state with a `__setContentName` hook; no visible UI change |

## Files changed (Mp3)
`index.html`, `sw.js` (cache v67 to v68).

## Tests and results (headless Chromium only)
- MIN-001: output level change at -12/-6/+6/+12 dB measured -11.98/-5.99/+5.99/+11.98 dB; exported MP3 +6.0/-6.0 dB; hot tone peak stayed under 1.0.
- MIN-002: reproduced on unfixed main, fixed on the branch; at most one real track source playing through rapid taps; Convert and Content playback correct after Library use.
- MIN-003: 390x844, 375x667, 430x932, 320x568: ON/OFF positions, title clear of lyrics, OFF returns to the original middle.
- MIN-004: both rename directions, downloads, new-file reset.
- Regression: Convert page identical to main at 414x896 and 375x667; Library differs only in a fading toast frame. No page errors in any run.

## Not run
Real iPhone and installed PWA, a real listening check of Volume, Safari/WebKit, Library audio from a real saved library.

## Remaining risks
- Presets sound different from before (they no longer add compression or saturation).
- Native-audio path for large files does not use the Enhance chain (unchanged).
- Lyrics ON with no lyrics leaves empty space below.
- MIN-004 needs the owner's repro steps or a Content rename control to go further.
- Media-session title keeps the first file's name (existing).

## Next
Owner tests the live app on an iPhone; Final Testing. If anything is wrong, each fix is its own commit and can be reverted separately.
