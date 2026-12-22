// Foto's (uit voetatelier.be) naar webp, het woordmerk als vector (nagetekend uit Bodoni Moda) en de deelafbeelding.
// node tools/beelden.cjs
const fs = require("fs"), path = require("path"), H = "/home/jeroom/hulpmiddelen/node/node_modules/";
const sharp = require(H + "sharp"), potrace = require(H + "potrace"), { chromium } = require(H + "playwright");
const R = path.join(__dirname, ".."), B = "/home/jeroom/klanten/voetatelier/site/assets/img/", INKT = "#1D2747", ZALM = "#E98F78";
const trek = (buf) => new Promise((ok, nok) => { const p = new potrace.Potrace(); p.setParameters({ turdSize: 8, optTolerance: 0.2, threshold: 128 }); p.loadImage(buf, (e) => (e ? nok(e) : ok(p.getPathTag("X").match(/ d="([^"]+)"/)[1]))); });
(async () => {
  for (const [bron, uit, br, vak] of [["bg/praktijk.jpg", "praktijk", [900, 1800], { left: 0, top: 130, width: 2048, height: 1280 }], ["bg/praktijk.jpg", "praktijk-hoog", [700, 1040], { left: 780, top: 90, width: 1040, height: 1380 }], ["bg/praktijk2.jpg", "behandeling", [600, 1000]], ["misc/justine.png", "justine", [420, 837]], ["misc/lieven.jpg", "lieven", [420]], ["misc/orthese.jpg", "orthese", [640, 1280]]])
    for (const w of br) { let s = sharp(B + bron); if (vak) s = s.extract(vak); const i = await s.resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${R}/assets/foto/${uit}-${w}.webp`); console.log(uit, i.width, i.height, (i.size / 1024) | 0, "kB"); }
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 620 }, deviceScaleFactor: 3 });
  const font = (f) => "data:font/woff2;base64," + fs.readFileSync(R + (f.startsWith("bodoni") ? "/tools/bron/" : "/assets/fonts/") + f).toString("base64");
  await p.setContent(`<style>@font-face{font-family:B;src:url(${font("bodoni-moda.woff2")});font-weight:400 900}@font-face{font-family:A;src:url(${font("atkinson-next.woff2")});font-weight:200 800}body{margin:0;background:#fff}div{position:absolute;left:40px;top:20px;font:500 380px/1 B;letter-spacing:-.01em;color:#000;white-space:nowrap}i{font-style:normal;position:relative}</style><div>al<i>ı</i>nea</div>`);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  const m = await p.evaluate(() => { const r = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; }; return { d: r(document.querySelector("div")), i: r(document.querySelector("i")) }; });
  const d = await trek(await p.screenshot()), W = Math.ceil((m.d[0] + m.d[2] + 10) * 3), cx = (m.i[0] + m.i[2] / 2) * 3, H0 = 330, H1 = 1080;
  const merk = (inkt) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="100 ${H0 - 210} ${W - 90} ${H1 - H0 + 210}" role="img" aria-label="alinea"><path fill-rule="evenodd" fill="${inkt}" stroke="${inkt}" stroke-width="7" d="${d}"/><circle cx="${cx.toFixed(0)}" cy="336" r="68" fill="${ZALM}"/></svg>\n`;
  fs.writeFileSync(R + "/assets/logo/woordmerk.svg", merk(INKT)); fs.writeFileSync(R + "/assets/logo/woordmerk-wit.svg", merk("#FFFFFF"));
  // deelafbeelding 1200 x 630
  const u = (f) => "data:image/" + (f.endsWith("svg") ? "svg+xml" : "webp") + ";base64," + fs.readFileSync(R + f).toString("base64");
  const q = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await q.setContent(`<style>@font-face{font-family:A;src:url(${font("atkinson-next.woff2")});font-weight:200 800}body{margin:0;width:1200px;height:630px;display:grid;grid-template-columns:600px 600px;background:#F8D8CE;color:${INKT};font-family:A}img.f{width:600px;height:630px;object-fit:cover}div{padding:64px 56px;display:flex;flex-direction:column;justify-content:space-between}h1{font-size:58px;line-height:1.08;font-weight:700;margin:0}p{font-size:27px;margin:0}</style><div><img src="${u("/assets/logo/woordmerk.svg")}" width="230"><h1>Voetatelier Lieven begint een nieuwe alinea.</h1><p>Voetverzorging in Oostende</p></div><img class="f" src="${u("/assets/foto/praktijk-hoog-1040.webp")}">`);
  await q.waitForTimeout(400); await q.screenshot({ path: R + "/og-image.jpg", type: "jpeg", quality: 86 });
  const z = await b.newPage({ viewport: { width: 1200, height: 420 } }); await z.setContent(`<body style="margin:0;background:#F8D8CE"><img src="${u("/assets/logo/woordmerk.svg")}" style="width:700px;margin:60px">`); await z.waitForTimeout(200); await z.screenshot({ path: R + "/../brandkit/bron/controle-woordmerk.png" });
  // favicon: de a met de punt
  const f = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 2 });
  await f.setContent(`<style>@font-face{font-family:B;src:url(${font("bodoni-moda.woff2")});font-weight:400 900}body{margin:0;background:#fff}div{position:absolute;left:0;width:430px;text-align:center;top:-52px;font:700 520px/1 B}</style><div>a</div>`);
  await f.evaluate(() => document.fonts.ready); await f.waitForTimeout(200); const a = await trek(await f.screenshot());
  const ico = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="RX" fill="#F8D8CE"/><path fill-rule="evenodd" fill="${INKT}" stroke="${INKT}" stroke-width="14" d="${a}"/><circle cx="845" cy="745" r="78" fill="${ZALM}"/></svg>`;
  fs.writeFileSync(R + "/favicon.svg", ico.replace("RX", "220"));
  const png = (n, rx) => sharp(Buffer.from(ico.replace("RX", rx))).resize(n, n).png().toBuffer();
  for (const [n, uit] of [[180, "apple-touch-icon"], [192, "icon-192"], [512, "icon-512"]]) fs.writeFileSync(`${R}/${uit}.png`, await png(n, "0"));
  const p32 = await png(48, "220"), k = Buffer.alloc(22); k.writeUInt16LE(1, 2); k.writeUInt16LE(1, 4); k.writeUInt8(48, 6); k.writeUInt8(48, 7); k.writeUInt16LE(1, 10); k.writeUInt16LE(32, 12); k.writeUInt32LE(p32.length, 14); k.writeUInt32LE(22, 18); fs.writeFileSync(R + "/favicon.ico", Buffer.concat([k, p32]));
  await b.close();
})();
