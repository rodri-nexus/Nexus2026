const { chromium } = require('playwright'); const { execSync } = require('child_process'); const fs = require('fs');
const D = __dirname + '/';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: false });
  const p = await ctx.newPage(); const W = ms => p.waitForTimeout(ms);
  p.on('popup', pp => pp.close());
  await ctx.addInitScript(() => { localStorage.clear(); addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '.dedo{position:fixed;z-index:99999;width:38px;height:38px;margin:-19px 0 0 -19px;border-radius:50%;background:rgba(67,93,131,.28);border:2px solid rgba(67,93,131,.7);pointer-events:none;animation:dd .6s ease forwards}@keyframes dd{from{transform:scale(.5);opacity:1}to{transform:scale(1.4);opacity:0}}'; document.head.appendChild(s); }); });
  const tocar = async (sel, i = 0) => { const l = p.locator(sel).nth(i); await l.scrollIntoViewIfNeeded(); const bx = await l.boundingBox(); await p.evaluate(([x, y]) => { const d = document.createElement('div'); d.className = 'dedo'; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.appendChild(d); setTimeout(() => d.remove(), 700); }, [bx.x + bx.width / 2, bx.y + bx.height / 2]); await W(260); await l.click(); };
  const suave = (y, ms = 1400, el) => p.evaluate(([y, ms, el]) => new Promise(r => { const t = el ? document.querySelector(el) : null; const y0 = t ? t.scrollTop : scrollY, t0 = performance.now(); const f = n => { const q = Math.min(1, (n - t0) / ms), v = y0 + (y - y0) * (q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2); t ? t.scrollTop = v : scrollTo(0, v); q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }), [y, ms, el]);
  await p.goto('http://localhost:8765/index.html', { waitUntil: 'networkidle' }); await W(500);
  // precarga de fotos
  for (let y = 0; y < 5000; y += 500) { await p.evaluate(y => scrollTo(0, y), y); await W(150); } await p.evaluate(() => scrollTo(0, 0));
  await p.reload({ waitUntil: 'networkidle' }); await W(300);
  const fr = D + 'frames/'; fs.rmSync(fr, { recursive: true, force: true }); fs.mkdirSync(fr);
  const lista = []; let n = 0; const cdp = await ctx.newCDPSession(p);
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => { const f = fr + String(n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(f, Buffer.from(data, 'base64')); lista.push([f, metadata.timestamp]); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 86, maxWidth: 780, maxHeight: 1688 });
  await W(3800);
  await suave(420, 1500); await W(1500);
  const cat = await p.evaluate(() => document.querySelector('#catalogo').offsetTop - 62);
  await suave(cat, 1500); await W(1300);
  await suave(cat + 600, 1500); await W(1000);
  await suave(cat, 1000); await W(500);
  await tocar('#c1 button[data-k="Mujer"]'); await W(1500);
  await tocar('#c2 button', 3); await W(1800);
  await suave(cat + 500, 1300); await W(800); await suave(cat, 900); await W(400);
  await tocar('#c2 button', 0); await W(600);
  await tocar('#q'); await p.keyboard.type('jean', { delay: 140 }); await W(1800);
  await p.fill('#q', ''); await p.dispatchEvent('#q', 'input'); await W(900);
  await p.evaluate(c => scrollTo(0, c), cat); await W(400);
  // Producto 1
  await tocar('.pc .ag', 0); await W(1600);
  await p.evaluate(() => { const g = document.querySelector('.ga'); g.scrollTo({ left: g.scrollWidth, behavior: 'smooth' }); }); await W(1300);
  await p.evaluate(() => { const g = document.querySelector('.ga'); g.scrollTo({ left: 0, behavior: 'smooth' }); }); await W(700);
  await suave(330, 1000, '#shB'); await W(600);
  await tocar('.cos button', 1); await W(700);
  await tocar('.tr [data-d="1"]', 0); await W(350); await tocar('.tr [data-d="1"]', 0); await W(350);
  await tocar('.tr [data-d="1"]', 1); await W(350); await tocar('.tr [data-d="1"]', 2); await W(700);
  await tocar('.cos button', 0); await W(700);
  await tocar('[data-cur="1"]'); await W(1200);
  await tocar('#shOk'); await W(2200);
  // Producto 2 y 3
  for (const i of [1, 3]) {
    await tocar('.pc .ag', i); await W(1300); await suave(330, 800, '#shB'); await W(300);
    await tocar('[data-cur="1"]'); await W(500); await tocar('[data-cur="1"]'); await W(800);
    await tocar('#shOk'); await W(1800);
  }
  await tocar('.pc .ag', 2); await W(1200); await suave(330, 800, '#shB'); await tocar('[data-cur="1"]'); await W(400); await tocar('[data-cur="1"]'); await W(400); await tocar('[data-cur="1"]'); await W(700); await tocar('#shOk'); await W(2200);
  // Pedido
  await tocar('#flBt'); await W(2500);
  await suave(600, 1800, '#pdB'); await W(800);
  await tocar('#fN'); await p.keyboard.type('Laura Gómez', { delay: 90 }); await W(400);
  await tocar('#fL'); await p.keyboard.type('Rosario, Santa Fe', { delay: 80 }); await W(500);
  await p.selectOption('#fE', 'Transporte a elección'); await W(700);
  await suave(3000, 1300, '#pdB'); await W(1400);
  // Mensaje armado (simulado como vista de WhatsApp)
  await p.evaluate(() => {
    const t = decodeURIComponent; let msg = ''; const o = window.open; window.open = u => { msg = t(u.split('text=')[1]); };
    document.querySelector('#pdOk').click(); window.open = o;
    const d = document.createElement('div'); d.id = 'wa';
    d.innerHTML = '<div style="position:fixed;inset:0;z-index:9999;background:#0b141a url() ;display:flex;flex-direction:column;font-family:Inter,sans-serif;animation:sube2 .5s ease"><div style="background:#202c33;color:#e9edef;padding:14px 16px;display:flex;align-items:center;gap:12px"><img src="logo.png" style="width:40px;height:40px;border-radius:50%;background:#fff;object-fit:contain;padding:4px"><div><b style="font-size:16px">Cuor di Mela · Sucursal Cuenca</b><div style="font-size:12px;color:#8696a0">en línea</div></div></div><div id="wab" style="flex:1;overflow:hidden;padding:14px 12px;background:#0b141a"><div style="margin-left:auto;max-width:88%;background:#005c4b;color:#e9edef;border-radius:10px 0 10px 10px;padding:9px 11px 18px;font-size:13.2px;line-height:1.42;white-space:pre-wrap;position:relative">' + msg.replace(/[&<]/g, c => c === '&' ? '&amp;' : '&lt;') + '<span style="position:absolute;right:8px;bottom:3px;font-size:10.5px;color:#8fbcb4">14:52 ✓✓</span></div></div></div><style>@keyframes sube2{from{transform:translateY(100%)}}</style>';
    document.body.appendChild(d);
  });
  await W(2200);
  await p.evaluate(() => new Promise(r => { const el = document.querySelector('#wab'), H = el.scrollHeight - el.clientHeight, t0 = performance.now(); const f = n => { const q = Math.min(1, (n - t0) / 5500); el.scrollTop = H * q; q < 1 ? requestAnimationFrame(f) : r(); }; requestAnimationFrame(f); }));
  await W(2500);
  await cdp.send('Page.stopScreencast'); await ctx.close(); await b.close();
  fs.writeFileSync(D + 'frames.txt', lista.map((x, i) => "file '" + x[0] + "'\nduration " + Math.min(1.5, (lista[i + 1] ? lista[i + 1][1] : x[1] + 0.04) - x[1]).toFixed(4)).join('\n') + "\nfile '" + lista[lista.length - 1][0] + "'");
  execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i "${D}frames.txt" -an -vf "fps=30,scale=540:1168:flags=lanczos" -c:v libx264 -crf 25 -preset slow -maxrate 1500k -bufsize 3000k -pix_fmt yuv420p -movflags +faststart "${D}Cuor-di-Mela-vista-previa.mp4"`);
  console.log('ok', n);
})();
