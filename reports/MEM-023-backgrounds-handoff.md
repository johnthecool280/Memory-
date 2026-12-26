# MEM-023 handoff: background and wallpaper system

**Owner request (2026-12-25):** a customizable background system for Settings > Display, per the supplied sketch and the "DUN MP3 - Complete Background Redesign" handoff: two built-in wallpapers (Normal Blurred, Flow Black Ribbon), the existing 11 colours, a Theme row with Image and Wallpapers buttons, colour adaptation, and saved settings.

**Spec coverage:** sections 1 to 5 of the handoff. The pasted message was cut off in section 6 ("Preserve the original"), so anything after that point is not covered and needs the rest of the text.

**Change (Mp3 PR #15, branch `mem-023-backgrounds`):** `index.html` (Theme row, `#wpan` Wallpapers panel, tint and upload code in the theme script), `sw.js` (cache v73 -> v74, precache `dun-flow.jpg`), new `dun-flow.jpg` (80 KB neutral master). Normal is the existing gradient. Flow is the master drawn to a canvas and multiplied by a soft colour tint, cached for the last 8 colours. Image downsizes to 2000 px and stores a blob in IndexedDB (`dun-bg`); `dun-wp` in localStorage holds normal, flow or custom.

**Tests (headless Chromium):** Theme row, panel, selected indicator, back and Escape at 414x896, 375x667, 320x568; Flow for all 11 colours compared with the supplied wallpapers (brightness 0.034 to 0.036 vs 0.032 to 0.040; highlight saturation within about 0.1); custom upload, replace, reload, colour change while custom, back to Normal, Flow reload, bad file; swipe, Library, Convert, homepage and Library-vs-Content isolation (7 of 7) regressions; no page errors.

**NOT RUN:** real iPhone, real photo library picker, long-term IndexedDB behaviour in the installed app.

**Risks:** first Flow colour change draws a canvas, which may take a moment on a slow phone; Safari can clear stored images after long disuse; the master ribbon was derived from the White Bone file because no separate master was attached.

**Status:** Review. Not merged or deployed; Final Testing not run.
