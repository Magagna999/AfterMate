// Genera le immagini promozionali del Chrome Web Store (riquadro piccolo 440×280, grande 1400×560) nelle 5 lingue.
//   node scripts/promo-tiles.cjs      → store/promo/<lingua>-small.png e <lingua>-marquee.png
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const root = path.resolve(__dirname, '..'), out = path.join(root, 'store/promo');
fs.mkdirSync(out, { recursive: true });
const T = {
  it: ['Analizza. Studia. Migliora.', 'Stockfish e scouting per chess.com e Lichess', 'Solo partite terminate · tutto in locale'],
  en: ['Review. Scout. Improve.', 'Stockfish and scouting for chess.com and Lichess', 'Finished games only · everything local'],
  es: ['Analiza. Estudia. Mejora.', 'Stockfish y scouting para chess.com y Lichess', 'Solo partidas terminadas · todo en local'],
  de: ['Analysieren. Studieren. Verbessern.', 'Stockfish und Scouting für chess.com und Lichess', 'Nur beendete Partien · alles lokal'],
  fr: ['Analyse. Étudie. Progresse.', 'Stockfish et scouting pour chess.com et Lichess', 'Parties terminées uniquement · tout en local'],
};
const img = (n) => 'file://' + path.join(root, 'docs/pdf/img', n);
const shotImg = (l, n) => 'file://' + path.join(root, 'store/promo/src', `${l}-${n}.png`);   // ritagli del pannello nella lingua (vedi store-screenshots.cjs, file p-*.png)
const font = 'file://' + path.join(root, 'extension/fonts/space-grotesk-latin-700-normal.woff2');
const page = (w, h, l, big) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:SG;font-weight:700;src:url(${font})}
*{box-sizing:border-box}body{margin:0;width:${w}px;height:${h}px;overflow:hidden;font-family:SG,system-ui,sans-serif;color:#fff;
background:radial-gradient(${w * .6}px ${h * .9}px at 95% -10%,rgba(255,120,60,.55),transparent 70%),radial-gradient(${w * .6}px ${h}px at -10% 30%,rgba(140,100,255,.6),transparent 70%),#0e1030;position:relative}
.col{position:absolute;left:${big ? 70 : 28}px;top:${big ? 60 : 24}px;bottom:${big ? 60 : 24}px;width:${big ? 720 : 260}px;display:flex;flex-direction:column;justify-content:space-between}
.logo{display:flex;align-items:center;gap:${big ? 16 : 10}px;font-size:${big ? 38 : 22}px;font-weight:700}
.logo img{width:${big ? 64 : 38}px;height:${big ? 64 : 38}px;border-radius:${big ? 16 : 10}px}
h1{margin:0;font-size:${big ? 72 : 31}px;line-height:1.08;letter-spacing:-.02em;background:linear-gradient(135deg,#ffd35a,#ff9a3c 55%,#ff5f6d);-webkit-background-clip:text;color:transparent}
p{margin:0;font:600 ${big ? 24 : 13}px/1.35 system-ui,sans-serif;color:#cfd2ff}
p b{display:block;color:#fff;font-weight:700;margin-bottom:${big ? 6 : 3}px}
.shot{position:absolute;border-radius:${big ? 24 : 14}px;box-shadow:0 ${big ? 24 : 12}px ${big ? 60 : 30}px rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.18)}
</style><body>
<div class="col"><div class="logo"><img src="${img('mascot.png')}"><span>AfterMate</span></div>
<h1>${T[l][0]}</h1><p><b>${T[l][1]}</b>${T[l][2]}</p></div>
${big ? `<img class="shot" style="left:850px;top:60px;width:240px" src="${shotImg(l, 'partita-1')}"><img class="shot" style="left:1120px;top:130px;width:240px" src="${shotImg(l, 'avversario')}">`
      : `<img class="shot" style="left:312px;top:24px;width:110px" src="${shotImg(l, 'partita-1')}">`}`;
(async () => {
  const b = await chromium.launch();
  for (const l of Object.keys(T)) for (const [name, w, h, big] of [['small', 440, 280, false], ['marquee', 1400, 560, true]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const f = path.join(require('os').tmpdir(), `promo-${l}-${name}.html`); fs.writeFileSync(f, page(w, h, l, big)); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(out, `${l}-${name}.png`) }); await p.close();
  }
  await b.close(); console.log('Creati:', fs.readdirSync(out).join(' '));
})();
