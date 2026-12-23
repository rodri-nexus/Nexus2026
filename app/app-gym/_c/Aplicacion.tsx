"use client";
import { useEffect, useState } from "react";
import { useDatos, useSesion, useConexion, configurarAvisos, recargar, instalarGym, esReal } from "@/lib/gym/store";
import Login from "./Login";
import Admin from "./Admin";
import SocioApp from "./SocioApp";
import { Toasts, toast, Boton, Entrada, Campo } from "./ui";

const Logo = () => (
  <div className="grid min-h-screen place-items-center">
    <img src="/app-gym/logo.png" alt="Power Gym" className="h-12 animate-pulse" />
  </div>
);

function Aviso({ titulo, texto, children }: { titulo: string; texto: string; children?: React.ReactNode }) {
  return (
    <div className="pg-brillo flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <img src="/app-gym/logo.png" alt="Power Gym" className="h-12" />
      <h1 className="mt-8 font-pgt text-3xl uppercase tracking-wide">{titulo}</h1>
      <p className="mt-2 max-w-sm text-sm text-pg-gris">{texto}</p>
      {children}
    </div>
  );
}

function Instalar() {
  const [codigo, setCodigo] = useState("");
  const [pin, setPin] = useState("");
  const [pin2, setPin2] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  return (
    <Aviso titulo="Primera vez" texto="Se cargan los planes, las profes, las clases, los ejercicios y las rutinas generales. Elegí la clave de la administración (4 números).">
      <form
        className="mt-6 w-full max-w-sm space-y-3 text-left"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!/^\d{4}$/.test(pin)) return setError("La clave tiene que tener 4 números.");
          if (pin !== pin2) return setError("Las dos claves no coinciden.");
          setEnviando(true);
          const err = await instalarGym(codigo.trim(), pin);
          setEnviando(false);
          if (err) setError(err);
        }}
      >
        <Campo label="Código de instalación">
          <Entrada value={codigo} onChange={(e) => setCodigo(e.target.value)} autoComplete="off" />
        </Campo>
        <Campo label="Clave de la administración">
          <Entrada type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} />
        </Campo>
        <Campo label="Repetí la clave">
          <Entrada type="password" inputMode="numeric" maxLength={4} value={pin2} onChange={(e) => setPin2(e.target.value.replace(/\D/g, ""))} />
        </Campo>
        {error && <p className="text-sm text-red-300">{error}</p>}
        <Boton submit className="w-full" disabled={enviando}>
          {enviando ? "Instalando…" : "Instalar"}
        </Boton>
      </form>
    </Aviso>
  );
}

export default function Aplicacion() {
  const d = useDatos();
  const s = useSesion();
  const conexion = useConexion();
  useEffect(() => {
    // La demo hereda el manifiesto general del sitio: se cambia por el de la app
    const m = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
    if (m && !m.getAttribute("href")?.startsWith("/app-gym/")) m.setAttribute("href", "/app-gym/manifest.webmanifest");
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/app-gym/sw.js", { scope: "/app-gym/" }).catch(() => {});
  }, []);
  useEffect(() => {
    configurarAvisos((m) => toast(m));
  }, []);

  let contenido: React.ReactNode;
  if (esReal() && conexion === "sin-base") contenido = <Aviso titulo="Casi listo" texto="Falta conectar la base de datos del gimnasio." />;
  else if (esReal() && conexion === "sin-instalar") contenido = <Instalar />;
  else if (esReal() && conexion === "error" && !d)
    contenido = (
      <Aviso titulo="Sin conexión" texto="No pudimos conectarnos. Revisá internet y probá de nuevo.">
        <Boton className="mt-6" onClick={() => void recargar()}>
          Reintentar
        </Boton>
      </Aviso>
    );
  else if (!d) contenido = <Logo />;
  else {
    const valida = s && (s.tipo === "staff" ? d.profes.some((p) => p.id === s.profeId) : d.socios.some((x) => x.id === s.socioId));
    contenido = !s || !valida ? <Login d={d} /> : s.tipo === "staff" ? <Admin d={d} profeId={s.profeId} /> : <SocioApp d={d} socioId={s.socioId} />;
  }
  return (
    <>
      {contenido}
      <Toasts />
    </>
  );
}
