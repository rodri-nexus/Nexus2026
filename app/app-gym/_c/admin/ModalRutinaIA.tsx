"use client";
import { useState } from "react";
import { Sparkles, Loader2, RefreshCw, Check } from "lucide-react";
import type { Datos, Rutina } from "@/lib/gym/tipos";
import { cambiar, uid, armarRutinaIA, type PedidoRutina, type RutinaIA } from "@/lib/gym/store";
import { hoy, sumarDias, edad } from "@/lib/gym/fechas";
import { Boton, Campo, Entrada, Area, Lista, Modal, Pildoras, Etiqueta, cx, toast } from "../ui";

const OBJETIVOS = ["Bajar de peso", "Tonificar", "Ganar masa muscular", "Fuerza", "Salud y movilidad", "Rendimiento deportivo"];

export default function ModalRutinaIA({ d, abierto, cerrar, socioId, profeId, abrir }: { d: Datos; abierto: boolean; cerrar: () => void; socioId?: string; profeId: string; abrir: (rutinaId: string) => void }) {
  const s = d.socios.find((x) => x.id === socioId);
  const inicial = (): PedidoRutina => ({
    objetivo: s?.objetivo || "Tonificar",
    nivel: "Inicial",
    dias: Math.min(6, Math.max(1, d.planes.find((p) => p.id === s?.planId)?.veces ?? 3)),
    minutos: 60,
    lesiones: s?.salud ?? "",
    indicaciones: "",
    persona: s?.nacimiento ? `${edad(s.nacimiento)} años` : "",
  });
  const [p, setP] = useState<PedidoRutina>(inicial);
  const [cargando, setCargando] = useState(false);
  const [res, setRes] = useState<RutinaIA | null>(null);
  const [ejemplo, setEjemplo] = useState(false);
  const [error, setError] = useState("");
  const [variante, setVariante] = useState(0);
  const [tiempo, setTiempo] = useState(0);

  const pedirla = async (v = variante) => {
    setCargando(true);
    setError("");
    const t0 = Date.now();
    const r = await armarRutinaIA(d, p, v);
    setTiempo(Math.round((Date.now() - t0) / 1000));
    setCargando(false);
    if (r.error || !r.rutina) return setError(r.error ?? "No se pudo armar la rutina");
    setRes(r.rutina);
    setEjemplo(!!r.ejemplo);
  };

  const salir = () => {
    setRes(null);
    setError("");
    setP(inicial());
    cerrar();
  };

  const usar = () => {
    if (!res) return;
    const id = uid(s ? "rp" : "r");
    const rutina: Rutina = {
      id,
      nombre: s ? `${res.nombre} · ${s.nombre}` : res.nombre,
      tipo: s ? "personalizada" : "general",
      socioId: s?.id,
      objetivo: res.objetivo || p.objetivo,
      nivel: res.nivel,
      dias: res.dias,
      creada: hoy(),
      autor: profeId,
      vence: s ? sumarDias(hoy(), 60) : undefined,
    };
    cambiar((x) => {
      x.rutinas.push(rutina);
      if (s) {
        x.asignaciones = x.asignaciones.filter((a) => a.socioId !== s.id);
        x.asignaciones.push({ socioId: s.id, rutinaId: id, desde: hoy() });
      }
    });
    toast(s ? `Rutina asignada a ${s.nombre}. Revisala y ajustá las cargas.` : "Rutina creada. Revisala antes de asignarla.");
    salir();
    abrir(id);
  };

  const nombreEj = (id: string) => d.ejercicios.find((e) => e.id === id)?.nombre ?? "Ejercicio";

  return (
    <Modal abierto={abierto} cerrar={salir} titulo={s ? `Rutina con IA para ${s.nombre}` : "Armar rutina con IA"} ancho="max-w-2xl">
      {!res ? (
        <div className="space-y-3">
          <p className="text-sm text-pg-gris">Elegí lo básico y la IA propone una rutina con los ejercicios de tu biblioteca. Después la revisás y la ajustás antes de dársela al socio.</p>
          <Campo label="Objetivo">
            <div className="mb-2 flex flex-wrap gap-1.5">
              {OBJETIVOS.map((o) => (
                <button key={o} onClick={() => setP({ ...p, objetivo: o })} className={cx("h-8 rounded-full border px-3 text-xs font-semibold", p.objetivo === o ? "border-pg-lima bg-pg-lima/15 text-pg-lima" : "border-pg-line text-pg-gris")}>
                  {o}
                </button>
              ))}
            </div>
            <Entrada value={p.objetivo} onChange={(e) => setP({ ...p, objetivo: e.target.value })} placeholder="O escribí otro objetivo" />
          </Campo>
          <Campo label="Nivel">
            <Pildoras valor={p.nivel} cambiar={(v) => setP({ ...p, nivel: v })} opciones={(["Inicial", "Intermedio", "Avanzado"] as const).map((n) => ({ id: n, texto: n }))} />
          </Campo>
          <div className="grid grid-cols-2 gap-3">
            <Campo label="Días por semana">
              <Lista value={p.dias} onChange={(e) => setP({ ...p, dias: Number(e.target.value) })}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "día" : "días"}</option>
                ))}
              </Lista>
            </Campo>
            <Campo label="Minutos por clase">
              <Lista value={p.minutos} onChange={(e) => setP({ ...p, minutos: Number(e.target.value) })}>
                {[30, 45, 60, 75, 90].map((n) => (
                  <option key={n} value={n}>{n} min</option>
                ))}
              </Lista>
            </Campo>
          </div>
          <Campo label="Lesiones o cuidados">
            <Entrada value={p.lesiones} onChange={(e) => setP({ ...p, lesiones: e.target.value })} placeholder="Ej: dolor de rodilla derecha" />
          </Campo>
          <Campo label="Algo más (opcional)">
            <Area rows={2} value={p.indicaciones} onChange={(e) => setP({ ...p, indicaciones: e.target.value })} placeholder="Ej: que haga mucho glúteo, sin máquinas de pecho, terminar con cardio" />
          </Campo>
          {error && <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
          <Boton className="w-full" disabled={cargando} onClick={() => pedirla()}>
            {cargando ? (
              <>
                <Loader2 size={17} className="animate-spin" /> Armando la rutina…
              </>
            ) : (
              <>
                <Sparkles size={17} /> Armar rutina
              </>
            )}
          </Boton>
          <p className="text-center text-[11px] text-pg-gris">No se manda el nombre del socio, solo estos datos.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {ejemplo && <p className="rounded-xl border border-pg-vio/40 bg-pg-vio/10 p-3 text-xs text-pg-gris">Esto es la demo: la rutina se arma con reglas simples. En la app real la arma la IA.</p>}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Etiqueta color="lima">{res.nivel}</Etiqueta>
              <Etiqueta color="gris">{res.dias.length} {res.dias.length === 1 ? "día" : "días"}</Etiqueta>
              {!ejemplo && tiempo > 0 && <span className="text-[11px] text-pg-gris">lista en {tiempo} s</span>}
            </div>
            <h3 className="mt-2 font-pgt text-2xl uppercase tracking-wide">{res.nombre}</h3>
            {res.explicacion && <p className="mt-1 text-sm text-pg-gris">{res.explicacion}</p>}
          </div>
          <div className="grid max-h-[46vh] gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
            {res.dias.map((dia, i) => (
              <div key={i} className="rounded-xl bg-pg-card2 p-3">
                <div className="mb-1.5 text-sm font-bold text-pg-lima">{dia.nombre}</div>
                {dia.items.map((it, j) => (
                  <div key={j} className="border-t border-pg-line py-1.5 text-[13px] first:border-0">
                    <div className="flex justify-between gap-2">
                      <span className="truncate">{nombreEj(it.ejercicioId)}</span>
                      <span className="shrink-0 text-pg-gris">{it.series} × {it.reps}</span>
                    </div>
                    {it.nota && <div className="text-[11px] text-pg-gris">{it.nota}</div>}
                  </div>
                ))}
              </div>
            ))}
          </div>
          {error && <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
          <div className="flex flex-wrap gap-2">
            <Boton tipo="linea" onClick={() => setRes(null)} disabled={cargando}>
              Cambiar datos
            </Boton>
            <Boton tipo="linea" disabled={cargando} onClick={() => { const v = variante + 1; setVariante(v); pedirla(v); }}>
              {cargando ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />} Otra versión
            </Boton>
            <Boton className="flex-1" disabled={cargando} onClick={usar}>
              <Check size={17} /> {s ? "Usar y asignar" : "Usar esta rutina"}
            </Boton>
          </div>
        </div>
      )}
    </Modal>
  );
}
