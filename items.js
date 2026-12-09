/*
  The list of everything published on this site — the home page reads this.
  Newest first. To add a page: make a folder with an index.html, then add an entry here.
  (A plain script instead of a JSON fetch, so it works on the school network and when opened from disk.)

  slug:    folder name, lowercase-with-dashes
  title:   shown on the home page
  summary: one sentence
  date:    YYYY-MM-DD
  tag:     one short word (guide, event, tool, project, notes…)

  Sections (a project with several pages):
    the section itself:  { slug: "nerdy-derby", type: "section", title, summary, date, tag }
    a page inside it:    { slug: "nerdy-derby/rules", section: "nerdy-derby", order: 1, title, summary, date, tag }
  Pages with a "section" are listed on that section's landing page, not on the home page.
  "order" is optional: numbered pages show in that order, the rest newest-first.
*/
window.PUBLISHED = [
  {
    slug: "icloud-album-gallery",
    thumb: "thumb.svg",
    title: "A one-click gallery for iCloud shared albums",
    summary: "A bookmark that redraws any iCloud shared album as a clean, scrollable gallery grouped by date, with a full-screen viewer.",
    date: "2026-12-09",
    tag: "tool"
  },
  {
    slug: "nerdy-derby/timing-system",
    section: "nerdy-derby",
    order: 1,
    thumb: "thumb.svg",
    title: "Building the Nerdy Derby race timer",
    summary: "Infrared beams, an ESP32 and a race control laptop that time a two-lane, 31 ft track and log every run to Google Sheets.",
    date: "2026-12-09",
    tag: "project"
  },
  {
    slug: "nerdy-derby",
    type: "section",
    thumb: "thumb.svg",
    title: "Nerdy Derby",
    summary: "Hawken’s car track event: build a car, register it, race it on a two-lane track with a homemade electronic timer.",
    date: "2026-12-09",
    tag: "event"
  },
  {
    slug: "slides-scroll-feed",
    thumb: "thumb.svg",
    title: "Turn a Google Slides deck into a scrolling signage feed",
    summary: "Show a deck people keep editing as a slow, endless vertical scroll on any screen. Free, with no server to run.",
    date: "2026-12-09",
    tag: "guide"
  },
  {
    slug: "fidget-clicker-cube",
    thumb: "thumb.svg",
    title: "Fidget Clicker Cube: how it goes together",
    summary: "A seven-step build guide for the Fab Lab's laser-cut and 3D-printed fidget cube, with a real keyboard switch inside.",
    date: "2026-12-09",
    tag: "guide"
  },
  {
    slug: "about",
    thumb: "thumb.svg",
    title: "What goes on FabPlay Published",
    summary: "Where the Hawken makerspaces and media lab put guides, events, course materials and project write-ups online, and what stays off.",
    date: "2026-12-08",
    tag: "guide"
  }
];
