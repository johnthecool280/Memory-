# MEM-024 handoff: first Recently played card cannot be tapped

**Owner report (2026-12-26 recording):** the first Recently played card does nothing when tapped. Every tap in the recording lands within about 15 px of the left screen edge.

**What is proven:** the app's own code does not block those taps. Real touch taps at x = 8, 14, 20, 24, 30, 60 and 120 px on the first card all open the player in headless Chromium, also with an iPhone user agent. The edge touch guard was already removed in MEM-022.

**What is inferred (not reproducible here):** iOS Safari's own edge back/forward swipe is turned on by the app's browser history entries and claims touches that start near the edge. This is the same mechanism behind the duplicated page.

**Change (Mp3 PR #16, branch `mem-024-first-card`):** on iPhone, iPad and iPadOS-as-Mac, `__nav.push/done` no longer call `history.pushState/back`; other devices unchanged. `index.html` and `sw.js` (cache v74 to v75).

**Tests (headless Chromium, 414x896):** iPhone UA: zero pushes and flat history length across Library, a playlist page and Convert, all closes still work; desktop UA: unchanged push/back; first-card taps at 14, 24, 120 px open the player; swipe, Library, Convert, homepage and Library-vs-Content isolation (7 of 7) regressions pass; no page errors.

**NOT RUN:** real iPhone. If the tap still fails there after this change, the cause is something else and a new recording is needed. The owner can also test a tap in the middle of the first card as a quick check.

**Open item from the OVERDRIVE review of MEM-023 (not part of this task):** a failed IndexedDB save of a custom wallpaper is swallowed, so the image may not persist after a reload.

**Status:** Review. Not merged or deployed; Final Testing not run.
