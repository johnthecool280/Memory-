# Specialist Handoff

- **Task ID/title:** MEM-011 — TikTok mode: move the vinyl, name and title to the middle of the screen
- **Sending role:** Coding Specialist
- **Receiving role:** Integration, then Final Testing
- **Status:** Review
- **Date:** 2026-12-20

## Work completed
- Scope agreed with the owner under MEM-006: layout only, move things, do not add or delete anything.
- In the TikTok-mode simple view the sleeve and record group and its title are now in the vertical middle of the screen (`--tkTop` on `.tk`). The title moves with it. On screens 700px tall or less the group sits higher so it stays clear of the lyrics.
- Lyric lines hidden for now at the owner's request (2026-12-20): one CSS rule, `.tk .tkin{display:none!important}`. All lyric code and elements are kept. With lyrics hidden the group is exactly centred on every screen size; the short-screen lift rule is kept as a comment.
- Service worker cache name bumped from `vtm-v63` to `vtm-v64`.

## Files and paths
- App repository `johnthecool280/Mp3`, branch `tiktok-middle`, pull request https://github.com/johnthecool280/Mp3/pull/2: `index.html`, `sw.js`.

## Checks performed
- Inline scripts parse. Headless Chromium at 390x844, 375x667 and 430x932 with test lyrics: group middle at about 412 of 844 and 457 of 932; on the short screen it is clear of the current lyric line. No page errors.

## Known issues or risks
- NOT RUN: real iPhone (notch / safe area), real audio, very long names.
- When lyrics are shown again, the faded previous line passes behind the title on tall phones, and the short-screen rule must be restored.
- The wider makeover under MEM-006 is not approved yet.

## Next action
Owner merges Mp3 pull request #2 if happy. Final Testing: check on a real iPhone and write a PASS or FAIL report per `reports/templates/TEST_REPORT.md`.
