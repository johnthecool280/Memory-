DUN MP3 — HOMEPAGE REDESIGN MASTER DEVELOPMENT SPECIFICATION

Project: DUN MP3  
Repository: johnthecool280/Mp3

## OVERALL OBJECTIVE

Redesign the DUN MP3 homepage using the supplied sketches and requirements.

The homepage must become the default first screen when the application launches.

The new homepage includes:

1. Recently Played Playlists.
    
2. Search widget.
    
3. Convert Mode widget.
    
4. Recently Played Songs.
    
5. Persistent Now Playing bar at the bottom.
    

Every interactive element must work correctly, and existing application functionality must be preserved.

IMPORTANT:  
This project is a homepage redesign and integration task. Do not unnecessarily rebuild existing systems or remove working features.

---

# PHASE 0 — EXISTING CODE INSPECTION

Before making changes:

1. Inspect the current application architecture.
    
2. Identify the existing homepage and navigation system.
    
3. Locate Library Mode, Content/TikTok Mode, Convert Page, Search Page and playlist functionality.
    
4. Identify the existing audio playback controller.
    
5. Locate the existing Library Mode Now Playing bar.
    
6. Identify how playlists, artwork, filenames and recently played history are stored.
    
7. Check existing mobile layout and responsive behavior.
    

Do not create duplicate playback controllers, playlist systems, search pages or navigation systems when existing ones can be reused.

Create a clear implementation plan before editing.

# CODE ORGANIZATION AND NAMING

Organize the new homepage code into clearly identifiable sections.

Use the following section identifiers in code comments, component names where appropriate, and documentation.

HOME-00 — Homepage Architecture and Initialization

HOME-01 — Homepage Layout and Sections

HOME-02 — Bottom Now Playing Bar

HOME-03 — Recently Played Playlists

HOME-04 — Playlist Creation and Navigation

HOME-05 — Search Widget and Search Navigation

HOME-06 — Convert Mode Widget and Transition

HOME-07 — Recently Played Songs

HOME-08 — Navigation and Mode Isolation

HOME-09 — Responsive Layout and Animations

HOME-10 — Regression Testing and Error Handling

Use descriptive component names and keep related functionality together.

Do not put the entire homepage into one unnecessarily large component.

Keep shared playback and navigation logic separate from visual components.

---

# PHASE 1 — HOME-00: HOMEPAGE INITIALIZATION

## Default Landing Page

The redesigned homepage must be the first screen shown when DUN MP3 launches.

Requirements:

- Opening DUN MP3 should display the new homepage.
    
- Do not automatically open Library Mode.
    
- Do not automatically open Content/TikTok Mode.
    
- Do not automatically open Convert Mode.
    
- Preserve the existing navigation system.
    
- Ensure refreshing or reopening the application returns to the correct default landing screen.
    

The homepage should load efficiently on iPhone.

Avoid loading unnecessary heavy assets or 3D models.

# PHASE 2 — HOME-01: HOMEPAGE LAYOUT

Use the supplied homepage sketch as the main structural reference.

The homepage must contain these sections in this order:

1. Recently Played Playlists.
    
2. Search.
    
3. Convert Mode.
    
4. Recently Played Songs.
    
5. Bottom Now Playing bar.
    

Preserve the proportions and horizontal rectangular widget style from the sketches.

Use the existing DUN MP3 theme.

Do not introduce an unrelated visual redesign.

The page must remain usable on different screen sizes, including the 414 × 896 iPhone reference.

# PHASE 3 — HOME-02: BOTTOM NOW PLAYING BAR

## Objective

Display the currently playing song in a persistent bar at the bottom of the homepage.

Use the existing Library Mode Now Playing bar as the visual and functional reference.

## Appearance

- Position the bar at the bottom of the homepage.
    
- Display the current song's artwork.
    
- Display the current song's filename or title.
    
- Display the current playback state.
    
- Include the existing playback controls, following the Library Mode design.
    
- Preserve the DUN MP3 visual theme.
    
- Respect iPhone safe-area spacing.
    
- Ensure the bar does not cover homepage content.
    

## Functionality

- Display whichever song is currently playing.
    
- Update automatically when another song starts.
    
- Display the correct artwork and filename.
    
- Reflect pause and resume states.
    
- Allow users to control playback using the bar.
    
- Keep the bar synchronized with the existing audio controller.
    
- Do not create a second audio player or duplicate playback instance.
    

## Persistence

If a song is playing and the user navigates between supported pages, preserve the existing playback behavior.

Do not restart the song simply because the user navigates back to the homepage.

