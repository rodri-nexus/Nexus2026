"use client";

// Fila de trabajos que se desliza de costado: en el celular se ve uno y asoma el siguiente; en computadora, tres.
// Flechas y puntos para moverse; los puntos marcan cuál se está viendo.

import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carrusel({ children, etiqueta }: { children: React.ReactNode; etiqueta: string }) {
  const fila = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const [actual, setActual] = useState(0);
  const [bordes, setBordes] = useState({ ini: true, fin: false });
  const [cabe, setCabe] = useState(false);

  useEffect(() => {
    const el = fila.current;
    if (!el) return;
    const medir = () => {
      const hijos = Array.from(el.children) as HTMLElement[];
      const centro = el.scrollLeft + el.clientWidth / 2;
      let k = 0, mejor = Infinity;
      hijos.forEach((h, i) => { const d = Math.abs(h.offsetLeft + h.offsetWidth / 2 - centro); if (d < mejor) { mejor = d; k = i; } });
      setActual(el.scrollLeft < 8 ? 0 : el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 ? hijos.length - 1 : k);
      setCabe(el.scrollWidth <= el.clientWidth + 8);
      setBordes({ ini: el.scrollLeft < 8, fin: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    };
    medir();
    el.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", medir);
    return () => { el.removeEventListener("scroll", medir); window.removeEventListener("resize", medir); };
  }, []);

  const ir = (i: number) => {
    const el = fila.current, h = el?.children[i] as HTMLElement | undefined;
    if (el && h) el.scrollTo({ left: h.offsetLeft - (el.clientWidth - h.offsetWidth) / 2, behavior: "smooth" });
  };
  const flecha = "grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:bg-white/10 disabled:opacity-30";

  return (
    <div role="region" aria-label={etiqueta}>
      <div ref={fila} className={`-mx-4 flex ${cabe ? "justify-center" : ""} snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden`}>
        {items.map((it, i) => (
          <div key={i} className="w-[80%] max-w-[320px] shrink-0 snap-center sm:w-[46%] lg:w-[31%]">{it}</div>
        ))}
      </div>
      <div className={`mt-6 items-center justify-center gap-4 ${cabe ? "hidden" : "flex"}`}>
        <button type="button" aria-label="Anterior" className={flecha} disabled={bordes.ini} onClick={() => ir(Math.max(0, actual - 1))}><ChevronLeft className="h-5 w-5" /></button>
        <div className="flex gap-2">
          {items.map((_, i) => (
            <button key={i} type="button" aria-label={`Ver ${i + 1} de ${items.length}`} onClick={() => ir(i)} className={`h-2 rounded-full transition-all ${i === actual ? "w-6 bg-emerald-300" : "w-2 bg-white/25"}`} />
          ))}
        </div>
        <button type="button" aria-label="Siguiente" className={flecha} disabled={bordes.fin} onClick={() => ir(Math.min(items.length - 1, actual + 1))}><ChevronRight className="h-5 w-5" /></button>
      </div>
      <p className={`mt-3 text-center text-xs text-neutral-500 sm:hidden ${cabe ? "hidden" : ""}`}>Deslizá para ver más →</p>
    </div>
  );
}
