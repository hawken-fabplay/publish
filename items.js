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

  Link-out entries (a live app or site hosted elsewhere, no page here):
    { slug: "how-big-is", url: "https://howbig.netlify.app/", thumb: "/assets/thumbs/how-big-is.svg", title, summary, date, tag }
  The card opens the url in a new tab. Their thumbnails live in /assets/thumbs/<slug>.svg.
*/
window.PUBLISHED = [
  {
    slug: "rollbot-arcade",
    thumb: "thumb.svg",
    title: "Rollbot Arcade",
    summary: "A makerspace screensaver that turns into an arcade game: Rollbot defends the lab from invaders that students design, with a shared scoreboard on a Raspberry Pi.",
    date: "2026-12-17",
    tag: "project"
  },
  {
    slug: "rise-alarm",
    thumb: "thumb.svg",
    title: "Rise: the puzzle alarm clock",
    summary: "A landscape phone alarm that keeps ringing until you solve the day's puzzle. One HTML file, free to play, open to remix.",
    date: "2026-12-11",
    tag: "tool"
  },
  {
    slug: "hawken-tv",
    thumb: "thumb.svg",
    title: "Hawken TV",
    summary: "Screen signage that pulls the daily schedule, rotation, announcements and weather from school documents into one live board.",
    date: "2026-12-09",
    tag: "project"
  },
  {
    slug: "four-week-calendar",
    thumb: "thumb.svg",
    title: "4-Week Teaching Calendar",
    summary: "The Upper School's four-week rotation as a clean, interactive calendar: classes, lunch waves and timing at a glance.",
    date: "2026-12-09",
    tag: "tool"
  },
  {
    slug: "credit-portfolio",
    type: "section",
    thumb: "thumb.svg",
    title: "Credit Portfolio",
    summary: "The design history of the Tessera credit portfolio, version by version, plus Graduate Profile and demo portfolios.",
    date: "2026-12-09",
    tag: "project"
  },
  {
    slug: "blog-post-agent",
    thumb: "thumb.svg",
    title: "Makerspace Blog Post Agent",
    summary: "Scans student Google Slides portfolios, anonymizes names, and drafts blog posts in Nick's voice, ready for the school website.",
    date: "2026-12-09",
    tag: "tool"
  },
  {
    slug: "credit-portfolio/tessera-website",
    section: "credit-portfolio",
    order: 1,
    url: "https://tesseraportfolio2.netlify.app/",
    thumb: "/assets/thumbs/tessera-website.svg",
    title: "Tessera Website",
    summary: "The Tessera website.",
    date: "2026-12-09",
    tag: "version"
  },
  {
    slug: "credit-portfolio/tessera-3",
    section: "credit-portfolio",
    order: 2,
    url: "https://tesseraportfolio2.netlify.app/tessera3.html",
    thumb: "/assets/thumbs/tessera-3.svg",
    title: "Tessera 3",
    summary: "Version 3. “Never been closer, yet so far away.”",
    date: "2026-12-09",
    tag: "version"
  },
  {
    slug: "credit-portfolio/tessera-2-2-black-pop",
    section: "credit-portfolio",
    order: 3,
    url: "https://tessera-4blackpop.netlify.app/",
    thumb: "/assets/thumbs/tessera-2-2-black-pop.svg",
    title: "Tessera 2.2 Black Pop Menu",
    summary: "Version 2.2 in black, with a pop-out sidebar that's great for showing experiences.",
    date: "2026-12-09",
    tag: "version"
  },
  {
    slug: "credit-portfolio/tessera-2-1-black",
    section: "credit-portfolio",
    order: 4,
    url: "https://tessera2.netlify.app/",
    thumb: "/assets/thumbs/tessera-2-1-black.svg",
    title: "Tessera 2.1 Black",
    summary: "Version 2.1, the first black version.",
    date: "2026-12-09",
    tag: "version"
  },
  {
    slug: "credit-portfolio/tessera-1-0-red",
    section: "credit-portfolio",
    order: 5,
    url: "https://tessera1.netlify.app/",
    thumb: "/assets/thumbs/tessera-1-0-red.svg",
    title: "Tessera 1.0 Red",
    summary: "Version 1 in dark red, with the workspace in a left column.",
    date: "2026-12-09",
    tag: "version"
  },
  {
    slug: "credit-portfolio/credit-0-2-early-red",
    section: "credit-portfolio",
    order: 6,
    url: "https://credit-nd-red1.netlify.app/",
    thumb: "/assets/thumbs/credit-0-2-early-red.svg",
    title: "Credit 0.2 Early Red",
    summary: "An early red version of the credit portfolio.",
    date: "2026-12-09",
    tag: "version"
  },
  {
    slug: "credit-portfolio/credit-0-0-mastery-blue",
    section: "credit-portfolio",
    order: 7,
    url: "https://creditnd.netlify.app/",
    thumb: "/assets/thumbs/credit-0-0-mastery-blue.svg",
    title: "Credit 0.0 Mastery Blue",
    summary: "Where it started: a blue, mastery-based credit profile of competencies.",
    date: "2026-12-09",
    tag: "version"
  },
  {
    slug: "credit-portfolio/graduate-profile",
    section: "credit-portfolio",
    order: 8,
    url: "https://portrait-graduate-popout.netlify.app/",
    thumb: "/assets/thumbs/graduate-profile.svg",
    title: "Graduate Profile Portrait System",
    summary: "AI-generated recognition cards for graduating seniors: seven character traits across Cum Laude, Magna and Summa tiers, with PDF export and a batch Apps Script pipeline.",
    date: "2026-12-09",
    tag: "project"
  },
  {
    slug: "credit-portfolio/demo-portfolio-v2",
    section: "credit-portfolio",
    order: 9,
    url: "https://tessera-portfolio-2.netlify.app/",
    thumb: "/assets/thumbs/demo-portfolio-v2.svg",
    title: "Demo Portfolio v2",
    summary: "The second demo portfolio, in clean red.",
    date: "2026-12-09",
    tag: "demo"
  },
  {
    slug: "credit-portfolio/demo-portfolio-njd",
    section: "credit-portfolio",
    order: 10,
    url: "https://portfoliond.netlify.app/",
    thumb: "/assets/thumbs/demo-portfolio-njd.svg",
    title: "Demo Portfolio NJD",
    summary: "A demonstration portfolio for potential student work.",
    date: "2026-12-09",
    tag: "demo"
  },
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
