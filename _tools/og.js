// Makes a 1200×630 share image: the title on the cutting mat beside the item's drawing.
// usage: NODE_PATH="$(npm root -g)" node _tools/og.js "<Tag>" "<Title>" <slug>/og.png
// It uses thumb.svg from the same folder as the output, if there is one. The font is in /assets, so nothing else to install.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [tag, title, out] = process.argv.slice(2);
const font = fs.readFileSync(path.join(__dirname, '../assets/archivo.woff2')).toString('base64');
const drawing = path.join(path.dirname(out), 'thumb.svg');
const art = fs.existsSync(drawing) ? `<img src="data:image/svg+xml;base64,${fs.readFileSync(drawing).toString('base64')}">` : '';
const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const named = s => esc(s).replace('FabPLAI', 'FabPL<b style="font-weight:900">AI</b>');
const html = `<!doctype html><html><head><style>
@font-face{font-family:Archivo;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${font})}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:66px 60px 54px;background-color:#0d6552;color:#fff;font-family:Archivo,sans-serif;
background-image:linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:120px 120px,120px 120px,30px 30px,30px 30px;
display:grid;grid-template-columns:${art ? '480px 540px' : '1fr'};gap:60px;align-items:start}
.w{height:510px;display:flex;flex-direction:column;justify-content:space-between}
h1{margin:0;font-weight:800;font-stretch:110%;font-size:${art ? 68 : 120}px;line-height:1;letter-spacing:-.015em;text-wrap:balance}
p{margin:0;font-size:29px;font-weight:500;line-height:1.35;color:#d5ebe3}
.s{display:flex;align-items:center;height:510px;background:#fff;box-shadow:0 2px 2px rgba(0,20,14,.35),0 14px 24px -10px rgba(0,20,14,.6)}
.s img{width:100%}</style></head>
<body><div class="w"><h1${title.includes('FabPLAI') ? ' style="font-weight:500"' : ''}>${named(title)}</h1><p>${tag ? esc(tag) + ' from<br>' : ''}${named('Hawken FabPLAI')}</p></div>${art ? `<div class="s">${art}</div>` : ''}</body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
  await p.setContent(html);
  await p.evaluate(() => document.fonts.ready);
  for (let size = art ? 68 : 120; size > 40; size -= 4) {   // shrink long titles until they fit
    const fits = await p.evaluate(n => { const h = document.querySelector('h1'); h.style.fontSize = n + 'px'; return h.offsetHeight < 400 && h.scrollWidth <= h.clientWidth; }, size);
    if (fits) break;
  }
  await p.screenshot({ path: out });
  await b.close();
})();
