"use client";
import { useEffect, useState, type ReactNode } from "react";
import { LayoutDashboard, Users, Wallet, CalendarDays, ClipboardList, Dumbbell, BarChart3, Megaphone, Settings, LogOut, ScanLine, MoreHorizontal, X, Apple, ShoppingBag } from "lucide-react";
import type { Datos } from "@/lib/gym/tipos";
import { entrar } from "@/lib/gym/store";
import { Avatar, cx } from "./ui";
import Inicio from "./admin/Inicio";
import Socios from "./admin/Socios";
import FichaSocio from "./admin/FichaSocio";
import Cobros from "./admin/Cobros";
import Asistencia from "./admin/Asistencia";
import Clases from "./admin/Clases";
import Rutinas from "./admin/Rutinas";
import Ejercicios from "./admin/Ejercicios";
import Reportes from "./admin/Reportes";
import Avisos from "./admin/Avisos";
import Ajustes from "./admin/Ajustes";
import Nutricion from "./admin/Nutricion";
import Tienda from "./admin/Tienda";

export type Ir = (vista: string) => void;
export type PropsVista = { d: Datos; ir: Ir; profeId: string; param?: string; admin: boolean };

type Item = { id: string; texto: string; icono: ReactNode; soloAdmin?: boolean };
const MENU: Item[] = [
  { id: "inicio", texto: "Inicio", icono: <LayoutDashboard size={19} /> },
  { id: "socios", texto: "Socios", icono: <Users size={19} /> },
  { id: "cobros", texto: "Cobros", icono: <Wallet size={19} />, soloAdmin: true },
  { id: "asistencia", texto: "Ingresos", icono: <ScanLine size={19} /> },
  { id: "clases", texto: "Clases", icono: <CalendarDays size={19} /> },
  { id: "rutinas", texto: "Rutinas", icono: <ClipboardList size={19} /> },
  { id: "ejercicios", texto: "Ejercicios", icono: <Dumbbell size={19} /> },
  { id: "nutricion", texto: "Alimentación", icono: <Apple size={19} /> },
  { id: "tienda", texto: "Tienda", icono: <ShoppingBag size={19} /> },
  { id: "reportes", texto: "Reportes", icono: <BarChart3 size={19} />, soloAdmin: true },
  { id: "avisos", texto: "Avisos", icono: <Megaphone size={19} /> },
  { id: "ajustes", texto: "Ajustes", icono: <Settings size={19} />, soloAdmin: true },
];

const leerHash = () => (typeof location !== "undefined" ? decodeURIComponent(location.hash.slice(1)) : "") || "inicio";

