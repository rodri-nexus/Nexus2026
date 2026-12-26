"use client";
import { useState } from "react";
import { Dumbbell, ShieldCheck, Delete } from "lucide-react";
import type { Datos } from "@/lib/gym/tipos";
import { entrar, entrarReal, esReal } from "@/lib/gym/store";
import { Avatar, Boton, Entrada, cx } from "./ui";

// En la demo el PIN de todo el equipo es 1234. En la versión real cada uno tiene su clave.
const PIN_DEMO = "1234";

export default function Login({ d }: { d: Datos }) {
  const [modo, setModo] = useState<"socio" | "staff">("socio");
  const [dni, setDni] = useState("");
  const [profe, setProfe] = useState<string | null>(null);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [clave, setClave] = useState("");
  const [enviando, setEnviando] = useState(false);
  const real = esReal();

  const entrarSocio = async () => {
    if (real) {
      if (!dni.replace(/\D/g, "") || clave.length < 4) return setError("Completá tu DNI y tu clave.");
      setEnviando(true);
      const e = await entrarReal({ tipo: "socio", dni: dni.replace(/\D/g, ""), pin: clave });
      setEnviando(false);
      if (e) setError(e);
      return;
    }
    const s = d.socios.find((x) => x.dni === dni.replace(/\D/g, ""));
    if (!s) return setError("No encontramos ese DNI. Consultá en recepción.");
    if (s.baja) return setError("Tu cuenta está inactiva. Escribinos para volver a activarla.");
    entrar({ tipo: "socio", socioId: s.id });
  };
  const tecla = (k: string) => {
    if (enviando) return;
    setError("");
    const nuevo = k === "<" ? pin.slice(0, -1) : (pin + k).slice(0, 4);
    setPin(nuevo);
    if (nuevo.length === 4 && real && profe) {
      setEnviando(true);
      entrarReal({ tipo: "staff", profeId: profe, pin: nuevo }).then((e) => {
        setEnviando(false);
        if (e) {
          setError(e);
          setTimeout(() => setPin(""), 400);
        }
      });
    } else if (nuevo.length === 4) {
      if (nuevo === PIN_DEMO && profe) entrar({ tipo: "staff", profeId: profe });
      else {
        setError("PIN incorrecto");
        setTimeout(() => setPin(""), 400);
      }
    }
  };

  return (
    <div className="pg-brillo flex min-h-screen flex-col items-center px-5 pb-10 pt-[max(48px,env(safe-area-inset-top))]">
      <img src="/app-gym/logo.png" alt="Power Gym" className="h-14 w-auto" />
      <p className="mt-3 font-pgs text-xl text-pg-vio2">Tu energía, nuestro motor</p>

      <div className="mt-8 grid w-full max-w-sm grid-cols-2 rounded-2xl border border-pg-line bg-pg-card p-1">
        {(["socio", "staff"] as const).map((m) => (
          <button key={m} onClick={() => (setModo(m), setError(""))} className={cx("flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold transition", modo === m ? "bg-pg-vio text-white" : "text-pg-gris")}>
            {m === "socio" ? <Dumbbell size={16} /> : <ShieldCheck size={16} />}
            {m === "socio" ? "Soy socio" : "Equipo"}
          </button>
        ))}
      </div>

      <div className="pg-entra mt-5 w-full max-w-sm" key={modo + (profe ?? "")}>
        {modo === "socio" ? (
          <div className="rounded-3xl border border-pg-line bg-pg-card p-5">
            <h1 className="font-pgt text-3xl uppercase tracking-wide">Hola 👋</h1>
            <p className="mt-1 text-sm text-pg-gris">Ingresá con tu DNI{real ? " y tu clave" : ""} para ver tu rutina, tus clases y tu cuota.</p>
            <form
              className="mt-5 space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                entrarSocio();
              }}
            >
              <Entrada inputMode="numeric" placeholder="Tu DNI, sin puntos" value={dni} onChange={(e) => (setDni(e.target.value), setError(""))} className="h-14 text-center text-lg tracking-[.2em]" autoFocus />
              {real && (
                <Entrada type="password" inputMode="numeric" autoComplete="current-password" maxLength={6} placeholder="Tu clave" value={clave} onChange={(e) => (setClave(e.target.value.replace(/\D/g, "")), setError(""))} className="h-14 text-center text-lg tracking-[.3em]" />
              )}
              {error && <p className="text-center text-sm text-red-300">{error}</p>}
              <Boton submit className="h-12 w-full" disabled={enviando}>
                {enviando ? "Entrando…" : "Entrar"}
              </Boton>
            </form>
            {real ? (
              <p className="mt-4 text-center text-xs text-pg-gris">¿No tenés clave o te la olvidaste? Pedila en recepción.</p>
            ) : (
            <p className="mt-4 text-center text-xs text-pg-gris">
              Demo: probá con el DNI <button className="font-bold text-pg-lima" onClick={() => setDni("38456123")}>38456123</button>
            </p>
            )}
          </div>
        ) : !profe ? (
          <div className="rounded-3xl border border-pg-line bg-pg-card p-5">
            <h1 className="font-pgt text-3xl uppercase tracking-wide">¿Quién sos?</h1>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {d.profes.map((p) => (
                <button key={p.id} onClick={() => setProfe(p.id)} className="flex flex-col items-center gap-1.5 rounded-2xl p-1.5 transition hover:bg-white/5">
                  <Avatar nombre={p.nombre} foto={p.foto} tam={56} className={cx("ring-2", p.rol === "admin" ? "ring-pg-lima" : "ring-pg-vio/50")} />
                  <span className="text-xs font-semibold">{p.corto}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-pg-line bg-pg-card p-5 text-center">
            {(() => {
              const p = d.profes.find((x) => x.id === profe)!;
              return (
                <>
                  <Avatar nombre={p.nombre} foto={p.foto} tam={72} className="mx-auto ring-2 ring-pg-vio" />
                  <h1 className="mt-3 font-pgt text-2xl uppercase tracking-wide">Hola, {p.corto}</h1>
                  <p className="text-sm text-pg-gris">{enviando ? "Revisando…" : "Ingresá tu clave"}</p>
                </>
              );
            })()}
            <div className="my-5 flex justify-center gap-3">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={cx("h-3.5 w-3.5 rounded-full transition", i < pin.length ? (error ? "bg-red-400" : "bg-pg-lima") : "bg-white/10")} />
              ))}
            </div>
            <div className="mx-auto grid max-w-[260px] grid-cols-3 gap-2.5">
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "<"].map((k, i) =>
                k ? (
                  <button key={i} onClick={() => tecla(k)} className="grid h-14 place-items-center rounded-2xl bg-pg-card2 text-xl font-bold transition active:scale-95 active:bg-pg-vio">
                    {k === "<" ? <Delete size={20} /> : k}
                  </button>
                ) : (
                  <span key={i} />
                ),
              )}
            </div>
            {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
            <button onClick={() => (setProfe(null), setPin(""))} className="mt-4 text-sm text-pg-gris hover:text-white">
              ← Cambiar de persona
            </button>
            {!real && <p className="mt-2 text-xs text-pg-gris">Demo: el PIN es 1234</p>}
          </div>
        )}
      </div>
    </div>
  );
}
