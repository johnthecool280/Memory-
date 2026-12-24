# MEM-021 handoff: Content swipe, duplicated page, idle pages

**Owner report (2026-12-23):** Content mode is gone (swipe left does nothing); swiping right on the Library or homepage shows a second copy of the page; pages not in use should not stay active.

**Root causes**
1. The homepage work (MEM-019) made `libOpen()` true whenever the homepage shows, which switches the Content pager off; the pager also never moved the homepage layer.
2. The screenshots show iOS's own back/forward swipe animation (a snapshot of the page underneath, shifted left, with the page on top shifted right by ~37% and ~59%). The app adds browser history entries, so the gesture is available; the app's own swipe code ignores it.
3. Covered pages stayed rendered.

**Change (Mp3 PR #13, branch `mem-021-swipe-pages`, `index.html` + `sw.js` v72):**
- Pager works on the homepage again and moves `#home`; swipes that start on the Recently played row scroll it instead.
- `html.libfull` / `html.tkfull` hide the pages under a fully open Library or Content page (not during drags or slides). Audio and playback untouched.
- Touches that start within 20 px of a screen edge are cancelled so Safari's back/forward swipe does not start.

**Tests (headless Chromium, 414x896):** swipe left on the homepage opens Content (old build: nothing), right returns; Library opens and closes by swipe; Convert -> Content -> back with a file loaded; layer hiding set and cleared correctly; edge touches cancelled at x=5 and x=410, not x=200; MIN-002 isolation checks 7/7; no page errors.

**NOT RUN:** real iPhone. The edge back-swipe fix cannot be reproduced headless.

**Risks:** a tap starting within 20 px of an edge is swallowed; Content mode stays off while a Library song is the active playback (MIN-002 rule, unchanged); `sw.js` v72 vs Mp3 PR #12's v71, merge order matters.

**Status:** Review. Not merged or deployed; Final Testing not run.
