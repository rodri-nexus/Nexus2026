// Dibuja los cuadros y se los pasa a ffmpeg por stdout (JPEG). node cuadros-voz.js guion.json fps desde hasta  |  con PRUEBA=carpeta saca solo los segundos de TIEMPOS
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path");
const [gj, fps, a, b] = process.argv.slice(2);
(async () => {
  const br = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on("pageerror", (e) => { console.error("ERROR", e.message); process.exitCode = 1; });
  const g = JSON.parse(fs.readFileSync(gj, "utf8")); await p.goto("file://" + path.join(__dirname, g.html));
  await p.evaluate((g) => cargar(g), g); await p.evaluate(() => Promise.all([document.fonts.load("40px M"), document.fonts.load("40px I")]).then(() => document.fonts.ready)); await p.evaluate(() => render(5)); await p.waitForTimeout(600);
  const foto = () => p.screenshot({ type: "jpeg", quality: 95 });
  if (process.env.PRUEBA) { await p.evaluate(([t, x]) => render(t, x), [g.portadaT, g.portada]); fs.writeFileSync(process.env.PRUEBA + "/portada.jpg", await foto());
    for (const t of process.env.TIEMPOS.split(",")) { await p.evaluate((t) => render(t), +t); fs.writeFileSync(`${process.env.PRUEBA}/${(+t).toFixed(1).padStart(4, "0")}.jpg`, await foto()); } }
  else for (let i = +a; i < +b; i++) { await p.evaluate(([t, x, pt]) => x ? render(pt, x) : render(t), [i / +fps, i < 2 ? g.portada : null, g.portadaT]); if (!process.stdout.write(await foto())) await new Promise((r) => process.stdout.once("drain", r)); }
  await br.close();
})();