## Important

Reuse the existing Library Mode Now Playing functionality wherever possible.

The homepage bar should not interfere with Library Mode, Content/TikTok Mode or Convert Mode.

# PHASE 4 — HOME-03: RECENTLY PLAYED PLAYLISTS

## Objective

Create a dynamic playlist section displaying the user's recently played playlists.

This section is not a limit on how many playlists the user can create.

Users may create more than seven playlists throughout the application.

The homepage displays a maximum of seven recently played playlists.

## Empty State

When no playlists are available in recently played history:

- Display Add Playlist in the top-left.
    
- Display Random in the top-right.
    
- Do not display empty playlist cards.
    

## Playlist Widgets

Each playlist widget must:

- Be a wide horizontal rectangular card.
    
- Display its playlist cover on the left.
    
- Display its playlist name beside the cover.
    
- Follow the DUN MP3 theme.
    
- Have consistent dimensions and spacing.
    
- Be fully clickable.
    

## Seven-Playlist Display Limit

- Display up to seven recently played playlists.
    
- Keep Add Playlist visible while fewer than seven playlists are displayed.
    
- When seven playlists are displayed, hide Add Playlist.
    
- Do not restrict the total number of playlists the user can create elsewhere in the application.
    
- Do not delete playlists that are outside the seven displayed positions.
    

## Grid Arrangement

Use two columns.

The widgets should rearrange automatically when playlists are added, played or deleted.

When the maximum of seven playlists is displayed:

- Random must remain in the bottom-left position.
    
- Playlist seven must occupy the bottom-right position.
    
- Add Playlist must not be displayed.
    

At six playlists, Add Playlist must remain available.

Follow the supplied sketch for the arrangement and spacing.

## Random Widget

- Keep Random available at all times.
    
- It should remain functional.
    
- It should move automatically as the playlist grid changes.
    
- Avoid unnecessary empty spaces.
    
- At seven playlists, it must occupy the bottom-left position.
    

The Random action should use the existing audio playback system and must not create duplicate playback instances.

## Recently Played Playlist History

- Update playlist history when a song belonging to a playlist is played.
    
- Move that playlist to the most recently played position.
    
- Do not create duplicate playlist entries.
    
- Preserve history after refreshing or reopening DUN MP3.
    
- Keep playlist history separate from recently played song history.
    

## Playlist Creation

When Add Playlist is clicked:

- Open the existing playlist creation screen.
    
- Allow users to add a playlist cover.
    
- Allow users to enter a playlist name.
    
- Include Cancel and Create controls.
    
- Return to the homepage after creation.
    
- Update the homepage grid automatically.
    

Do not create a duplicate playlist creation system if one already exists.

# PHASE 5 — HOME-04: PLAYLIST INTERACTION AND NAVIGATION

Every playlist widget must be clickable.

When a playlist is clicked:

1. Open the correct playlist.
    
2. Display its cover and name.
    
3. Display its audio files.
    
4. Allow the user to play its audio.
    
5. Preserve the correct playlist identity.
    

## Navigation Origin

The playlist page must remember where the user opened it.

If opened from the homepage:

- Back returns to the homepage.
    

If opened from Library Mode:

- Back returns to Library Mode.
    

Do not always redirect users to the homepage.

## Navigation Requirements

- Preserve navigation history.
    
- Support the phone/browser Back action.
    
- Avoid duplicate navigation entries.
    
- Preserve relevant previous page state.
    
- Keep Library Mode isolated from Content/TikTok Mode.
    
- Do not lose audio playback when navigating.
    

## Playlist Deletion

When a playlist is deleted:

- Update the recently played playlist section.
    
- Remove broken references.
    
- Show Add Playlist again if fewer than seven playlists remain.
    
- Recalculate widget positions.
    
- Preserve all unrelated playlists.
    

# PHASE 6 — HOME-05: SEARCH WIDGET AND SEARCH PAGE

## Homepage Search Widget

Make the entire DUN Search widget clickable.

When clicked, it must transition into the existing Search Page.

## Search Transition Animation

- The search widget expands from its original homepage position.
    
- It smoothly increases in width and height.
    
- The rounded corners transition naturally.
    
- The background transitions smoothly.
    
- Avoid abrupt page changes.
    
- Avoid flickering and white flashes.
    
- Use approximately 350–500 milliseconds.
    
- Avoid unnecessary 3D effects or excessive bouncing.
    

It should feel like the homepage search widget transforms into the Search Page.

## Search Page Layout

Use the supplied Search Page screenshot as the reference.

