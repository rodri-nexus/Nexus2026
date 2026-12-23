"use client";
import { useMemo, useState } from "react";
import { Delete, Maximize2, X, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Socio } from "@/lib/gym/tipos";
import { estadoCuota, nombreCompleto, planDe, cambiar, uid, rutinaDe } from "@/lib/gym/store";
import { hoy, horaAhora, sumarDias, pesos, DIAS_C, diaSemana } from "@/lib/gym/fechas";
import { Avatar, Barras, Boton, Buscador, EtiquetaCuota, Seccion, Tarjeta, Titulo, cx } from "../ui";

type Resultado = { s: Socio; nuevo: boolean; hora: string } | { error: string } | null;

export default function Asistencia({ d, ir }: PropsVista) {
  const [dni, setDni] = useState("");
  const [res, setRes] = useState<Resultado>(null);
  const [kiosco, setKiosco] = useState(false);
  const [q, setQ] = useState("");
  const H = hoy();

  const registrar = (s: Socio) => {
    const ya = d.ingresos.find((i) => i.socioId === s.id && i.fecha === H);
    const hora = horaAhora();
    if (!ya)
      cambiar((x) => {
        x.ingresos.push({ id: uid("i"), socioId: s.id, fecha: H, hora });
      });
    setRes({ s, nuevo: !ya, hora: ya?.hora ?? hora });
    setDni("");
    setQ("");
    setTimeout(() => setRes((r) => (r && "s" in r && r.s.id === s.id ? null : r)), kiosco ? 6000 : 15000);
  };
  const buscar = (v: string) => {
    const s = d.socios.find((x) => x.dni === v);
    if (!s) {
      setRes({ error: "No encontramos ese DNI" });
      setDni("");
      return;
    }
    if (s.baja) return setRes({ error: `${s.nombre} está dado de baja` });
    registrar(s);
  };
  const tecla = (k: string) => {
    if (k === "<") return setDni(dni.slice(0, -1));
    if (k === "ok") return dni.length >= 7 && buscar(dni);
    if (dni.length < 9) setDni(dni + k);
  };

  const stats = useMemo(() => {
    const dias = Array.from({ length: 14 }, (_, i) => sumarDias(H, i - 13)).filter((f) => diaSemana(f) !== 7);
    const porDia = dias.map((f) => ({ etiqueta: DIAS_C[diaSemana(f) % 7].slice(0, 2) + " " + f.slice(8), valor: d.ingresos.filter((i) => i.fecha === f).length }));
    const desde = sumarDias(H, -28);
    const horas: Record<string, number> = {};
    d.ingresos.filter((i) => i.fecha >= desde).forEach((i) => (horas[i.hora.slice(0, 2)] = (horas[i.hora.slice(0, 2)] ?? 0) + 1));
    const porHora = Object.keys(horas).sort().map((h) => ({ etiqueta: h + "h", valor: Math.round(horas[h] / 4) }));
    return { porDia, porHora };
  }, [d.ingresos, H]);
  const deHoy = d.ingresos.filter((i) => i.fecha === H).sort((a, b) => (a.hora < b.hora ? 1 : -1));
  const resultados = q.trim() ? d.socios.filter((s) => !s.baja && nombreCompleto(s).toLowerCase().includes(q.toLowerCase())).slice(0, 5) : [];

  const Teclado = ({ grande }: { grande?: boolean }) => (
    <div className={cx("mx-auto grid grid-cols-3 gap-2.5", grande ? "max-w-[380px]" : "max-w-[300px]")}>
      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "<", "0", "ok"].map((k) => (
        <button key={k} onClick={() => tecla(k)} className={cx("grid place-items-center rounded-2xl font-bold transition active:scale-95", grande ? "h-20 text-3xl" : "h-14 text-xl", k === "ok" ? "bg-pg-lima text-black" : "bg-pg-card2 active:bg-pg-vio")}>
          {k === "<" ? <Delete size={grande ? 28 : 20} /> : k === "ok" ? "OK" : k}
        </button>
      ))}
    </div>
  );

  const Tarj = () => {
    if (!res) return null;
    if ("error" in res)
      return (
        <div className="pg-sube flex items-center gap-3 rounded-2xl border border-red-500/40 bg-red-500/10 p-4">
          <XCircle className="text-red-300" />
          <span className="font-semibold">{res.error}</span>
        </div>
      );
    const e = estadoCuota(d, res.s);
    const ok = e.tipo === "al-dia";
    const medio = e.tipo === "pendiente";
    const rut = rutinaDe(d, res.s.id);
    return (
      <div className={cx("pg-sube rounded-2xl border p-4", ok ? "border-pg-lima/50 bg-pg-lima/10" : medio ? "border-amber-400/50 bg-amber-400/10" : "border-red-500/50 bg-red-500/10")}>
        <div className="flex items-center gap-3">
          <Avatar nombre={nombreCompleto(res.s)} tam={54} />
          <div className="min-w-0 flex-1">
            <div className="truncate font-pgt text-2xl uppercase tracking-wide">{res.s.nombre} {res.s.apellido}</div>
            <div className="text-sm text-pg-gris">{res.nuevo ? `Ingreso registrado ${res.hora}` : `Ya había ingresado a las ${res.hora}`}</div>
          </div>
          {ok ? <CheckCircle2 size={34} className="text-pg-lima" /> : <AlertTriangle size={34} className={medio ? "text-amber-300" : "text-red-300"} />}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <EtiquetaCuota e={e} />
          {!ok && <span className="font-bold">{pesos(e.aCobrar)}</span>}
          <span className="text-pg-gris">{planDe(d, res.s)?.nombre}</span>
          {rut && <span className="text-pg-gris">· Rutina: {rut.nombre}</span>}
        </div>
        {res.s.salud && <div className="mt-2 rounded-lg bg-red-500/10 px-2.5 py-1.5 text-xs text-red-200">⚠ {res.s.salud}</div>}
        {!kiosco && (
          <button onClick={() => ir("socio/" + res.s.id)} className="mt-3 text-xs font-semibold text-pg-vio2">
            Ver ficha →
          </button>
        )}
      </div>
    );
  };

  if (kiosco)
    return (
      <div className="pg-brillo fixed inset-0 z-50 flex flex-col items-center overflow-y-auto bg-pg-bg px-5 py-8">
        <button onClick={() => setKiosco(false)} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/5 text-pg-gris">
          <X size={20} />
        </button>
        <img src="/app-gym/logo.png" alt="Power Gym" className="h-14" />
        <p className="mt-2 font-pgs text-2xl text-pg-vio2">¡Bienvenida/o!</p>
        <p className="mt-6 text-pg-gris">Ingresá tu DNI</p>
        <div className="my-4 h-16 font-pgt text-5xl tracking-[.18em] text-white">{dni || <span className="text-white/15">00000000</span>}</div>
        <Teclado grande />
        <div className="mt-6 w-full max-w-md">
          <Tarj />
        </div>
      </div>
    );

  return (
    <div>
      <Titulo sub="Cada socio ingresa con su DNI en la recepción." accion={<Boton tipo="vio" onClick={() => setKiosco(true)}><Maximize2 size={17} /> <span className="hidden sm:inline">Modo recepción</span></Boton>}>
        Ingresos
      </Titulo>
      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="space-y-4">
          <Tarjeta>
            <div className="mb-3 h-12 text-center font-pgt text-4xl tracking-[.18em]">{dni || <span className="text-white/15">DNI</span>}</div>
            <Teclado />
            <div className="mt-4">
              <Buscador valor={q} cambiar={setQ} placeholder="…o buscá por nombre" />
              {resultados.map((s) => (
                <button key={s.id} onClick={() => registrar(s)} className="mt-1.5 flex w-full items-center gap-2.5 rounded-xl bg-pg-card2 p-2 text-left text-sm hover:bg-pg-vio/20">
                  <Avatar nombre={nombreCompleto(s)} tam={30} /> {nombreCompleto(s)}
                </button>
              ))}
            </div>
          </Tarjeta>
          <Tarj />
        </div>
        <div className="space-y-4">
          <Tarjeta>
            <Seccion accion={<span className="text-xs text-pg-gris">{deHoy.length} personas</span>}>Hoy</Seccion>
            <div className="grid max-h-[340px] gap-1.5 overflow-y-auto sm:grid-cols-2">
              {deHoy.map((i) => {
                const s = d.socios.find((x) => x.id === i.socioId);
                if (!s) return null;
                const e = estadoCuota(d, s);
                return (
                  <button key={i.id} onClick={() => ir("socio/" + s.id)} className="flex items-center gap-2.5 rounded-xl bg-pg-card2 p-2 text-left text-sm hover:bg-white/5">
                    <span className="w-11 text-xs font-bold text-pg-lima">{i.hora}</span>
                    <span className="min-w-0 flex-1 truncate">{nombreCompleto(s)}</span>
                    {e.tipo !== "al-dia" && <span className="h-2 w-2 rounded-full bg-amber-300" title={e.texto} />}
                  </button>
                );
              })}
              {!deHoy.length && <p className="col-span-2 py-6 text-center text-sm text-pg-gris">Todavía no ingresó nadie.</p>}
            </div>
          </Tarjeta>
          <Tarjeta>
            <Seccion>Ingresos por día</Seccion>
            <Barras datos={stats.porDia} alto={140} />
          </Tarjeta>
          <Tarjeta>
            <Seccion accion={<span className="text-xs text-pg-gris">promedio semanal · últimas 4 semanas</span>}>Horarios con más gente</Seccion>
            <Barras datos={stats.porHora} alto={130} color="#c59bff" resaltarUltimo={false} />
          </Tarjeta>
        </div>
      </div>
    </div>
  );
}
