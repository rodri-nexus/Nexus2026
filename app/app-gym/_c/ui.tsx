"use client";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X, Search } from "lucide-react";
import type { EstadoCuota } from "@/lib/gym/store";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function Tarjeta({ children, className, onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div onClick={onClick} className={cx("rounded-2xl border border-pg-line bg-pg-card p-4", onClick && "cursor-pointer transition hover:border-pg-vio/60 active:scale-[.99]", className)}>
      {children}
    </div>
  );
}

export function Titulo({ children, sub, accion }: { children: ReactNode; sub?: ReactNode; accion?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="font-pgt text-[28px] uppercase leading-none tracking-wide text-white md:text-[34px]">{children}</h1>
        {sub && <p className="mt-1.5 text-sm text-pg-gris">{sub}</p>}
      </div>
      {accion}
    </div>
  );
}

export function Seccion({ children, accion }: { children: ReactNode; accion?: ReactNode }) {
  return (
    <div className="mb-2.5 mt-1 flex items-center justify-between">
      <h2 className="text-[13px] font-bold uppercase tracking-[.14em] text-pg-vio2">{children}</h2>
      {accion}
    </div>
  );
}

type BotonProps = { children: ReactNode; onClick?: () => void; tipo?: "lima" | "vio" | "linea" | "fantasma" | "peligro"; className?: string; href?: string; disabled?: boolean; chico?: boolean; submit?: boolean };
export function Boton({ children, onClick, tipo = "lima", className, href, disabled, chico, submit }: BotonProps) {
  const c = cx(
    "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition active:scale-[.97] disabled:opacity-40",
    chico ? "h-9 px-3 text-[13px]" : "h-11 px-4 text-sm",
    tipo === "lima" && "bg-pg-lima text-black hover:brightness-110",
    tipo === "vio" && "bg-pg-vio text-white hover:brightness-110",
    tipo === "linea" && "border border-pg-line bg-pg-card2 text-white hover:border-pg-vio/60",
    tipo === "fantasma" && "text-pg-vio2 hover:bg-white/5",
    tipo === "peligro" && "border border-red-500/40 bg-red-500/10 text-red-300 hover:bg-red-500/20",
    className,
  );
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener" className={c}>
        {children}
      </a>
    );
  return (
    <button type={submit ? "submit" : "button"} onClick={onClick} disabled={disabled} className={c}>
      {children}
    </button>
  );
}

const COLORES = {
  lima: "bg-pg-lima/15 text-pg-lima border-pg-lima/30",
  vio: "bg-pg-vio/15 text-pg-vio2 border-pg-vio/30",
  ambar: "bg-amber-400/15 text-amber-300 border-amber-400/30",
  rojo: "bg-red-500/15 text-red-300 border-red-500/30",
  gris: "bg-white/5 text-pg-gris border-white/10",
  cian: "bg-cyan-400/15 text-cyan-300 border-cyan-400/30",
  rosa: "bg-pink-400/15 text-pink-300 border-pink-400/30",
};
export type Color = keyof typeof COLORES;
export function Etiqueta({ children, color = "vio", className }: { children: ReactNode; color?: Color; className?: string }) {
  return <span className={cx("inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-bold", COLORES[color], className)}>{children}</span>;
}
export const colorCuota = (e: EstadoCuota): Color => (e.tipo === "al-dia" ? "lima" : e.tipo === "pendiente" ? "ambar" : e.tipo === "baja" ? "gris" : "rojo");
export const EtiquetaCuota = ({ e }: { e: EstadoCuota }) => <Etiqueta color={colorCuota(e)}>{e.texto}</Etiqueta>;

export function Avatar({ nombre, foto, tam = 40, className }: { nombre: string; foto?: string; tam?: number; className?: string }) {
  const ini = nombre
    .split(" ")
    .slice(0, 2)
    .map((x) => x[0])
    .join("")
    .toUpperCase();
  let h = 0;
  for (const ch of nombre) h = (h * 31 + ch.charCodeAt(0)) % 360;
  if (foto) return <img src={foto} alt={nombre} width={tam} height={tam} className={cx("shrink-0 rounded-full object-cover", className)} style={{ width: tam, height: tam }} />;
  return (
    <div className={cx("grid shrink-0 place-items-center rounded-full font-bold text-white", className)} style={{ width: tam, height: tam, fontSize: tam * 0.36, background: `linear-gradient(135deg,hsl(${h} 70% 45%),hsl(${(h + 50) % 360} 70% 35%))` }}>
      {ini}
    </div>
  );
}

