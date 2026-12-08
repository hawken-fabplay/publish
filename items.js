/*
  The list of everything published on this site — the home page reads this.
  Newest first. To add a page: make a folder with an index.html, then add an entry here.
  (A plain script instead of a JSON fetch, so it works on the school network and when opened from disk.)

  slug:    folder name, lowercase-with-dashes
  title:   shown on the home page
  summary: one sentence
  date:    YYYY-MM-DD
  tag:     one short word (guide, event, tool, project, notes…)
*/
window.PUBLISHED = [
  {
    slug: "hello-fabplay",
    title: "Hello, FabPlay",
    summary: "A test page to confirm publishing works end to end: Claude → GitHub → Netlify.",
    date: "2026-12-08",
    tag: "notes"
  }
];