export default function Admin({ d, profeId }: { d: Datos; profeId: string }) {
  const yo = d.profes.find((p) => p.id === profeId)!;
  const admin = yo.rol === "admin";
  const menu = MENU.filter((m) => admin || !m.soloAdmin);
  const [vista, setVista] = useState("inicio");
  const [mas, setMas] = useState(false);

  useEffect(() => {
    setVista(leerHash());
    const f = () => setVista(leerHash());
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  const ir: Ir = (v) => {
    setMas(false);
    if (v === vista) return;
    location.hash = v;
    scrollTo({ top: 0 });
  };

  const [base, param] = vista.split("/");
  const permitido = menu.some((m) => m.id === base) || base === "socio";
  const props: PropsVista = { d, ir, profeId, param, admin };
  let pantalla: ReactNode;
  switch (permitido ? base : "inicio") {
    case "socios": pantalla = <Socios {...props} />; break;
    case "socio": pantalla = <FichaSocio {...props} />; break;
    case "cobros": pantalla = <Cobros {...props} />; break;
    case "asistencia": pantalla = <Asistencia {...props} />; break;
    case "clases": pantalla = <Clases {...props} />; break;
    case "rutinas": pantalla = <Rutinas {...props} />; break;
    case "ejercicios": pantalla = <Ejercicios {...props} />; break;
    case "nutricion": pantalla = <Nutricion {...props} />; break;
    case "tienda": pantalla = <Tienda {...props} />; break;
    case "reportes": pantalla = <Reportes {...props} />; break;
    case "avisos": pantalla = <Avisos {...props} />; break;
    case "ajustes": pantalla = <Ajustes {...props} />; break;
    default: pantalla = <Inicio {...props} />;
  }
  const activo = base === "socio" ? "socios" : base;
  const abajo = menu.filter((m) => ["inicio", "socios", admin ? "cobros" : "rutinas", "clases"].includes(m.id));

  return (
    <div className="md:flex">
      {/* Barra lateral (compu y tablet) */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-pg-line bg-pg-card/60 px-3 py-5 md:flex">
        <img src="/app-gym/logo.png" alt="Power Gym" className="mx-2 mb-6 h-9 w-auto self-start" />
        <nav className="flex-1 space-y-0.5 overflow-y-auto">
          {menu.map((m) => (
            <button key={m.id} onClick={() => ir(m.id)} className={cx("flex h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold transition", activo === m.id ? "bg-pg-vio text-white shadow-[0_8px_24px_-10px_#9d3cff]" : "text-pg-gris hover:bg-white/5 hover:text-white")}>
              {m.icono}
              {m.texto}
            </button>
          ))}
        </nav>
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-pg-line bg-pg-card p-2.5">
          <Avatar nombre={yo.nombre} foto={yo.foto} tam={36} />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-bold">{yo.corto}</div>
            <div className="text-[11px] text-pg-gris">{admin ? "Administradora" : "Profe"}</div>
          </div>
          <button onClick={() => entrar(null)} className="grid h-8 w-8 place-items-center rounded-lg text-pg-gris hover:bg-white/5 hover:text-white" title="Salir">
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* Encabezado (celular) */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-pg-line bg-pg-bg/85 px-4 pb-2.5 pt-[max(10px,env(safe-area-inset-top))] backdrop-blur md:hidden">
        <img src="/app-gym/logo.png" alt="Power Gym" className="h-7 w-auto" />
        <button onClick={() => ir("asistencia")} className="flex items-center gap-2 rounded-full border border-pg-line bg-pg-card py-1 pl-1 pr-3 text-xs font-bold">
          <Avatar nombre={yo.nombre} foto={yo.foto} tam={26} />
          {yo.corto}
        </button>
      </header>

      <main className="pg-brillo min-h-screen min-w-0 flex-1 px-4 pb-28 pt-5 md:px-8 md:pb-10 md:pt-8">
        <div key={vista} className="pg-entra mx-auto max-w-6xl">
          {pantalla}
        </div>
      </main>

      {/* Menú de abajo (celular) */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-pg-line bg-pg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        {abajo.map((m) => (
          <button key={m.id} onClick={() => ir(m.id)} className={cx("flex h-16 flex-col items-center justify-center gap-1 text-[10.5px] font-semibold", activo === m.id ? "text-pg-lima" : "text-pg-gris")}>
            {m.icono}
            {m.texto}
          </button>
        ))}
        <button onClick={() => setMas(true)} className={cx("flex h-16 flex-col items-center justify-center gap-1 text-[10.5px] font-semibold", !abajo.some((m) => m.id === activo) ? "text-pg-lima" : "text-pg-gris")}>
          <MoreHorizontal size={19} />
          Más
        </button>
      </nav>

      {mas && (
        <div className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden" onClick={() => setMas(false)}>
          <div onClick={(e) => e.stopPropagation()} className="pg-sube absolute inset-x-0 bottom-0 rounded-t-3xl border-t border-pg-line bg-pg-card px-4 pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Avatar nombre={yo.nombre} foto={yo.foto} tam={38} />
                <div>
                  <div className="text-sm font-bold">{yo.nombre}</div>
                  <div className="text-xs text-pg-gris">{admin ? "Administradora" : "Profe"}</div>
                </div>
              </div>
              <button onClick={() => setMas(false)} className="grid h-9 w-9 place-items-center rounded-full bg-white/5">
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {menu
                .filter((m) => !abajo.includes(m))
                .map((m) => (
                  <button key={m.id} onClick={() => ir(m.id)} className={cx("flex h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border text-xs font-semibold", activo === m.id ? "border-pg-vio bg-pg-vio/15 text-white" : "border-pg-line bg-pg-card2 text-pg-gris")}>
                    <span className="text-pg-vio2">{m.icono}</span>
                    {m.texto}
                  </button>
                ))}
              <button onClick={() => entrar(null)} className="flex h-20 flex-col items-center justify-center gap-1.5 rounded-2xl border border-pg-line bg-pg-card2 text-xs font-semibold text-pg-gris">
                <LogOut size={19} className="text-red-300" />
                Salir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
