// Portadas nuevas de las historias destacadas (19/12): navideñas (con gorro) y lisas.
// Uso: NODE_PATH=$(npm root -g) node scripts/instagram/destacadas-2-portadas.js → public/ig/destacadas/v2/{navidad,lisa}/*.jpg
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const plantilla = "file://" + path.join(__dirname, "plantilla.html");
const base = path.join(__dirname, "..", "..", "public", "ig", "destacadas", "v2");
const LISTA = [["1-tiendas", "bolsa"], ["2-webs", "web"], ["3-como-funciona", "pasos"], ["4-precios", "precio"], ["5-preguntas", "pregunta"], ["6-quien-soy", "persona"]];
(async () => {
  const b = await chromium.launch();
  for (const nav of [true, false]) {
    const dir = path.join(base, nav ? "navidad" : "lisa"); fs.mkdirSync(dir, { recursive: true });
    for (const [n, icono] of LISTA) {
      const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
      await p.addInitScript((x) => (window.PLACA = x), { tipo: "destacada", formato: "destacada", icono, navidad: nav, gorro: nav });
      await p.goto(plantilla, { waitUntil: "networkidle" });
      const png = path.join(dir, n + ".png");
      await p.screenshot({ path: png }); await p.close();
      execFileSync("python3", ["-c", "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=97,subsampling=0)", png, png.replace(/png$/, "jpg")]);
      fs.rmSync(png);
    }
  }
  await b.close();
})();
