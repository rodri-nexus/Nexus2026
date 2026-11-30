// Saca un PNG por cuadro de escena.html. Uso: node cuadros.js guion.json carpeta fps total
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const [gj, out, fps, total] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const g = JSON.parse(fs.readFileSync(gj, "utf8"));
  await p.goto("file://" + path.join(__dirname, g.html || "escena.html"));
  await p.evaluate((g) => cargar(g), g);
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => render(0)); await p.waitForTimeout(500);
  fs.mkdirSync(out, { recursive: true });
  const n = Math.round(+total * +fps);
  // portada (los 2 primeros cuadros)
  await p.evaluate(([t, pt]) => render(t, pt), [g.portadaT, g.portada]);
  for (let i = 0; i < 2; i++) await p.screenshot({ path: path.join(out, `${String(i).padStart(5, "0")}.png`) });
  for (let i = 2; i < n; i++) {
    await p.evaluate((t) => render(t), i / +fps);
    await p.screenshot({ path: path.join(out, `${String(i).padStart(5, "0")}.png`) });
    if (i % 300 === 0) console.log("cuadro", i, "de", n);
  }
  await b.close();
})();
