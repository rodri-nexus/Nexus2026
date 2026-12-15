// Regenera un solo día de matero-diciembre.js (DIA=1216 node scripts/instagram/hd/matero.js matero-un-dia).
const m = require("./matero-diciembre.js");
const d = process.env.DIA;
module.exports = { carruseles: m.carruseles.filter((c) => c.carpeta.includes("/" + d + "-")), historias: m.historias.filter((h) => h.archivo.startsWith(d)) };
