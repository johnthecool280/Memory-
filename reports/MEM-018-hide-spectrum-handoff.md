# MEM-018 handoff: hide spectrum bars when Lyrics are off

**Owner request:** remove the sound bar showing in the background of Content mode when Lyrics are off.

**Root cause:** `.tk.lyoff #tkspec{display:block}` showed the spectrum canvas only in the Lyrics-off state.

**Change (Mp3 PR #7, branch `mem-018-hide-spectrum`):**
- `index.html`: that rule is replaced by a comment; canvas and `drawSpec()` kept so it can be restored.
- `sw.js`: cache v68 -> v69.

**Tests (headless Chromium, 390x844 / 375x667 / 430x932 / 320x568):** spectrum is `display:none` with Lyrics ON, OFF and ON again; no page errors; OFF screenshot shows vinyl and title only.

**NOT RUN:** real iPhone.

**Risks:** the spectrum no longer appears anywhere in Content mode.

**Status:** Review. Not merged or deployed; Final Testing not run.
