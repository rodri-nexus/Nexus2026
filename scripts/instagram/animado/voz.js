// Ayudas para los Reels que van con la voz que manda Rodrigo: tiempos reales de cada palabra y subtítulos dibujados.
const T_ = (x, y, t, s = 30, c = "#fff", f = "I", a = "middle", x2 = "") => `<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" fill="${c}" text-anchor="${a}" ${x2}>${esc(t)}</text>`;
const limpia = (w) => w.toLowerCase().replace(/[^\wáéíóúüñ]/g, "");
// segundo en que la voz dice una palabra (n = 0 la primera vez) dentro de una escena
function en(id, w, n = 0) { const i = G.escenas.findIndex((e) => e.id === id); const l = G.pal.filter((p) => p[3] === i && limpia(p[2]) === limpia(w)); if (!l[n]) throw new Error("falta " + id + "/" + w); return l[n][0]; }
const esCena = (T) => { let r = G.escenas[0]; for (const e of G.escenas) if (T >= e.ini) r = e; return r; };
const ini = (id) => G.escenas.find((e) => e.id === id).ini;
const _cx = document.createElement("canvas").getContext("2d");
const ancho = (t, s, f = "M") => { _cx.font = `${s}px ${f}`; return _cx.measureText(t).width; };
function subs(T, y = 1650) {
  let f = null; for (const x of G.frases) if (T >= x[0] - .03 && T < x[1]) f = x;
  if (!f) return "";
  const s = Math.min(84, 84 * 960 / ancho(f[2], 84)), k = .86 + .14 * pop(cl((T - f[0] + .03) / .13));
  return `<g transform="translate(540 ${y}) scale(${k.toFixed(3)})"><text text-anchor="middle" font-family="M" font-size="${s.toFixed(1)}" fill="#fff" stroke="#07101a" stroke-width="18" stroke-linejoin="round" paint-order="stroke">${esc(f[2])}</text></g>`;
}
function caja(T, t0, palabra, y, resto) {
  const l = palabra.slice(0, cl(Math.floor((T - t0) / .11), 0, palabra.length)), ok = l === palabra;
  return `<g transform="translate(540 ${y})"><rect x="-400" y="-56" width="800" height="112" rx="56" fill="#fff"/>
    <text x="-350" y="16" font-family="I" font-size="${l ? 44 : 38}" fill="${l ? "#18181b" : "#71717a"}">${l || "Dejá un comentario…"}${l && Math.floor(T * 3) % 2 ? "|" : ""}</text>
    <rect x="140" y="-38" width="230" height="76" rx="38" fill="${ok ? "#0077cc" : "#b2dffc"}"/>${T_(255, 13, "Publicar", 34, ok ? "#fff" : "#33566e")}</g>` + (resto ? T_(540, y + 108, resto, 36, "#e4e4e7") : "");
}
const placaPortada = (p) => `<g transform="translate(540 ${G.portadaY || 1290})"><rect x="-490" y="-140" width="980" height="280" rx="36" fill="#18181b" stroke="${C.oro}" stroke-width="4"/>${T_(0, -22, p[0], Math.min(76, 76 * 900 / ancho(p[0], 76)), "#fff", "M")}${T_(0, 82, p[1], Math.min(76, 76 * 900 / ancho(p[1], 76)), C.oro, "M")}</g>`;