export function Modal({ abierto, cerrar, titulo, children, ancho = "max-w-lg" }: { abierto: boolean; cerrar: () => void; titulo: ReactNode; children: ReactNode; ancho?: string }) {
  useEffect(() => {
    if (!abierto) return;
    const f = (e: KeyboardEvent) => e.key === "Escape" && cerrar();
    addEventListener("keydown", f);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", f);
      document.body.style.overflow = "";
    };
  }, [abierto, cerrar]);
  if (!abierto || typeof document === "undefined") return null;
  // Se dibuja fuera de la pantalla actual: las animaciones de entrada la dejaban tapada
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm md:items-center md:p-6" onClick={cerrar}>
      <div onClick={(e) => e.stopPropagation()} className={cx("pg-sube flex max-h-[92vh] w-full flex-col rounded-t-3xl border border-pg-line bg-pg-card md:rounded-3xl", ancho)}>
        <div className="flex items-center justify-between border-b border-pg-line px-5 py-4">
          <h3 className="font-pgt text-xl uppercase tracking-wide text-white">{titulo}</h3>
          <button onClick={cerrar} className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-pg-gris hover:text-white" aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>,
    document.getElementById("pg-capa") ?? document.body,
  );
}

const campo = "h-11 w-full rounded-xl border border-pg-line bg-pg-bg px-3 text-sm text-white outline-none placeholder:text-pg-gris/60 focus:border-pg-vio";
export function Campo({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-pg-gris">{label}</span>
      {children}
    </label>
  );
}
export function Entrada(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cx(campo, props.className)} />;
}
export function Area(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cx(campo, "h-auto min-h-[84px] py-2.5", props.className)} />;
}
export function Lista(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={cx(campo, "appearance-none", props.className)} />;
}

export function Buscador({ valor, cambiar, placeholder = "Buscar…" }: { valor: string; cambiar: (v: string) => void; placeholder?: string }) {
  return (
    <div className="relative">
      <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-pg-gris" />
      <input value={valor} onChange={(e) => cambiar(e.target.value)} placeholder={placeholder} className={cx(campo, "pl-9")} />
    </div>
  );
}

export function Pildoras<T extends string>({ opciones, valor, cambiar }: { opciones: { id: T; texto: ReactNode }[]; valor: T; cambiar: (v: T) => void }) {
  return (
    <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
      {opciones.map((o) => (
        <button key={o.id} onClick={() => cambiar(o.id)} className={cx("h-9 shrink-0 rounded-full border px-3.5 text-[13px] font-semibold transition", valor === o.id ? "border-pg-vio bg-pg-vio text-white" : "border-pg-line bg-pg-card text-pg-gris hover:text-white")}>
          {o.texto}
        </button>
      ))}
    </div>
  );
}

export function Dato({ titulo, valor, detalle, color = "text-white", icono }: { titulo: string; valor: ReactNode; detalle?: ReactNode; color?: string; icono?: ReactNode }) {
  return (
    <Tarjeta className="relative overflow-hidden">
      <div className="flex items-center justify-between text-xs font-semibold text-pg-gris">
        {titulo}
        <span className="text-pg-vio2">{icono}</span>
      </div>
      <div className={cx("mt-2 font-pgt text-[30px] leading-none tracking-wide", color)}>{valor}</div>
      {detalle && <div className="mt-1.5 text-xs text-pg-gris">{detalle}</div>}
    </Tarjeta>
  );
}

export function Vacio({ children, icono }: { children: ReactNode; icono?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-pg-line px-4 py-10 text-center text-sm text-pg-gris">
      {icono}
      {children}
    </div>
  );
}

