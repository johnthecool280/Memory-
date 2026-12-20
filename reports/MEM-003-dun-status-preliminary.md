# MEM-003 — First DUN Project Status (Preliminary Static Audit)

- **Task:** MEM-003
- **Owner role:** Testing Specialist
- **Audit date:** 2026-12-20
- **Status:** IN PROGRESS — static inspection only; live functional testing is still required.
- **App repository inspected:** https://github.com/johnthecool280/Mp3
- **Branch inspected:** `main`
- **Inspection boundary:** Read-only. No DUN application files were changed.

## 1. Verified repository facts

The public DUN repository exists, uses `main` as its default branch, and has GitHub Pages enabled.

Files present at the repository root include:
- `index.html` (about 507 KB)
- `manifest.json`
- `sw.js`
- `three_intro.js`
- `intro_live_audio.html`
- `DUN_Intro_Room_v01.glb`
- `Dun_Intro_Full_Scene.glb`
- `dun-scene.glb`
- `icon-192.png`, `icon-512.png`, and `apple-touch-icon.png`

## 2. Main application entry point

Static inspection of the current `index.html` confirmed:
- It contains one audio element, two video elements, and six file inputs.
- It registers `sw.js` as a service worker.
- It does **not** contain a reference to `three_intro.js`.
- It does **not** contain a reference to `Dun_Intro_Full_Scene.glb` or `DUN_Intro_Room_v01.glb`.
- It does **not** link to `intro_live_audio.html`.

Therefore, the presence of 3D assets and intro-related files in the repository does not establish that the current main app loads or uses them.

## 3. Service worker

The current `sw.js` declares cache name `vtm-v61`. Its precache list includes the app shell, manifest, and icon files. It does not precache the intro JavaScript or the 3D scene assets. The worker has a separate runtime caching branch for `dun-scene.glb`.

This is a source-code observation only; actual cache behavior on an iPhone has not been tested in this audit.

## 4. Intro-related source files

- `three_intro.js` contains code to dynamically import Three.js and GLTFLoader, load `Dun_Intro_Full_Scene.glb`, render a 3D scene, and report ready/failed status. Since the main `index.html` does not reference this script, this code is not shown to be integrated into the main entry point.
- `intro_live_audio.html` is a separate standalone preview page. It contains song file selection, optional LRC loading, audio playback controls, seek controls, lyrics rendering, and a Three.js room preview loader for `DUN_Intro_Room_v01.glb`. Its presence does not prove these features work on the live page or on iOS.
- The source code includes a path that attempts to read embedded ID3 unsynchronized lyrics (USLT) from the first 4 MB of a file. This does not prove compatibility with every MP3 tagging format or embedded LRC format.

## 5. What is not yet verified

No live browser or iPhone functional test was performed as part of this static audit. The following remain unverified:
- Selecting and loading local audio files on iPhone.
- Audio playback, pause/resume, seeking, and background playback.
- Loading external LRC files and synchronizing lyrics.
- Reading embedded lyrics from real user files.
- Loading either 3D room model at runtime.
- The full intro sequence and transition into the player.
- Service-worker update and cache behavior after deployment.

Prior user testing conversations reported file-picker difficulties and missing lyrics in the preview flow. Those are user-reported observations, not independently reproduced test results, and need a controlled retest.

## 6. Initial assessment

**Confirmed:** The repository contains a main player page, a standalone intro/audio preview, a separate intro script, 3D model assets, PWA metadata, and a service worker.

**Not confirmed:** The new 3D intro is integrated into the current main app, or that the preview's audio and lyric features work reliably on iPhone.

**Important integration finding:** The current main `index.html` has no reference to `three_intro.js` or either named intro room asset. This is the first concrete item for the Project Manager and Coding Specialist to review after functional testing.

## 7. Next test required

Perform a live test on the current GitHub Pages app using an iPhone:
1. Open the main app and confirm the page that loads.
2. Select a local MP3 and confirm whether the file is accepted.
3. Test play, pause/resume, and seek.
4. Test a separate LRC file and note whether lyrics change with playback time.
5. Open the standalone intro preview separately and test its room load and audio controls.
6. Record screenshots or exact error/status text for any failure.

Do not modify the DUN app repository as part of this audit. When live results are available, update this report with reproducible test evidence and hand off any integration or code fixes to the appropriate specialist.

## Conclusion

MEM-003 is **not complete** yet. This report records verified static facts and explicitly separates them from untested runtime behavior. Final Testing must not mark the task PASS until the required live checks have evidence.
