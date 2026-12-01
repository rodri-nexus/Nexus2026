"use client";

// Piezas navideñas de nevux.ar: nieve que cae (canvas), guirnalda de luces, cuenta regresiva real a Navidad y regalo que se abre.
// FIN_NAVIDAD: después de Reyes la portada vuelve sola a la versión normal.

import { useEffect, useRef, useState } from "react";

export const FIN_NAVIDAD = Date.parse("2027-01-07T00:00:00-03:00");
export const NAVIDAD = Date.parse("2026-12-25T00:00:00-03:00");

// Nieve: copos de distintos tamaños que caen con viento suave. Liviana en el celular y apagada con "reducir movimiento".
export function Nieve({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, vivo = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cant = window.innerWidth < 768 ? 70 : 150;
    const copos = Array.from({ length: cant }, () => ({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2.6, v: 0.25 + Math.random() * 0.7, f: Math.random() * 6.28 }));
    const medir = () => { w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    medir();
    window.addEventListener("resize", medir);
    let t0 = performance.now();
    const paso = (t: number) => {
      const dt = Math.min(50, t - t0) / 16.7; t0 = t;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#ffffff";
      for (const c of copos) {
        c.f += 0.012 * dt;
        c.y += (c.v * dt) / h * (1 + c.r * 0.35);
        c.x += (Math.sin(c.f) * 0.25 + 0.12) * dt / w;
        if (c.y > 1.02) { c.y = -0.02; c.x = Math.random(); }
        if (c.x > 1.02) c.x = -0.02;
        ctx.globalAlpha = 0.35 + c.r / 5;
        ctx.beginPath(); ctx.arc(c.x * w, c.y * h, c.r, 0, 6.283); ctx.fill();
      }
      if (vivo) raf = requestAnimationFrame(paso);
    };
    const visible = () => { if (document.hidden) { vivo = false; cancelAnimationFrame(raf); } else if (!vivo) { vivo = true; t0 = performance.now(); raf = requestAnimationFrame(paso); } };
    document.addEventListener("visibilitychange", visible);
    raf = requestAnimationFrame(paso);
    return () => { vivo = false; cancelAnimationFrame(raf); window.removeEventListener("resize", medir); document.removeEventListener("visibilitychange", visible); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}

// Guirnalda de focos de colores colgando de un cable (debajo de la cabecera)
export function Guirnalda() {
  const colores = ["#ff4d6d", "#ffd166", "#5ee6a8", "#7cc7ff"];
  return (
    <div aria-hidden="true" className="nvx-guirnalda pointer-events-none absolute inset-x-0 top-full h-5 overflow-hidden">
      <svg className="absolute inset-x-0 top-0 h-3 w-full" preserveAspectRatio="none" viewBox="0 0 100 10"><path d="M0 1 Q 2.5 7 5 1 T 10 1 T 15 1 T 20 1 T 25 1 T 30 1 T 35 1 T 40 1 T 45 1 T 50 1 T 55 1 T 60 1 T 65 1 T 70 1 T 75 1 T 80 1 T 85 1 T 90 1 T 95 1 T 100 1" stroke="#2c3550" strokeWidth=".5" fill="none" vectorEffect="non-scaling-stroke" /></svg>
      <div className="absolute inset-x-0 top-[5px] flex justify-around">
        {Array.from({ length: 20 }, (_, i) => (
          <i key={i} className="block h-[10px] w-[7px] rounded-b-full" style={{ background: colores[i % 4], boxShadow: `0 0 10px 2px ${colores[i % 4]}88`, animationDelay: `${(i % 4) * 0.6}s` }} />
        ))}
      </div>
    </div>
  );
}

// Cuenta regresiva a Navidad (hora de Argentina). El 24 y el 25 dice "¡Feliz Navidad!"
export function CuentaNavidad() {
  const [r, setR] = useState<{ d: number; h: number; m: number; s: number } | null>(null);
  useEffect(() => {
    const tick = () => {
      const ms = NAVIDAD - Date.now();
      if (ms <= 0) return setR({ d: 0, h: 0, m: 0, s: 0 });
      const s = Math.floor(ms / 1000);
      setR({ d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 });
    };
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);
  const dos = (n: number) => String(n).padStart(2, "0");
  const pasada = r && r.d + r.h + r.m + r.s === 0;
  return (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-amber-200/25 bg-[#0b1430]/70 px-4 py-2.5 text-xs font-semibold text-amber-100 shadow-[0_10px_40px_-12px_rgba(255,209,102,.45)]">
      <span className="text-base">🎄</span>
      {pasada ? <span className="font-extrabold">¡Feliz Navidad!</span> : (
        <>
          <span className="uppercase tracking-[0.14em] text-amber-200/80">Faltan</span>
          <span className="flex gap-1.5 font-extrabold tabular-nums text-white">
            {[[r?.d, "d"], [r?.h, "h"], [r?.m, "m"], [r?.s, "s"]].map(([n, l]) => (
              <span key={l as string} className="rounded-lg bg-white/10 px-1.5 py-1">{r ? dos(n as number) : "--"}<small className="ml-0.5 text-[10px] font-bold text-amber-200/80">{l as string}</small></span>
            ))}
          </span>
        </>
      )}
    </div>
  );
}

// Regalo que se abre cuando aparece en pantalla (cierre de la página)
export function Regalo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`nvx-regalo ${on ? "on" : ""} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 160 150" className="h-full w-full overflow-visible">
        <g className="nvx-regalo-brillo" style={{ transformOrigin: "80px 60px" }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="78" y="-6" width="4" height="34" rx="2" fill="#ffd166" transform={`rotate(${a} 80 60)`} opacity=".8" />)}
          <circle cx="80" cy="60" r="26" fill="#ffd166" opacity=".25" />
        </g>
        <rect x="30" y="70" width="100" height="74" rx="8" fill="#d62839" />
        <rect x="72" y="70" width="16" height="74" fill="#ffd166" />
        <g className="nvx-regalo-tapa">
          <rect x="22" y="52" width="116" height="24" rx="6" fill="#e8364a" />
          <rect x="72" y="52" width="16" height="24" fill="#ffd166" />
          <path d="M80 52 q-34 -34 -40 -6 q16 10 40 6 q24 4 40 -6 q-6 -28 -40 6" fill="#ffd166" />
        </g>
      </svg>
    </div>
  );
}