Include:

- Search input at the top.
    
- Search icon on the left.
    
- Search placeholder.
    
- Cancel button on the right.
    
- Audios heading.
    
- Vertical audio results.
    
- Artwork on the left.
    
- Filename and artist information beside the artwork.
    
- Three-dot menu on the right of each audio item.
    

## Search Functionality

- Automatically focus the search input when the page opens.
    
- Allow users to search their uploaded audio files.
    
- Display matching results.
    
- Preserve existing search functionality.
    
- Preserve existing audio information.
    
- Make Cancel return to the homepage.
    

## Technical Requirements

- Prevent repeated taps from causing duplicate navigation.
    
- Preserve existing playback.
    
- Do not create a duplicate Search Page.
    
- Do not interfere with Library, Convert or Content/TikTok Mode.
    

# PHASE 7 — HOME-06: CONVERT MODE WIDGET AND TRANSITION

## Homepage Interaction

Make the entire Convert Mode widget clickable.

When clicked, the widget should smoothly expand into a larger view before opening the existing Convert Page.

## Animation

- Grow from the widget's original position.
    
- Increase width and height smoothly.
    
- Transition rounded corners naturally.
    
- Preserve the DUN MP3 theme.
    
- Avoid visual jumps and flashing.
    
- Use approximately 350–500 milliseconds.
    
- Avoid excessive bouncing, spinning or heavy 3D effects.
    

The experience should feel like the Convert Page opens from inside the widget.

## Convert Page

After the animation finishes, display the existing Convert Page.

Preserve:

- File selection.
    
- File conversion.
    
- Filename editing.
    
- Download functionality.
    
- Existing conversion behavior.
    

Do not replace the Convert Page with a new implementation.

## Navigation

- Back returns to the homepage.
    
- Prevent multiple transitions from rapid taps.
    
- Preserve existing page navigation.
    
- Do not interfere with audio playback.
    

# PHASE 8 — HOME-07: RECENTLY PLAYED SONGS

## Objective

Create the Recently Played Songs section using the supplied homepage sketch.

This section must be separate from Recently Played Playlists.

## Visual Design

- Use wide horizontal rectangular cards.
    
- Do not use square cards.
    
- Display song artwork as the card background.
    
- Use a subtle faded-glass appearance.
    
- Blend the song name into the bottom of the artwork using a subtle fade.
    
- Use readable soft white/gray text.
    
- Use rounded corners.
    
- Use subtle glass-like borders.
    
- Follow the DUN MP3 black/gray vinyl theme or the existing selected theme.
    

The fade should integrate the filename into the card rather than look like a separate label attached underneath.

## Horizontal Scrolling

- Display four recently played songs initially.
    
- Allow horizontal swiping to reveal up to five additional songs.
    
- Display a maximum of nine unique songs when enough history exists.
    
- Stop at the ninth song.
    
- Do not use infinite scrolling.
    
- Do not duplicate songs to fill the section.
    
- Keep cards consistently sized and spaced.
    
- Support smooth scrolling on iPhone and desktop.
    

If fewer than nine songs exist, display only the available songs.

If no songs have been played, show an appropriate empty state.

## Widget Interaction

Make every Recently Played card fully clickable.

When clicked:

1. Identify the exact audio file.
    
2. Open the appropriate player interface.
    
3. Start playing the selected song from the beginning.
    
4. Display the correct artwork and filename.
    
5. Use the existing audio playback controller.
    

Do not send the user to Search or Library first.

## Playback Behavior

- If another song is playing, switch to the selected song cleanly.
    
- Prevent duplicate audio instances.
    
- Update the Recently Played history when playback begins.
    
- Move the latest song to the beginning.
    
- Do not create duplicate entries for the same audio file.
    
- Preserve existing listening history.
    

## Navigation

When opened from the homepage:

- Back returns to the homepage.
    
- Preserve the previous homepage state.
    
- Do not accidentally activate another playback mode.
    

# PHASE 9 — HOME-08: NAVIGATION AND MODE ISOLATION

This phase is critical.

The new homepage must not break existing application modes.

## Library Mode

- Preserve existing Library functionality.
    
- Preserve its playback behavior.
    
- Preserve its Now Playing bar.
    
- Playlist navigation must return to Library Mode when opened there.
    

## Content/TikTok Mode

- Preserve existing Content/TikTok functionality.
    
- Do not activate Content Mode when opening homepage playlists or songs.
    
- Preserve existing 3D Room Intro isolation.
    
- Do not allow homepage interactions to accidentally activate the intro.
    