// Aviso corto abajo de la pantalla
let mostrar: ((t: string) => void) | null = null;
export const toast = (t: string) => mostrar?.(t);
export function Toasts() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    mostrar = (x) => {
      setT(x);
      clearTimeout(id);
      id = setTimeout(() => setT(null), 2600);
    };
    return () => {
      mostrar = null;
    };
  }, []);
  if (!t) return null;
  return <div className="pg-sube fixed left-1/2 top-[max(64px,calc(env(safe-area-inset-top)+56px))] z-[60] max-w-[90vw] -translate-x-1/2 rounded-full text-center bg-pg-lima px-5 py-2.5 text-sm font-bold text-black shadow-[0_10px_30px_-8px_rgba(166,240,30,.6)]">{t}</div>;
}

// ——— Gráficos simples en SVG ———
export function Barras({ datos, alto = 150, formato = (n: number) => String(n), color = "#9d3cff", resaltarUltimo = true }: { datos: { etiqueta: string; valor: number }[]; alto?: number; formato?: (n: number) => string; color?: string; resaltarUltimo?: boolean }) {
  const max = Math.max(1, ...datos.map((d) => d.valor));
  return (
    <div className="flex items-end gap-2" style={{ height: alto }}>
      {datos.map((d, i) => {
        const ult = resaltarUltimo && i === datos.length - 1;
        return (
          <div key={i} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
            <span className={cx("text-[10px] font-bold", ult ? "text-pg-lima" : "text-pg-gris")}>{formato(d.valor)}</span>
            <div className="w-full rounded-t-lg transition-all" style={{ height: `${(d.valor / max) * 100}%`, minHeight: 4, background: ult ? "#a6f01e" : color, opacity: ult ? 1 : 0.75 }} />
            <span className="text-[10px] uppercase text-pg-gris">{d.etiqueta}</span>
          </div>
        );
      })}
    </div>
  );
}

export function Linea({ datos, alto = 120, color = "#a6f01e", sufijo = "" }: { datos: { etiqueta: string; valor: number }[]; alto?: number; color?: string; sufijo?: string }) {
  if (datos.length < 2) return <div className="py-8 text-center text-sm text-pg-gris">Hace falta más de un registro para ver la evolución.</div>;
  const W = 300;
  const vals = datos.map((d) => d.valor);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const rango = max - min || 1;
  const pts = datos.map((d, i) => [(i / (datos.length - 1)) * (W - 20) + 10, alto - 22 - ((d.valor - min) / rango) * (alto - 44)]);
  const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const id = "g" + color.replace("#", "");
  return (
    <svg viewBox={`0 0 ${W} ${alto}`} className="w-full" style={{ height: alto }}>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity=".35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L${pts[pts.length - 1][0]} ${alto - 14} L${pts[0][0]} ${alto - 14} Z`} fill={`url(#${id})`} />
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p[0]} cy={p[1]} r="3.5" fill="#07050c" stroke={color} strokeWidth="2" />
          <text x={p[0]} y={p[1] - 8} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">
            {datos[i].valor}
            {sufijo}
          </text>
          <text x={p[0]} y={alto - 2} textAnchor="middle" fontSize="8.5" fill="#9a93ad">
            {datos[i].etiqueta}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Dona({ partes, tam = 120, centro }: { partes: { valor: number; color: string }[]; tam?: number; centro?: ReactNode }) {
  const total = partes.reduce((t, p) => t + p.valor, 0) || 1;
  const r = 42;
  const C = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="relative shrink-0" style={{ width: tam, height: tam }}>
      <svg viewBox="0 0 100 100" className="-rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#231b3a" strokeWidth="12" />
        {partes.map((p, i) => {
          const l = (p.valor / total) * C;
          const el = <circle key={i} cx="50" cy="50" r={r} fill="none" stroke={p.color} strokeWidth="12" strokeDasharray={`${Math.max(0, l - 1.5)} ${C}`} strokeDashoffset={-acc} />;
          acc += l;
          return el;
        })}
      </svg>
      {centro && <div className="absolute inset-0 grid place-items-center text-center">{centro}</div>}
    </div>
  );
}

export function Progreso({ valor, color = "bg-pg-lima" }: { valor: number; color?: string }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/5">
      <div className={cx("h-full rounded-full transition-all", color)} style={{ width: `${Math.max(0, Math.min(100, valor))}%` }} />
    </div>
  );
}
