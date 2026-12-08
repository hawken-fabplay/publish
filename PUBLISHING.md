# FabPlay Published: how this site works

This repo is **hawken-fabplay/publish**, Nick DiGiorgio's public site for school-facing work from the Hawken makerspaces and media lab. Live at **https://hawken-fabplay.netlify.app**. Netlify deploys `main` automatically on every push, with no build step.

Personal work does **not** go here. It goes to Nick's personal publishing repo on `ndigi-code`.

## Structure

```
/index.html          home page: departure-board list, reads items.js
/items.js            the list of everything published (newest first)
/assets/site.css     shared styles for every page
/assets/favicon.svg
/_template/          starting point for a new page (blocked from the live site)
/_tools/og.js        share-image generator (blocked from the live site)
/<slug>/index.html   one folder per published item
/<slug>/og.png       1200×630 share image for that item
/<slug>/…            the item's own images and files
/404.html
/netlify.toml
```

## Publishing a new item

1. Pick a **slug**: short, lowercase, dashes (`nerdy-derby-rules`). If the slug is already taken, pick a new one rather than overwriting it, unless Nick says to update that page.
2. Copy `_template/index.html` to `/<slug>/index.html` and fill in every `{{…}}`.
3. Write the body using the shared classes (`h2`, `h3`, `blockquote`, `.callout`, `figure`). A tool or interactive page may bring its own inline CSS and JS. It still gets the shared top bar, fonts and colors.
4. Make `/<slug>/og.png` (1200×630) with `_tools/og.js`: `NODE_PATH="$(npm root -g)" FONTS_DIR=… node _tools/og.js "<Tag>" "<Title>" <slug>/og.png` (setup notes are at the top of the file).
5. Add an entry at the **top** of `items.js`.
6. Commit with a message like `Publish: <title>` and push to `main`. The live URL is `https://hawken-fabplay.netlify.app/<slug>/`.

When the content comes from a chat: build a designed page from it, not a transcript. Keep Nick's voice and his facts. Leave out the back-and-forth.

## House style

- Blueprint / editorial: graph-paper background, departure-board listing, a few purposeful accent colors.
- Fonts: **Instrument Serif** (display), **DM Sans** (body), **JetBrains Mono** (labels, dates, data).
- Colors live as CSS variables in `assets/site.css`. Dark mode is automatic.
- No build tools, no frameworks, no external `fetch()`. Hawken's Chrome policy blocks external fetches, so data lives in the page or in a local `.js` file.
- Everything must work at phone width.

## Privacy rules (non-negotiable)

- **No student full names or student faces** unless Nick confirms that families have given permission. First names or initials only, and only with his OK.
- **Nothing from tv.hawken.edu / HawkenTV**: no schedules, rosters or faculty-only info.
- No student work without Nick confirming that it's cleared to share.
- No personal contact info beyond public school channels.
- When in doubt, ask Nick before pushing.

## Updating or removing

- To update a page, edit its folder and push. Don't change the slug, because that would break shared links.
- To remove a page, delete its folder and its `items.js` entry, then push.
