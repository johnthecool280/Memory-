# MEM-003 — Verified DUN Project Status

- **Task:** MEM-003
- **Owner role:** Testing Specialist
- **Audit date:** 2026-12-19
- **Result:** PASS for the task's repository-inspection acceptance criteria.
- **App repository:** https://github.com/johnthecool280/Mp3
- **Branch inspected:** `main`
- **Inspection boundary:** Read-only source and repository inspection. No DUN application files were changed.

## 1. Repository and files

The DUN repository's default branch contains the main `index.html`, `sw.js`, PWA metadata and icons, the standalone `intro_live_audio.html` preview, `three_intro.js`, and several GLB assets including `dun-scene.glb`, `DUN_Intro_Room_v01.glb`, and `Dun_Intro_Full_Scene.glb`.

The main `index.html` is approximately 509 KB. The current service worker source uses cache name `vtm-v62`.

## 2. Main application and intro implementation

The current main `index.html` contains the DUN room-scene renderer inline. It creates `window.DunScene`; the main app's scene controller uses that object to initialize the scene and load `dun-scene.glb`.

The TikTok presentation setting is represented by `S.it`, initialized from local storage key `dun-intro`. The settings UI creates a switch labelled **Room intro** and updates that stored setting when tapped.

The source implements two TikTok presentations:
- When Room intro is off, the app removes the scene/intro classes and adds the simple vinyl presentation. The filename is populated from the current track name.
- When Room intro is on, the scene controller can initialize the inline renderer and load `dun-scene.glb`.

The current main `index.html` does not contain a reference to the separate `three_intro.js`, nor does it load `DUN_Intro_Room_v01.glb` or `Dun_Intro_Full_Scene.glb`. Those files are present in the repository, but their presence alone does not show that the main app uses them.

## 3. Documentation inconsistency

The root `README.txt` says the existing `index.html` loads `three_intro.js`. That statement does not match the current main entry point inspected: no `three_intro.js` reference was found in `index.html`. The main page instead defines its room renderer inline and loads `dun-scene.glb`.

This is recorded as a documentation mismatch, not treated as proof that the running website is broken. No app or README changes were made under this read-only task.

## 4. Service worker

The current `sw.js` sets cache name `vtm-v62`. Its precache list includes the app shell, manifest, and icon files. It has a runtime caching branch for `dun-scene.glb`.

This is a source-code observation only. Actual service-worker update and cache behavior on an iPhone were not tested.

## 5. Standalone preview

`intro_live_audio.html` is a separate repository page. Its existence is not evidence that its controls or 3D preview work in a live browser. It should be tested separately from the main DUN app if that preview is brought back into scope.

## 6. Checks performed

| Check | Result |
|---|---|
| Inspected current DUN main-branch repository contents | PASS |
| Inspected current main `index.html` for intro and scene wiring | PASS |
| Verified Room intro setting storage and switch handler in source | PASS |
| Verified simple vinyl mode and filename code in source | PASS |
| Verified the scene controller's GLB target | PASS |
| Inspected current `sw.js` cache name and caching rules | PASS |
| Compared `README.txt` statement with current `index.html` | PASS — mismatch documented |
| Live iPhone/browser playback test | NOT TESTED |
| Local MP3 selection, playback, pause, and seeking on iPhone | NOT TESTED |
| LRC synchronization on iPhone | NOT TESTED |
| Runtime WebGL/3D scene load on iPhone | NOT TESTED |

## 7. Conclusion and handoff

**MEM-003 passes its stated acceptance criteria:** the current app state was checked against the DUN app repository, and this dated report records verifiable repository facts.

This PASS is limited to repository/source verification. It is not a claim that audio playback, lyrics, WebGL, service-worker behavior, or the complete intro have been manually tested on an iPhone.

The README mismatch is a follow-up documentation item. Any future code change should be a separately scoped task and should not be made as part of this read-only audit.
