// Carruseles e historias de Hogar Digital, línea matera (plantilla matero.html), en public/ig/hd/ (se publican desde https://nevux.ar/ig/hd/...).
// Uso: node scripts/instagram/hd/matero.js matero-fijados   (necesita Playwright con Chromium)
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const semana = process.argv[2] || "matero-fijados";
const { carruseles, historias } = require(`./${semana}.js`);
const salida = path.join(__dirname, "..", "..", "..", "public", "ig", "hd");
const plantilla = "file://" + path.join(__dirname, "matero.html");

async function sacar(b, pieza, archivo, alto) {
  const p = await b.newPage({ viewport: { width: 1080, height: alto } });
  await p.addInitScript((x) => (window.PIEZA = x), pieza);
  await p.goto(plantilla, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(150);
  // Máxima calidad para subir a mano en Business Suite: PNG sin pérdida y JPG al 97 % con color completo (4:4:4)
  const png = archivo.replace(/\.jpg$/, ".png");
  await p.screenshot({ path: png, type: "png" });
  await p.close();
  require("child_process").execFileSync("python3", ["-c", "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=97,subsampling=0,optimize=True)", png, archivo]);
  fs.rmSync(png);
}

(async () => {
  const b = await chromium.launch();
  for (const c of carruseles) {
    const dir = path.join(salida, c.carpeta);
    fs.mkdirSync(dir, { recursive: true });
    for (const [i, placa] of c.placas.entries()) {
      await sacar(b, { ...placa, formato: "post", pag: `${i + 1}/${c.placas.length}` }, path.join(dir, `${i + 1}.jpg`), 1350);
    }
    fs.writeFileSync(path.join(dir, "caption.txt"), c.caption + "\n");
    console.log(c.carpeta, c.placas.length, "placas");
  }
  const dh = path.join(salida, "historias");
  fs.mkdirSync(dh, { recursive: true });
  for (const h of historias) await sacar(b, { ...h, formato: "historia" }, path.join(dh, `${h.archivo}.jpg`), 1920);
  console.log(historias.length, "historias");
  await b.close();
})();
