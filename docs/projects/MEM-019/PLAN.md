# MEM-019 — Phase 0 findings and implementation plan

Inspected `johnthecool280/Mp3` at `466310a` (Build 59, service-worker cache `vtm-v69`) by reading the code. The app was not run.

## What exists
| Need | Existing piece in `index.html` |
|---|---|
| Convert page | `.wrap` (`#pick`, `#app`, `#go`) |
| Library | `#lib`, a layer that slides over `.wrap` (swipe right from the left 30% of the screen) |
| Playlists | IndexedDB `dun-lib`, store `lists` (`id, name, cover, ids, added`) |
| Audio files and artwork | store `audios` (`id, name, fname, artist, file, cover, added`) |
| Song history | `localStorage` `dun-played` (audio id → time), sorted by `recent()` |
| Playlist page, Search | `#lsub` through `openSub('list'|'search')` |
| New playlist screen | `#lnew` (matches the sketch) |
| Player and Now Playing bar | `#lpl`, `#lmini`, `play(a)` |
| Audio engine | one shared engine, fed by `window.__openFile`; `__libRelease` hands it back to Convert |

## Findings that shape the work
1. The player, Now Playing bar, New playlist screen, menus and toasts all sit inside `#lib`, which is hidden when the Library is closed. They must move to a shared layer so the homepage can use them without opening the Library.
2. There is no browser history handling (`pushState`/`popstate`). Back and "return to where you came from" have to be added.
3. The swipe that opens the Library would capture swipes on the Recently Played row. The row must be excluded from that gesture.
4. No playlist history exists. Add `dun-played-lists`, separate from `dun-played`.
5. The Mp3 repo has no tests or GitHub Actions. Checks will be headless browser runs; real iPhone and real audio stay NOT RUN until the owner tries them.

## Order of work
| Step | Phases | Work |
|---|---|---|
| 1 | HOME-00, 08 | Add `#home` as the default layer (after the existing DUN intro); one navigation controller with history; keep Content mode and the room intro off it |
| 2 | HOME-01, 02 | Layout from the sketch; move player and bar to the shared layer |
| 3 | HOME-03, 04 | Playlist grid (max 7, Add, Random), history, navigation origin, deletion |
| 4 | HOME-05, 06 | Search and Convert transitions; Cancel and Back return to the origin; reduced motion |
| 5 | HOME-07 | Up to 9 recent songs, wide cards, swipe |
| 6 | HOME-09, 10 | 414×896 and other sizes, error cases, regression checks, bump the cache name |

One branch and one pull request in Mp3, a commit per step. Nothing is merged without the owner's approval.

## Questions for the owner (proposed answer in brackets)
1. What does Random do? [Plays a random song from the whole Library, with shuffle on.]
2. When a song is in several playlists and is played from Search or the song row, which playlist counts as recently played? [None; only playing from inside a playlist counts.] The spec can also be read as counting every playlist that holds the song.
