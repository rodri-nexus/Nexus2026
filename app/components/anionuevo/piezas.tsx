"use client";

// Año Nuevo 2027 en nevux.ar: fuegos artificiales (canvas), el 2026 que gira a 2027 en dorado,
// línea dorada bajo la cabecera y copas que brindan en el cierre.
// FIN_ANIO: desde el 7 de enero la portada vuelve sola a la versión normal.

import { useEffect, useRef, useState } from "react";

export const FIN_ANIO = Date.parse("2027-01-07T00:00:00-03:00");

export function useAnioNuevo() {
  const [on, setOn] = useState(true);
  useEffect(() => setOn(Date.now() < FIN_ANIO), []);
  return on;
}

// Fuegos artificiales: cohetes que suben y explotan en dorado, champagne y verde Nevux, con estela y gravedad.
export function Fuegos({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const chico = window.innerWidth < 700;
    const COL = ["#f6d27a", "#ffe9b0", "#e8b64c", "#fff6dc", "#6ee7b7", "#f6d27a"];
    type Co = { x: number; y: number; vy: number; ty: number; c: string };
    type Pa = { x: number; y: number; vx: number; vy: number; v: number; c: string; r: number; ti: boolean };
    let w = 0, h = 0, raf = 0, vivo = true, ult = 0, prox = 300;
    let cohetes: Co[] = [], parts: Pa[] = [];
    const medir = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    medir();
    const lanzar = () => {
      cohetes.push({ x: w * (0.12 + Math.random() * 0.76), y: h + 10, vy: -(h * 0.011 + Math.random() * 3), ty: h * (0.12 + Math.random() * 0.33), c: COL[(Math.random() * COL.length) | 0] });
    };
    const explotar = (x: number, y: number, c: string) => {
      const n = chico ? 46 : 80, fuerza = 2.2 + Math.random() * 2.2, anillo = Math.random() < 0.35;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.1, s = anillo ? fuerza : fuerza * (0.35 + Math.random() * 0.75);
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, v: 1, c: Math.random() < 0.2 ? "#ffffff" : c, r: 1.1 + Math.random() * 1.3, ti: Math.random() < 0.3 });
      }
    };
    const paso = (t: number) => {
      if (!vivo) return;
      const dt = Math.min(50, t - (ult || t)); ult = t;
      prox -= dt;
      if (prox <= 0) { lanzar(); if (Math.random() < 0.3) lanzar(); prox = 650 + Math.random() * 900; }
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      cohetes = cohetes.filter((k) => {
        k.y += k.vy; k.vy *= 0.985;
        ctx.fillStyle = k.c; ctx.beginPath(); ctx.arc(k.x, k.y, 1.6, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(255,220,150,.35)"; ctx.fillRect(k.x - 0.6, k.y, 1.2, 14);
        if (k.y <= k.ty || k.vy > -1.2) { explotar(k.x, k.y, k.c); return false; }
        return true;
      });
      parts = parts.filter((p) => {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.045; p.v -= 0.0115;
        if (p.v <= 0) return false;
        const a = p.ti ? p.v * (0.5 + 0.5 * Math.sin(t / 60 + p.x)) : p.v;
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
        return true;
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(paso);
    };
    const visible = () => { if (document.hidden) { cancelAnimationFrame(raf); } else { ult = 0; raf = requestAnimationFrame(paso); } };
    let io: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!vivo) { vivo = true; ult = 0; raf = requestAnimationFrame(paso); } } else { vivo = false; cancelAnimationFrame(raf); } });
      io.observe(cv);
    }
    window.addEventListener("resize", medir);
    document.addEventListener("visibilitychange", visible);
    raf = requestAnimationFrame(paso);
    return () => { vivo = false; cancelAnimationFrame(raf); io?.disconnect(); window.removeEventListener("resize", medir); document.removeEventListener("visibilitychange", visible); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}

// El año: "202" fijo y el último dígito que gira del 6 al 7, en dorado con brillo que recorre.
export function Anio({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`nvx-anio pointer-events-none select-none ${className}`}>
      <span className="nvx-anio-txt">202</span>
      <span className="nvx-anio-rueda"><span className="nvx-anio-col"><span className="nvx-anio-txt">6</span><span className="nvx-anio-txt">7</span></span></span>
    </div>
  );
}

// Línea dorada con brillo que corre, debajo de la cabecera
export function LineaDorada() {
  return <div aria-hidden="true" className="nvx-linea-dorada pointer-events-none absolute inset-x-0 top-full h-px" />;
}

// Dos copas que brindan con burbujas
export function Copas({ className = "" }: { className?: string }) {
  const copa = (
    <g>
      <path d="M-18 0 H18 C18 26 8 40 0 42 C-8 40 -18 26 -18 0 Z" fill="url(#nvx-champ)" stroke="#f6d27a" strokeWidth="2" />
      <path d="M-15 10 H15 C14 26 7 36 0 38 C-7 36 -14 26 -15 10 Z" fill="#f6d27a" opacity=".55" />
      <path d="M0 42 V74 M-14 76 H14" stroke="#f6d27a" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 160 110" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nvx-champ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6dc" stopOpacity=".25" /><stop offset="1" stopColor="#f6d27a" stopOpacity=".1" /></linearGradient>
      </defs>
      <g className="nvx-copa-a" transform="translate(58 28)">{copa}</g>
      <g className="nvx-copa-b" transform="translate(102 28)">{copa}</g>
      <g className="nvx-chispa" fill="#ffe9b0">
        <circle cx="80" cy="18" r="2" /><circle cx="72" cy="10" r="1.3" /><circle cx="90" cy="9" r="1.5" /><circle cx="80" cy="4" r="1" />
      </g>
      <g fill="#fff6dc">
        <circle className="nvx-burbuja" cx="55" cy="58" r="1.4" /><circle className="nvx-burbuja" cx="60" cy="62" r="1" style={{ animationDelay: ".6s" }} />
        <circle className="nvx-burbuja" cx="104" cy="60" r="1.3" style={{ animationDelay: ".3s" }} /><circle className="nvx-burbuja" cx="99" cy="63" r="1" style={{ animationDelay: "1s" }} />
      </g>
    </svg>
  );
}
