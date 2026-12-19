"use client";

// Precio del Premium con la promo de Navidad (lib/planes.ts, PROMO): precio de lista tachado, precio de la promo,
// "Queda fijo para siempre" y cuenta regresiva hasta el fin. Terminada la promo muestra solo el precio de lista.
// La fecha se vuelve a mirar en el navegador, así no depende de cuándo se publicó la página.

import { useEffect, useState } from "react";
import { PLANES, PROMO, precioTexto, promoActiva } from "@/lib/planes";

export function usePromo() {
  const [on, setOn] = useState(() => promoActiva());
  useEffect(() => {
    setOn(promoActiva());
    const iv = setInterval(() => setOn(promoActiva()), 30000);
    return () => clearInterval(iv);
  }, []);
  return on;
}

export function CuentaPromo({ className = "", tono = "oscuro" }: { className?: string; tono?: "oscuro" | "claro" }) {
  const [t, setT] = useState<number[] | null>(null);
  useEffect(() => {
    const tick = () => {
      const s = Math.max(0, Math.floor((Date.parse(PROMO.hasta) - Date.now()) / 1000));
      setT([Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]);
    };
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);
  const caja = tono === "claro" ? "bg-black/80 text-white" : "bg-white/10 text-white";
  return (
    <div className={`flex items-center justify-center gap-1.5 ${className}`} aria-label="Tiempo que queda de la promo">
      {["d", "h", "m", "s"].map((l, i) => (
        <span key={l} className={`min-w-[42px] rounded-lg px-1.5 py-1 text-center font-extrabold tabular-nums ${caja}`}>
          {t ? String(t[i]).padStart(2, "0") : "--"}<small className="ml-0.5 text-[10px] font-bold opacity-70">{l}</small>
        </span>
      ))}
    </div>
  );
}

// Bloque de precio. tono "claro" para tarjetas amarillas (texto negro), "oscuro" para tarjetas oscuras.
export function PrecioPremium({ tono = "oscuro", centrado = false, chico = false }: { tono?: "oscuro" | "claro"; centrado?: boolean; chico?: boolean }) {
  const on = usePromo();
  const lista = PLANES.premium.precio;
  const suave = tono === "claro" ? "text-black/60" : "text-neutral-400";
  const grande = chico ? "text-4xl" : "text-[clamp(2.4rem,10vw,3.2rem)]";
  if (!on) {
    return (
      <div className={`flex items-baseline gap-2 ${centrado ? "justify-center" : ""}`}>
        <span className={`${grande} font-black leading-none tracking-[-0.03em] tabular-nums`}>{precioTexto(lista)}</span>
        <span className={`text-sm font-semibold ${suave}`}>/mes</span>
      </div>
    );
  }
  const off = Math.round((1 - PROMO.precio / lista) * 100);
  return (
    <div className={centrado ? "text-center" : ""}>
      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] ${tono === "claro" ? "bg-[#d62839] text-white" : "bg-[#d62839]/90 text-white"}`}>
        🎄 {PROMO.nombre} · -{off}%
      </span>
      <div className={`mt-3 flex items-baseline gap-2 ${centrado ? "justify-center" : ""}`}>
        <s className={`text-lg font-bold tabular-nums ${suave}`}>{precioTexto(lista)}</s>
        <span className={`${grande} font-black leading-none tracking-[-0.03em] tabular-nums`}>{precioTexto(PROMO.precio)}</span>
        <span className={`text-sm font-semibold ${suave}`}>/mes</span>
      </div>
      <p className={`mt-2 text-[13px] font-bold ${tono === "claro" ? "text-black/80" : "text-amber-200"}`}>{PROMO.nota}.</p>
      <div className={`mt-3 ${centrado ? "" : "flex"}`}>
        <div className={`inline-flex flex-col gap-1.5 ${centrado ? "items-center" : "items-start"}`}>
          <span className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${suave}`}>La promo termina en</span>
          <CuentaPromo tono={tono} className="text-[15px]" />
        </div>
      </div>
    </div>
  );
}

// Texto corto del precio del Premium (desde 19/12: $54.000 de lista)
export function PrecioPremiumTexto() {
  const on = usePromo();
  return <>{precioTexto(on ? PROMO.precio : PLANES.premium.precio)}</>;
}
