# MEM-020 handoff: homepage swipe glitch and missing playlists

**Source:** owner's screen recording (2026-12-23): swiping showed a different page for about a second; existing playlists were not showing on the homepage.

**Findings**
1. After a swipe in the Recently played row, a song started and the full player opened for about 2 seconds, then slid closed. Cards use `onclick` with no check that the finger moved or the row was scrolling, so a swipe that ended on a card counted as a tap.
2. `grid()` showed only playlists with a "played from inside the playlist" time. Playlists made before that tracking never had one, so only Add playlist and Random showed.

**Change (Mp3 PR #12, branch `mem-020-home-glitches`, homepage script only):**
- Cards ignore a click after pointer movement over 8 px or a scroll in the last 180 ms (keyboard clicks unaffected).
- A playlist counts as played when any of its songs has been played (max 7, newest first).
- `sw.js` cache v70 -> v71.

**Tests (headless Chromium, 414x896):** before the fix every gesture opened the player; after: tap opens, swipe blocked, scroll just ended blocked, tap after the row settled opens. Playlist cards `Add playlist, Random` -> `Add playlist, Old playlist, Random`. No page errors.

**NOT RUN:** real iPhone.

**Risks:** synthetic pointer events only; the recording did not show which card was touched; playlist order uses the newest play time of any song in it.

**Status:** Review. Not merged or deployed; Final Testing not run. Also not tested: the "different page" could be something other than the player pop-up if the owner meant another screen.
