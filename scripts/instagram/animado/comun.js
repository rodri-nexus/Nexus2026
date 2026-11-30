// Piezas de dibujo compartidas por las escenas animadas (escena.html y versus.html).

const W = 1080, H = 1920, PISO = 1390;
var G = null; // guion: { escenas: [{id, ini, fin, marcas: {palabra: t}}], palabras: [[ini, fin, txt, clave]], piezas }
const C = { verde: "#16a34a", verde2: "#34d399", oro: "#f5c542", rojo: "#e11d48", azul: "#60a5fa", oscuro: "#18181b", crema: "#fffaf0", gris: "#a1a1aa" };
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const pop = (x) => { x = cl(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const rng = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

// ---------- piezas de dibujo ----------
function nieve(T) {
  let o = "";
  for (let i = 0; i < 70; i++) {
    const x0 = rng(i) * W, y0 = rng(i + 99) * H, v = 40 + rng(i + 7) * 80, r = 3 + rng(i + 3) * 6;
    const y = (y0 + v * T) % (H + 40) - 20, x = x0 + 24 * Math.sin(T * 1.1 + i);
    o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" opacity="${(.55 + rng(i + 5) * .4).toFixed(2)}"/>`;
  }
  return o;
}
const yCable = (x) => 30 + 34 * Math.sin(Math.PI * ((x % 270) / 270));
function guirnalda(T) {
  let o = `<polyline fill="none" stroke="#3f463d" stroke-width="5" points="${Array.from({ length: 181 }, (_, i) => `${i * 6},${yCable(i * 6).toFixed(1)}`).join(" ")}"/>`;
  const cols = [C.rojo, C.oro, C.verde2, C.azul];
  let k = 0;
  for (let x = 30; x < W; x += 68, k++) {
    const y = yCable(x) + 14, on = ((k + Math.floor(T * 2.2)) % 3) !== 0, c = cols[k % 4];
    if (on) o += `<circle cx="${x}" cy="${y}" r="22" fill="${c}" opacity=".35" filter="url(#bl)"/>`;
    o += `<rect x="${x - 6}" y="${y - 16}" width="12" height="9" fill="#5b6258"/><ellipse cx="${x}" cy="${y + 2}" rx="10" ry="13" fill="${c}" opacity="${on ? 1 : .35}"/>`;
  }
  return o;
}
function bolitas(T, hechas, actual) {
  if (!G.piezas) return "";
  let o = "";
  const cols = [C.rojo, C.oro, C.verde, C.azul, C.rojo, C.oro], n = G.piezas;
  for (let i = 0; i < n; i++) {
    const x = W / 2 + (i - (n - 1) / 2) * 92, y = 150;
    o += `<line x1="${x}" y1="${yCable(x) + 6}" x2="${x}" y2="${y - 30}" stroke="#8a8a80" stroke-width="3"/>`;
    o += `<rect x="${x - 9}" y="${y - 38}" width="18" height="12" rx="3" fill="#c9a24a"/>`;
    const ok = i < hechas;
    if (i === actual) { const g = 6 + 3 * Math.sin(T * 6); o += `<circle cx="${x}" cy="${y}" r="${31 + g}" fill="none" stroke="${C.oro}" stroke-width="5"/>`; }
    o += ok ? `<circle cx="${x}" cy="${y}" r="30" fill="${cols[i]}"/><circle cx="${x - 10}" cy="${y - 11}" r="7" fill="#fff" opacity=".6"/>`
            : `<circle cx="${x}" cy="${y}" r="30" fill="#fff" stroke="#d4d4d8" stroke-width="4"/>`;
    o += `<text x="${x}" y="${y + 11}" text-anchor="middle" font-family="I" font-size="30" fill="${ok ? "#fff" : "#a1a1aa"}">${i + 1}</text>`;
  }
  return o;
}
function pill(txt, color, a, y = 236) {
  if (!txt || a <= 0) return "";
  const w = txt.length * 23 + 80, s = pop(a);
  return `<g transform="translate(${W / 2} ${y}) scale(${s.toFixed(3)})" opacity="${cl(a * 3).toFixed(2)}">
    <rect x="${-w / 2}" y="-34" width="${w}" height="68" rx="34" fill="${color}"/>
    <text y="13" text-anchor="middle" font-family="I" font-size="34" fill="#fff" letter-spacing="2">${esc(txt)}</text></g>`;
}
// persona: x, color, fase de caminata (0 = quieta), globo opcional, bolsas
function persona(x, col, paso, o = {}) {
  const y = o.y ?? PISO, sw = paso ? Math.sin(paso) * (o.zancada || 16) : 0, piel = o.piel || "#f2c9a0";
  const esc2 = o.esc || 1, flip = o.flip ? -1 : 1;
  let g = `<g transform="translate(${x.toFixed(1)} ${y}) scale(${(esc2 * flip).toFixed(2)} ${esc2})">
    <ellipse cx="0" cy="4" rx="42" ry="10" fill="#000" opacity=".12"/>
    <line x1="-11" y1="-70" x2="${-11 + sw}" y2="0" stroke="#3f3f46" stroke-width="15" stroke-linecap="round"/>
    <line x1="11" y1="-70" x2="${11 - sw}" y2="0" stroke="#3f3f46" stroke-width="15" stroke-linecap="round"/>
    <rect x="-30" y="-170" width="60" height="110" rx="26" fill="${col}"/>
    <circle cx="0" cy="-200" r="30" fill="${piel}"/>
    <path d="M-30 -206 a30 30 0 0 1 60 0 q-30 -14 -60 0z" fill="${o.pelo || "#3b2a20"}"/>
    <circle cx="9" cy="-198" r="4" fill="#18181b"/><circle cx="23" cy="-198" r="4" fill="#18181b"/>`;
  if (o.gorro) g += `<path d="M-32 -214 q32 -60 70 -6 q-38 -18 -70 6z" fill="${C.rojo}"/><circle cx="40" cy="-220" r="9" fill="#fff"/><rect x="-34" y="-222" width="66" height="14" rx="7" fill="#fff"/>`;
  if (o.bolsas) for (let b = 0; b < o.bolsas; b++) g += `<rect x="${24 + b * 16}" y="${-112 + b * 6}" width="34" height="40" rx="5" fill="${b ? C.oro : C.verde}"/><path d="M${30 + b * 16} ${-112 + b * 6} q11 -16 22 0" fill="none" stroke="#3f3f46" stroke-width="3"/>`;
  g += `</g>`;
  if (o.globo) {
    const bx = x, by = y - 300, t = o.globo, roj = o.globoColor || "#fff";
    const w = Math.max(70, t.length * 26 + 34);
    g += `<g transform="translate(${bx} ${by}) scale(${pop(o.globoA ?? 1).toFixed(2)})"><rect x="${-w / 2}" y="-34" width="${w}" height="64" rx="22" fill="${roj}" stroke="#18181b" stroke-width="3"/>
      <path d="M-10 29 l10 16 l10 -16" fill="${roj}" stroke="#18181b" stroke-width="3"/><rect x="-12" y="26" width="24" height="5" fill="${roj}"/>
      <text y="12" text-anchor="middle" font-family="M" font-size="34" fill="${roj === "#fff" ? "#18181b" : "#fff"}">${esc(t)}</text></g>`;
  }
  return g;
}
// camina de x0 a x1 entre t0 y t1 (segundos de la escena)
const anda = (lt, t0, t1, x0, x1) => { const k = cl((lt - t0) / (t1 - t0)); return { x: x0 + (x1 - x0) * k, paso: k > 0 && k < 1 ? lt * 11 : 0, k }; };

function arbol(T) {
  const x = 985, y = PISO;
  let o = `<rect x="${x - 12}" y="${y - 60}" width="24" height="60" fill="#7c4a2a"/>`;
  [[210, 150], [160, 255], [110, 345]].forEach(([w, yy], i) => o += `<path d="M${x - w / 2} ${y - 50 - i * 95} L${x} ${y - 50 - yy - 40} L${x + w / 2} ${y - 50 - i * 95}z" fill="${["#166534", "#15803d", "#16a34a"][i]}"/>`);
  o += `<path d="M${x} ${y - 470} l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3z" fill="${C.oro}"/>`;
  for (let i = 0; i < 9; i++) { const yy = y - 90 - i * 38, xx = x + Math.sin(i * 2.3) * (60 - i * 5); o += `<circle cx="${xx}" cy="${yy}" r="8" fill="${[C.rojo, C.oro, C.azul][i % 3]}" opacity="${((i + Math.floor(T * 3)) % 3) ? 1 : .4}"/>`; }
  return o;
}
// la tiendita: a = armado (0..1), con detalles según "d"
function tienda(T, a, d = {}) {
  if (a <= 0) return "";
  const s = pop(cl(a / .35));
  let o = `<g transform="translate(540 ${PISO}) scale(${s.toFixed(3)}) translate(-540 ${-PISO})">`;
  o += `<rect x="190" y="740" width="700" height="650" fill="#fffdf8" stroke="#e7e1d4" stroke-width="4"/>`;
  o += `<rect x="190" y="1330" width="700" height="60" fill="#ece5d6"/>`;
  o += `<rect x="160" y="690" width="760" height="60" rx="10" fill="#27272a"/>`;
  o += `<path d="M168 690 q30 -26 60 0 q30 -24 60 0 q30 -26 60 0 q30 -22 60 0 q30 -26 60 0 q30 -24 60 0 q30 -26 60 0 q30 -22 60 0 q30 -26 60 0 q30 -24 60 0 q30 -26 60 0 q30 -22 60 0 q22 -18 44 0z" fill="#fff"/>`;
  // cartel
  const sc = cl((a - .25) / .2);
  if (sc > 0) o += `<g transform="translate(540 ${560 + (1 - pop(sc)) * -180})"><rect x="-250" y="-60" width="500" height="120" rx="14" fill="#18181b"/><text y="22" text-anchor="middle" font-family="M" font-size="64" fill="${C.verde2}">TU TIENDA</text></g>`;
  // toldo
  const tw = cl((a - .4) / .2);
  if (tw > 0) { let p = ""; for (let i = 0; i < 10; i++) p += `<rect x="${190 + i * 70}" y="750" width="70" height="${90 * tw}" fill="${i % 2 ? "#fff" : C.verde}"/>`; o += p; for (let i = 0; i < 10; i++) o += `<path d="M${190 + i * 70} ${750 + 90 * tw} q35 ${30 * tw} 70 0" fill="${i % 2 ? "#fff" : C.verde}"/>`; }
  // luces del toldo
  for (let i = 0; i < 12; i++) { const x = 205 + i * 61; o += `<circle cx="${x}" cy="${752 + 6 * Math.sin(i)}" r="9" fill="${[C.rojo, C.oro, C.azul][i % 3]}" opacity="${a < .6 ? 0 : ((i + Math.floor(T * 2.5)) % 3 ? 1 : .35)}"/>`; }
  // vidriera y productos
  o += `<rect x="230" y="900" width="380" height="350" rx="10" fill="#dcefe8" stroke="#c7ddd4" stroke-width="4"/>`;
  const pr = cl((a - .55) / .25);
  const prods = [[300, "#f97316"], [420, C.azul], [540, "#ec4899"]];
  prods.forEach(([x, c], i) => {
    const k = pop(cl(pr * 3 - i));
    if (k <= 0) return;
    o += `<g transform="translate(${x} 1110) scale(${k.toFixed(2)})"><rect x="-42" y="-40" width="84" height="110" rx="10" fill="${c}"/><path d="M-42 -40 l-26 30 18 16 8 -10z M42 -40 l26 30 -18 16 -8 -10z" fill="${c}"/><circle cy="-40" r="16" fill="#dcefe8"/></g>`;
    const tg = cl((a - .82) / .1 - i * .3);
    if (tg > 0) {
      const promo = d.precio, w = promo ? 130 : 100;
      o += `<g transform="translate(${x} 960) scale(${pop(tg).toFixed(2)})"><rect x="${-w / 2}" y="-26" width="${w}" height="52" rx="10" fill="${promo ? C.verde : "#fff"}" stroke="#18181b" stroke-width="3"/><text y="11" text-anchor="middle" font-family="I" font-size="28" fill="${promo ? "#fff" : "#18181b"}">${promo ? "-10%" : "$$$"}</text></g>`;
    }
  });
  // puerta con corona
  o += `<rect x="660" y="960" width="190" height="370" rx="8" fill="#27272a"/><circle cx="830" cy="1150" r="9" fill="${C.oro}"/>`;
  o += `<circle cx="755" cy="1040" r="44" fill="none" stroke="#15803d" stroke-width="20"/><circle cx="755" cy="1084" r="9" fill="${C.rojo}"/>`;
  // nieve en el techo
  o += `<path d="M160 694 q40 -22 80 -4 q50 -20 100 0 q50 -22 110 -2 q60 -20 120 0 q50 -22 110 0 q60 -20 120 0 q40 -14 60 6z" fill="#fff" opacity=".95"/>`;
  // cinta de envío
  if (d.envio > 0) { const k = pop(d.envio); o += `<g transform="translate(540 870) scale(${k.toFixed(2)} 1)"><rect x="-330" y="-30" width="660" height="60" rx="8" fill="${C.oscuro}"/><text y="12" text-anchor="middle" font-family="I" font-size="34" fill="${C.oro}" letter-spacing="3">ENVÍO A TODO EL PAÍS</text></g>`; }
  // sellos de confianza (arriba del cartel)
  if (d.sellos > 0) [["COMPRA PROTEGIDA", 300, 270], ["CAMBIOS", 545, 170], ["WHATSAPP", 760, 200]].forEach(([t, x, w], i) => { const k = pop(cl(d.sellos * 3 - i)); if (k > 0) o += `<g transform="translate(${x} 440) scale(${k.toFixed(2)})"><rect x="${-w / 2}" y="-28" width="${w}" height="56" rx="28" fill="${C.verde}"/><text y="10" text-anchor="middle" font-family="I" font-size="24" fill="#fff">${t}</text></g>`; });
  // reloj de corte
  if (d.reloj > 0) { const k = pop(d.reloj), seg = Math.max(0, 59 - Math.floor(T * 1) % 60); o += `<g transform="translate(755 1210) scale(${k.toFixed(2)})"><rect x="-88" y="-50" width="176" height="100" rx="14" fill="${C.oro}"/><text y="-12" text-anchor="middle" font-family="I" font-size="20" fill="#18181b">SALE HOY</text><text y="32" text-anchor="middle" font-family="M" font-size="40" fill="#18181b">02:14:${String(seg).padStart(2, "0")}</text></g>`; }
  // promo llevá 2
  if (d.lleva > 0) { const k = pop(d.lleva); o += `<g transform="translate(420 1225) scale(${k.toFixed(2)})"><rect x="-170" y="-34" width="340" height="68" rx="14" fill="${C.rojo}"/><text y="12" text-anchor="middle" font-family="M" font-size="34" fill="#fff">LLEVÁ 2: -15%</text></g>`; }
  o += `</g>`;
  return o;
}
function tarjetaPago(a, envio) {
  if (a <= 0) return "";
  const k = pop(a);
  return `<g transform="translate(800 520) scale(${k.toFixed(2)})"><rect x="-190" y="-130" width="380" height="260" rx="22" fill="#fff" stroke="#18181b" stroke-width="4"/>
    <text x="-160" y="-80" font-family="M" font-size="34" fill="#18181b">Pago</text>
    <text x="-160" y="-28" font-family="I" font-size="28" fill="#52525b">Producto</text><text x="160" y="-28" text-anchor="end" font-family="I" font-size="28" fill="#18181b">$25.000</text>
    <text x="-160" y="18" font-family="I" font-size="28" fill="${envio ? C.rojo : C.verde}">Envío</text><text x="160" y="18" text-anchor="end" font-family="I" font-size="28" fill="${envio ? C.rojo : C.verde}">${envio ? "+$6.500" : "ya lo sabía"}</text>
    <rect x="-160" y="50" width="320" height="56" rx="12" fill="#18181b"/><text y="88" text-anchor="middle" font-family="I" font-size="28" fill="#fff">Pagar</text></g>`;
}
function tablero(a, ok) {
  if (a <= 0) return "";
  const k = pop(a);
  let o = `<g transform="translate(800 500) scale(${k.toFixed(2)})"><rect x="-200" y="-150" width="400" height="300" rx="22" fill="#fff" stroke="#18181b" stroke-width="4"/>
    <text x="-170" y="-96" font-family="M" font-size="30" fill="#18181b">Preguntas frecuentes</text>`;
  ["¿Cuánto tarda?", "¿Tiene garantía?", "¿Cómo pago?"].forEach((t, i) => {
    const y = -40 + i * 66, h = cl(ok * 3 - i);
    o += `<text x="-170" y="${y + 10}" font-family="I" font-size="28" fill="#3f3f46">${t}</text>`;
    o += h > 0 ? `<circle cx="160" cy="${y}" r="${20 * pop(h)}" fill="${C.verde}"/><path d="M150 ${y} l7 8 14 -15" fill="none" stroke="#fff" stroke-width="5"/>` : `<circle cx="160" cy="${y}" r="20" fill="#e4e4e7"/>`;
  });
  return o + `</g>`;
}
function confeti(lt) {
  let o = "";
  for (let i = 0; i < 60; i++) {
    const x = 120 + rng(i) * 840, v = 300 + rng(i + 4) * 500, y = 380 + lt * v - 200 * rng(i + 9), r = lt * 6 + i;
    if (y > PISO) continue;
    o += `<rect x="${x}" y="${y}" width="16" height="9" fill="${[C.rojo, C.oro, C.verde2, C.azul][i % 4]}" transform="rotate(${(r * 40) % 360} ${x} ${y})"/>`;
  }
  return o;
}

// ---------- subtítulos: una palabra a la vez, grande ----------
function subtitulo(T) {
  const p = G.palabras;
  let w = null;
  for (const x of p) if (T >= x[0] - .04) w = x; else break;
  if (!w || T > w[1] + .6) return "";
  const k = pop(cl((T - w[0] + .04) / .14)), col = w[3] ? C.oro : "#fff";
  const txt = w[2].replace(/[.,…:;!?¿¡]/g, "");
  return `<g transform="translate(540 1600) scale(${(0.7 + .3 * k).toFixed(3)})"><text text-anchor="middle" font-family="M" font-size="112" fill="${col}" stroke="#18181b" stroke-width="16" stroke-linejoin="round" paint-order="stroke">${esc(txt)}</text></g>`;
}

