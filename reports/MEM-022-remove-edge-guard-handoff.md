# MEM-022 handoff: remove the edge touch guard

**Owner report (2026-12-25):** after the MEM-021 swipe fix, nothing can be tapped on the screen edges.

**Cause:** MEM-021 added a `touchstart` listener that calls `preventDefault()` for any touch within 20 px of either edge, to try to stop the iPhone back-swipe animation. It cancels taps there, and it did not stop the animation (a later recording still shows the second copy of the page), because iOS handles that gesture before the page sees the touch.

**Change (Mp3 PR #14, branch `mem-022-remove-edge-guard`):** the two-line listener is removed from `index.html`; `sw.js` cache v72 -> v73. Nothing else changes.

**Tests (headless Chromium, 414x896):** live build cancelled touchstarts at x=2, 10, 19, 395, 412 and ignored real taps 6 px from each edge; the fixed build cancels none and both edge taps register; no page errors.

**NOT RUN:** real iPhone.

**Not fixed here:** the duplicated page on iPhone back swipe. A separate change (keep no browser history on iPhone/iPad, so the system swipe has nothing to go back to) is written and parked locally, not pushed, until the owner asks for it.

**Status:** Review. Not merged or deployed; Final Testing not run.
