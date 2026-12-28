# Hawken FabPLAI: how this site works

This repo is **hawken-fabplay/publish**, Nick DiGiorgio's public site for school-facing work, called **Hawken FabPLAI** from the Hawken makerspaces and media lab. Live at **https://hawken-fabplay.netlify.app**. Netlify deploys `main` automatically on every push, with no build step.

Personal work does **not** go here. It goes to Nick's personal publishing repo on `ndigi-code`.

## Structure

```
/index.html          home page: the newest item plus paper cards on a cutting mat, reads items.js
/items.js            the list of everything published (newest first)
/assets/site.css     shared styles for every page
/assets/archivo.woff2 the one typeface, served from here
/assets/favicon.svg
/_template/          starting points for a page and a section (blocked from the live site)
/_tools/og.js        share-image generator (blocked from the live site)
/<slug>/index.html   one folder per published item (or section landing page)
/<section>/<page>/   pages inside a section
/<slug>/og.png       1200×630 share image for that item
/<slug>/thumb.svg    home-page thumbnail drawing (320×200)
/<slug>/…            the item's own images and files
/404.html
/netlify.toml
```

## Publishing a new item

1. Pick a **slug**: short, lowercase, dashes (`nerdy-derby-rules`). If the slug is already taken, pick a new one rather than overwriting it, unless Nick says to update that page.
2. Copy `_template/index.html` to `/<slug>/index.html` and fill in every `{{…}}`. For a standalone page, `{{BACK_HREF}}` is `/` and `{{BACK_LABEL}}` is `All items`.
3. Write the body using the shared classes (`h2`, `h3`, `blockquote`, `.callout`, `figure`). A tool or interactive page may bring its own inline CSS and JS. It still gets the shared top bar, fonts and colors.
4. Make `/<slug>/og.png` (1200×630) with `_tools/og.js`: `NODE_PATH="$(npm root -g)" node _tools/og.js "<Tag>" "<Title>" <slug>/og.png`. Make `thumb.svg` first, because the share image uses it.
5. Add an entry at the **top** of `items.js`.
6. Commit with a message like `Publish: <title>` and push to `main`. The live URL is `https://hawken-fabplay.netlify.app/<slug>/`.

When the content comes from a chat: build a designed page from it, not a transcript. Keep Nick's voice and his facts. Leave out the back-and-forth.

## Link-out entries

A project that already lives somewhere else (its own Netlify app, a tool, an older site) can be listed without a page here. Give its `items.js` entry a `url`, and the card opens that address in a new tab, marked with ↗.

- Thumbnail goes in `/assets/thumbs/<slug>.svg`, and the entry uses `thumb: "/assets/thumbs/<slug>.svg"` (a leading `/` means a path from the site root).
- Link-outs can sit inside a section too (`section: "<section>"`), for example a version history where each version is its own live site.
- If a project needs explanation, several links or screenshots, make it a normal page instead and put the live links on the page.
- Don't link out to anything that should stay internal (faculty-only boards, rosters, schedules) without Nick's OK.

## Thumbnails

Every item gets a hand-drawn thumbnail at `/<slug>/thumb.svg`, and `thumb: "thumb.svg"` in its `items.js` entry. Sections get one too, and so do pages inside a section (they show on the section's landing page).

- **Style:** a simple line drawing of what the post is about (the object, the tool, the idea), not the title in text. Plain white background, dark ink lines, one or two shapes filled in knife yellow (`#ffc629`), thin accent strokes in mat green (`#0b6b55`), light isometric where it helps. No words, no photos, no people.
- **Format:** an SVG with `viewBox="0 0 320 200"`, an `aria-label` describing the drawing, and its own `@media (prefers-color-scheme: dark)` block so it follows dark mode. Copy the `<defs>`/`<style>` header from an existing `thumb.svg` so all thumbnails match.
- **Check it** at full size and at 112px wide (the phone size) in light and dark before pushing.
- An item with no `thumb` shows a patterned placeholder with its tag, so nothing breaks if one is missing.

## Sections

A section is a project with several pages, like an event (rules, registration, results) or a course (overview plus one page per unit). It shows on the home page as a stack of paper that names its first few pages, and a landing page that lists its pages.

**Use a section when** a project will have three or more pages, or clearly will grow. One-off pages stay standalone. If a standalone page later needs siblings, turn it into a section: move the page to `/<section>/<page>/`, and leave a short redirect in `netlify.toml` from the old URL so shared links keep working.

**Starting a section:**
1. Copy `_template/section/index.html` to `/<section>/index.html`. Fill in TITLE, SUMMARY, SLUG (the section slug), TAG and INTRO. INTRO is optional HTML that sits above the page list (a `<div class="section-intro">…</div>` with a paragraph or two), or empty.
2. Make `/<section>/og.png` with `_tools/og.js` and the section's tag.
3. Add an entry to `items.js` with `type: "section"`.

**Adding a page to a section:**
1. Build it like any page, at `/<section>/<page>/index.html`. Set `{{SLUG}}` to `<section>/<page>`, `{{BACK_HREF}}` to `/<section>/`, and `{{BACK_LABEL}}` to the section's title.
2. Add an entry to `items.js` with `slug: "<section>/<page>"` and `section: "<section>"`. Add `order: 1, 2, 3…` when the pages have a natural sequence (steps, units); leave it out for pages that are just newest-first (updates, results).
3. Its og.png goes in `/<section>/<page>/og.png`.

The home page search still finds pages inside sections.

## House style

The site is a **cutting mat with paper on it**. Pages and cards are paper; everything around them is the mat.

- **The grid is real:** small squares are 1/4 in, heavy lines are 1 in (24px and 96px), and the ruler on the home page matches. Columns start on inch lines.
- **Color:** mat green, white paper, dark ink, and one knife yellow for the thing that is selected or most important. Everything lives as CSS variables in `assets/site.css`. Dark mode is automatic.
- **Type:** Archivo for everything, heavier and wider for titles. It is served from `/assets`, not Google.
- **The name** is Hawken FabPLAI, with the AI bolder than the rest: `Hawken FabPL<b class="ai">AI</b>`. Use plain "Hawken FabPLAI" where bold isn't possible, such as page titles.
- **A stack means a section.** Don't stack anything that isn't several pages.
- **Leave out:** small labels above headings, all-caps labels, monospace for anything but code, one italic or colored word in a headline, dots between bits of text, rounded cards, and cream with a rust accent. Item type and date go in the line under the summary.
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
