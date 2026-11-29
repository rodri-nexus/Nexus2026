// Portadas navideñas de las historias destacadas y foto de perfil con gorrito (pedido de Rodrigo, 29/11).
// Uso: node scripts/instagram/navidad-portadas.js  → public/ig/destacadas/navidad/*.jpg y public/ig/perfil-navidad.jpg
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const salida = path.join(__dirname, "..", "..", "public", "ig");
const plantilla = "file://" + path.join(__dirname, "plantilla.html");
const DESTACADAS = [["clientes", "estrella"], ["que-es", "rayo"], ["antes-despues", "antes"], ["precio", "precio"], ["preguntas", "pregunta"]];
async function sacar(b, placa, archivo, alto) {
  const p = await b.newPage({ viewport: { width: 1080, height: alto } });
  await p.addInitScript((x) => (window.PLACA = x), placa);
  await p.goto(plantilla, { waitUntil: "networkidle" });
  const png = archivo.replace(/\.jpg$/, ".png");
  await p.screenshot({ path: png });
  await p.close();
  execFileSync("python3", ["-c", "import sys;from PIL import Image;Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2],quality=97,subsampling=0)", png, archivo]);
  fs.rmSync(png);
}
(async () => {
  const b = await chromium.launch();
  const dir = path.join(salida, "destacadas", "navidad"); fs.mkdirSync(dir, { recursive: true });
  for (const [n, icono] of DESTACADAS) await sacar(b, { tipo: "destacada", formato: "destacada", icono, navidad: true, gorro: true }, path.join(dir, `${n}.jpg`), 1920);
  await sacar(b, { tipo: "perfil", formato: "perfil", navidad: true }, path.join(salida, "perfil-navidad.jpg"), 1080);
  await b.close();
})();
