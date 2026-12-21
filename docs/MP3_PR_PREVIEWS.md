# Preview DUN pull requests on your iPhone before merging

**Status: not installed.** It changes the DUN app repository (`johnthecool280/Mp3`) and one of its GitHub Pages settings, so it needs your approval and a one-time change by you.

## What you get
Every Mp3 pull request gets its own link, for example `https://johnthecool280.github.io/Mp3/pr-preview/pr-5/`. Open it on your iPhone, test it with real audio, then merge or ask for changes. When the pull request closes, the preview is deleted.

This is the only way for a fix to be tested on a real device before it goes live. Until then, every fix is checked only in a headless browser.

## Why it is not just switched on
GitHub Pages for Mp3 currently publishes from a branch. Previews need to live in a second branch (`gh-pages`) next to the live site, so Pages must publish from `gh-pages` instead.

## One-time setup (about 10 minutes)
1. In Mp3, add the workflow from `templates/mp3-pr-preview.yml` as `.github/workflows/pr-preview.yml`.
2. Add a second workflow that copies `main` to `gh-pages` on every push to `main`, so the live site keeps updating. (Ask Claude to write it; it must not delete `pr-preview/`.)
3. In Mp3, open Settings, then Pages, and set the source to **Deploy from a branch**, branch **gh-pages**, folder **/ (root)**.
4. Open a test pull request and confirm the bot comments with a preview link.

## Things to know
- The service worker caches the site, so open the preview in a private tab or clear site data between tests.
- The 16 MB scene file is copied into every preview, so each preview is large.
- Previews are public links. Do not put private audio or lyrics into the repository.
