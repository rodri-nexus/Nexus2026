"use client";
import { useDatos, useSesion } from "@/lib/gym/store";
import Login from "./_c/Login";
import Admin from "./_c/Admin";
import SocioApp from "./_c/SocioApp";
import { Toasts } from "./_c/ui";

export default function Pagina() {
  const d = useDatos();
  const s = useSesion();
  if (!d)
    return (
      <div className="grid min-h-screen place-items-center">
        <img src="/app-gym/logo.png" alt="Power Gym" className="h-12 animate-pulse" />
      </div>
    );
  const valida = s && (s.tipo === "staff" ? d.profes.some((p) => p.id === s.profeId) : d.socios.some((x) => x.id === s.socioId));
  return (
    <>
      {!s || !valida ? <Login d={d} /> : s.tipo === "staff" ? <Admin d={d} profeId={s.profeId} /> : <SocioApp d={d} socioId={s.socioId} />}
      <Toasts />
    </>
  );
}