## Convert Mode

- Keep Convert functionality independent.
    
- Do not activate Library or Content Mode playback behavior through Convert Mode.
    

## Shared Playback

Use the existing shared audio system where appropriate.

Do not create competing playback controllers.

# PHASE 10 — HOME-09: RESPONSIVE DESIGN AND ANIMATIONS

## Mobile

Use 414 × 896 as the reference iPhone screen size.

Ensure:

- No horizontal overflow outside intended carousels.
    
- No widgets are cut off unexpectedly.
    
- Text remains readable.
    
- Buttons remain easy to tap.
    
- The bottom Now Playing bar respects safe areas.
    
- The page scrolls correctly.
    
- Cards retain their proportions.
    

## Animations

Keep animations smooth and lightweight.

Avoid:

- Excessive transitions.
    
- Unnecessary 3D rendering.
    
- Heavy background effects.
    
- Multiple simultaneous navigation animations.
    
- Animations that block interaction for too long.
    

Respect reduced-motion preferences where possible.

# PHASE 11 — HOME-10: TESTING AND FINAL REVIEW

Test every feature independently before testing the complete homepage.

## Homepage

- App opens on the new homepage.
    
- All sections appear in the correct order.
    
- No existing homepage functionality is accidentally removed.
    

## Now Playing Bar

- Correct song artwork.
    
- Correct filename.
    
- Correct playback state.
    
- Play/pause works.
    
- Song switching updates the bar.
    
- Playback remains synchronized with Library Mode.
    

## Playlists

- Zero playlists.
    
- One playlist.
    
- Six playlists.
    
- Seven playlists.
    
- More than seven total playlists.
    
- Add Playlist visibility.
    
- Random widget positioning.
    
- Playlist creation.
    
- Playlist deletion.
    
- Recently played ordering.
    
- Correct playlist navigation origin.
    

## Search

- Search transition.
    
- Automatic input focus.
    
- Search results.
    
- Cancel button.
    
- Back navigation.
    

## Convert

- Expansion animation.
    
- Convert Page opens.
    
- File selection.
    
- Conversion.
    
- Filename editing.
    
- Download.
    
- Back navigation.
    

## Recently Played Songs

- Four initial cards.
    
- Horizontal scrolling.
    
- Nine-song maximum.
    
- Fewer than nine available songs.
    
- Empty history.
    
- Correct song playback.
    
- Song switching.
    
- Artwork and filename.
    
- Back navigation.
    

## Regression Tests

After the homepage is complete, retest:

- Library Mode.
    
- Content/TikTok Mode.
    
- Convert Page.
    
- Search Page.
    
- Playlist Page.
    
- Audio playback.
    
- Existing settings and navigation.
    

## Error Handling

Handle:

- Missing audio files.
    
- Missing artwork.
    
- Deleted playlists.
    
- Empty playlists.
    
- Unsupported audio.
    
- Playback failures.
    
- Rapid repeated taps.
    
- Refreshing or reopening the app.
    

Do not crash or display broken widgets when data is unavailable.

---

# DEVELOPMENT RULES

1. Work in the implementation order described in this specification.
    
2. Inspect existing code before making changes.
    
3. Reuse existing functionality wherever possible.
    
4. Keep each HOME section clearly identifiable in the code.
    
5. Avoid modifying unrelated application functionality.
    
6. Test each phase before proceeding to the next.
    
7. Keep the homepage and existing modes isolated.
    
8. Do not delete existing user data.
    
9. Do not introduce unnecessary dependencies or heavy assets.
    
10. Keep the code organized and maintainable.
    

## GitHub Workflow

- Work on a separate development branch.
    
- Keep changes focused and reviewable.
    
- Use separate commits for logical implementation phases where practical.
    
- Update documentation when implementation changes.
    
- Run available tests and GitHub Actions.
    
- Open a pull request with a clear summary of changes and testing results.
    
- Do not merge or deploy without explicit user approval.
    

## FINAL DEFINITION OF DONE

The project is complete only when:

- The redesigned homepage is the default landing page.
    
- All homepage sections match the approved layout.
    
- Search and Convert transitions work.
    
- Recently Played Songs work visually and functionally.
    
- Recently Played Playlists work with the seven-item homepage display limit.
    
- Playlist navigation remembers its origin.
    
- The bottom Now Playing bar works and stays synchronized with existing playback.
    
- Existing application modes still work.
    
- Mobile testing passes.
    
- No known serious regressions remain.
    

Do not mark a feature complete merely because its UI has been created. Its actual interaction and functionality must also be tested.