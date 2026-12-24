"use client";
import { useEffect, useState } from "react";
import { Plus, ArrowLeft, Trash2, ChevronUp, ChevronDown, Copy, UserPlus, Users, Save, CalendarClock, Sparkles } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Rutina, ItemRutina } from "@/lib/gym/tipos";
import { cambiar, uid, nombreCompleto } from "@/lib/gym/store";
import { hoy, sumarDias, fechaNum } from "@/lib/gym/fechas";
import ModalRutinaIA from "./ModalRutinaIA";
import { Avatar, Area, Boton, Buscador, Campo, Entrada, Etiqueta, Lista, Modal, Pildoras, Tarjeta, Titulo, Vacio, cx, toast } from "../ui";

export default function Rutinas(props: PropsVista) {
  const { d, ir, param, profeId } = props;
  const [tab, setTab] = useState<"general" | "personalizada">("general");
  const [q, setQ] = useState("");
  const [ia, setIA] = useState(false);
  if (param) return <Editor {...props} />;

  const asignados = (id: string) => d.asignaciones.filter((a) => a.rutinaId === id && !d.socios.find((s) => s.id === a.socioId)?.baja).length;
  const lista = d.rutinas.filter((r) => r.tipo === tab && (!q || (r.nombre + " " + r.objetivo).toLowerCase().includes(q.toLowerCase())));
  const porVencer = d.rutinas.filter((r) => r.tipo === "personalizada" && r.vence && r.vence <= sumarDias(hoy(), 10)).sort((a, b) => (a.vence! < b.vence! ? -1 : 1));

  const nueva = () => {
    const id = uid("r");
    cambiar((x) => {
      x.rutinas.push({ id, nombre: "Rutina nueva", tipo: "general", objetivo: "", nivel: "Inicial", dias: [{ nombre: "Día 1", items: [] }], creada: hoy(), autor: profeId });
    });
    ir("rutinas/" + id);
  };

  return (
    <div>
      <Titulo sub="Generales para muchos socios, o personalizadas para cada uno." accion={<div className="flex gap-2"><Boton tipo="linea" onClick={() => setIA(true)}><Sparkles size={17} className="text-pg-lima" /> <span className="hidden sm:inline">Armar con IA</span></Boton><Boton onClick={nueva}><Plus size={17} /> <span className="hidden sm:inline">Nueva rutina</span></Boton></div>}>
        Rutinas
      </Titulo>
      <ModalRutinaIA d={d} abierto={ia} cerrar={() => setIA(false)} profeId={profeId} abrir={(id) => ir("rutinas/" + id)} />
      {porVencer.length > 0 && (
        <Tarjeta className="mb-4 border-amber-400/40 bg-amber-400/5">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-amber-300">
            <CalendarClock size={17} /> Planificaciones que vencen en los próximos 10 días
          </div>
          <div className="flex flex-wrap gap-2">
            {porVencer.slice(0, 8).map((r) => {
              const s = d.socios.find((x) => x.id === r.socioId);
              return (
                <button key={r.id} onClick={() => ir("rutinas/" + r.id)} className="flex items-center gap-2 rounded-xl bg-pg-card2 py-1.5 pl-1.5 pr-3 text-xs hover:bg-white/10">
                  {s && <Avatar nombre={nombreCompleto(s)} tam={24} />}
                  <span className="font-semibold">{s?.nombre} {s?.apellido}</span>
                  <span className="text-pg-gris">{fechaNum(r.vence!)}</span>
                </button>
              );
            })}
          </div>
        </Tarjeta>
      )}
      <div className="mb-3 grid gap-2 sm:grid-cols-[auto_1fr]">
        <Pildoras
          valor={tab}
          cambiar={setTab}
          opciones={[
            { id: "general", texto: `Generales ${d.rutinas.filter((r) => r.tipo === "general").length}` },
            { id: "personalizada", texto: `Personalizadas ${d.rutinas.filter((r) => r.tipo === "personalizada").length}` },
          ]}
        />
        <Buscador valor={q} cambiar={setQ} placeholder={tab === "general" ? "Buscar rutina" : "Buscar por socio"} />
      </div>
      {lista.length ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {lista.map((r) => {
            const s = r.socioId ? d.socios.find((x) => x.id === r.socioId) : undefined;
            return (
              <Tarjeta key={r.id} onClick={() => ir("rutinas/" + r.id)}>
                <div className="flex items-start justify-between gap-2">
                  <Etiqueta color={r.nivel === "Inicial" ? "cian" : r.nivel === "Intermedio" ? "vio" : "rosa"}>{r.nivel}</Etiqueta>
                  {r.tipo === "general" ? (
                    <span className="flex items-center gap-1 text-xs text-pg-gris"><Users size={13} /> {asignados(r.id)}</span>
                  ) : (
                    r.vence && <span className={cx("text-xs", r.vence < hoy() ? "text-red-300" : "text-pg-gris")}>Vence {fechaNum(r.vence)}</span>
                  )}
                </div>
                <h3 className="mt-2 font-pgt text-xl uppercase leading-tight tracking-wide">{r.nombre}</h3>
                <p className="mt-0.5 text-sm text-pg-gris">{r.objetivo || "Sin objetivo"}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {r.dias.map((x, i) => (
                    <span key={i} className="rounded-lg bg-pg-card2 px-2 py-1 text-[11px] font-semibold text-pg-vio2">{x.nombre} · {x.items.length}</span>
                  ))}
                </div>
                {s && (
                  <div className="mt-3 flex items-center gap-2 border-t border-pg-line pt-3 text-sm">
                    <Avatar nombre={nombreCompleto(s)} tam={26} /> {nombreCompleto(s)}
                  </div>
                )}
              </Tarjeta>
            );
          })}
        </div>
      ) : (
        <Vacio>No hay rutinas {tab === "general" ? "generales" : "personalizadas"} con esa búsqueda.</Vacio>
      )}
    </div>
  );
}

function Editor({ d, ir, param, profeId }: PropsVista) {
  const original = d.rutinas.find((r) => r.id === param);
  const [r, setR] = useState<Rutina | null>(original ? structuredClone(original) : null);
  const [diaAbierto, setDiaAbierto] = useState(0);
  const [elegir, setElegir] = useState(false);
  const [asignar, setAsignar] = useState(false);
  const [sucio, setSucio] = useState(false);
  useEffect(() => {
    if (original && !sucio) setR(structuredClone(original));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [param]);
  if (!r) return <Vacio>No encontramos esta rutina. <button className="text-pg-vio2" onClick={() => ir("rutinas")}>Volver</button></Vacio>;

  const set = (fn: (x: Rutina) => void) => {
    const c = structuredClone(r);
    fn(c);
    setR(c);
    setSucio(true);
  };
  const guardar = () => {
    cambiar((x) => {
      x.rutinas = x.rutinas.map((y) => (y.id === r.id ? r : y));
    });
    setSucio(false);
    toast("Rutina guardada ✓");
  };
  const dueño = r.socioId ? d.socios.find((s) => s.id === r.socioId) : undefined;
  const asignados = d.asignaciones.filter((a) => a.rutinaId === r.id);
  const dia = r.dias[diaAbierto] ?? r.dias[0];

  return (
    <div className="pb-20">
      <button onClick={() => (sucio && !confirm("Hay cambios sin guardar. ¿Salir igual?") ? null : ir(dueño ? "socio/" + dueño.id : "rutinas"))} className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-pg-gris hover:text-white">
        <ArrowLeft size={16} /> {dueño ? nombreCompleto(dueño) : "Rutinas"}
      </button>

      <Tarjeta>
        <div className="grid gap-3 md:grid-cols-[2fr_1fr_1fr]">
          <Campo label="Nombre">
            <Entrada value={r.nombre} onChange={(e) => set((x) => void (x.nombre = e.target.value))} className="font-bold" />
          </Campo>
          <Campo label="Nivel">
            <Lista value={r.nivel} onChange={(e) => set((x) => void (x.nivel = e.target.value as Rutina["nivel"]))}>
              <option>Inicial</option>
              <option>Intermedio</option>
              <option>Avanzado</option>
            </Lista>
          </Campo>
          {r.tipo === "personalizada" ? (
            <Campo label="Vence (planificación bimestral)">
              <Entrada type="date" value={r.vence ?? ""} onChange={(e) => set((x) => void (x.vence = e.target.value))} />
            </Campo>
          ) : (
            <Campo label="Tipo">
              <div className="flex h-11 items-center"><Etiqueta>General · {asignados.length} socios</Etiqueta></div>
            </Campo>
          )}
          <div className="md:col-span-3">
            <Campo label="Objetivo">
              <Entrada value={r.objetivo} onChange={(e) => set((x) => void (x.objetivo = e.target.value))} placeholder="Ej.: fuerza en tren inferior" />
            </Campo>
          </div>
          <div className="md:col-span-3">
            <Campo label="Descanso para toda la rutina">
              <div className="flex flex-wrap items-center gap-1.5">
                {[60, 90, 120, 180].map((seg) => (
                  <button
                    key={seg}
                    type="button"
                    onClick={() => {
                      set((x) => x.dias.forEach((dd) => dd.items.forEach((it) => void (it.descanso > 0 && (it.descanso = seg)))));
                      toast(`Descanso de ${seg >= 60 && seg % 60 === 0 ? seg / 60 + " min" : seg + " s"} en toda la rutina`);
                    }}
                    className="h-10 rounded-xl border border-pg-line bg-pg-card px-3.5 text-sm font-bold text-pg-gris hover:border-pg-lima hover:text-white"
                  >
                    {seg % 60 === 0 ? `${seg / 60} min` : `${seg} s`}
                  </button>
                ))}
                <span className="text-xs text-pg-gris">Los que están en 0 (primero de una superserie) siguen sin descanso: el descanso cuenta después del segundo.</span>
              </div>
            </Campo>
          </div>
          <div className="md:col-span-3">
            <Campo label="Indicaciones generales (opcional)">
              <Area rows={2} value={r.indicaciones ?? ""} onChange={(e) => set((x) => void (x.indicaciones = e.target.value))} placeholder="Ej.: superseries sin descanso entre los dos ejercicios; 1 a 2 minutos entre superseries" />
            </Campo>
          </div>
        </div>
      </Tarjeta>

      <div className="my-4 flex items-center gap-1.5 overflow-x-auto pb-1">
        {r.dias.map((x, i) => (
          <button key={i} onClick={() => setDiaAbierto(i)} className={cx("h-10 shrink-0 rounded-xl border px-3.5 text-sm font-bold", i === diaAbierto ? "border-pg-lima bg-pg-lima text-black" : "border-pg-line bg-pg-card text-pg-gris")}>
            {x.nombre}
          </button>
        ))}
        <button
          onClick={() => {
            set((x) => void x.dias.push({ nombre: `Día ${x.dias.length + 1}`, items: [] }));
            setDiaAbierto(r.dias.length);
          }}
          className="flex h-10 shrink-0 items-center gap-1 rounded-xl border border-dashed border-pg-line px-3 text-sm font-semibold text-pg-gris hover:text-white"
        >
          <Plus size={15} /> Día
        </button>
      </div>

      {dia && (
        <Tarjeta>
          <div className="mb-3 flex items-center gap-2">
            <Entrada value={dia.nombre} onChange={(e) => set((x) => void (x.dias[diaAbierto].nombre = e.target.value))} className="max-w-xs font-bold" />
            {r.dias.length > 1 && (
              <button
                onClick={() => {
                  if (!confirm(`¿Borrar ${dia.nombre}?`)) return;
                  set((x) => void x.dias.splice(diaAbierto, 1));
                  setDiaAbierto(0);
                }}
                className="grid h-11 w-11 place-items-center rounded-xl text-pg-gris hover:bg-white/5 hover:text-red-300"
              >
                <Trash2 size={17} />
              </button>
            )}
          </div>
          <div className="space-y-2">
            {dia.items.map((it, j) => (
              <FilaItem
                key={j + it.ejercicioId}
                d={d}
                it={it}
                n={j}
                total={dia.items.length}
                cambiar={(campo, v) => set((x) => void ((x.dias[diaAbierto].items[j] as Record<string, unknown>)[campo] = v))}
                mover={(dir) =>
                  set((x) => {
                    const a = x.dias[diaAbierto].items;
                    [a[j], a[j + dir]] = [a[j + dir], a[j]];
                  })
                }
                borrar={() => set((x) => void x.dias[diaAbierto].items.splice(j, 1))}
              />
            ))}
            {!dia.items.length && <p className="py-6 text-center text-sm text-pg-gris">Sumá ejercicios a este día.</p>}
          </div>
          <Boton tipo="linea" className="mt-3 w-full" onClick={() => setElegir(true)}>
            <Plus size={17} /> Agregar ejercicio
          </Boton>
        </Tarjeta>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {r.tipo === "general" && (
          <Boton tipo="linea" onClick={() => setAsignar(true)}>
            <UserPlus size={16} /> Asignar a socios
          </Boton>
        )}
        <Boton
          tipo="linea"
          onClick={() => {
            const id = uid("r");
            cambiar((x) => {
              x.rutinas.push({ ...structuredClone(r), id, nombre: r.nombre + " (copia)", tipo: "general", socioId: undefined, vence: undefined, creada: hoy(), autor: profeId });
            });
            ir("rutinas/" + id);
            toast("Copia creada");
          }}
        >
          <Copy size={16} /> Duplicar como general
        </Boton>
        <Boton
          tipo="peligro"
          onClick={() => {
            if (!confirm("¿Borrar esta rutina?")) return;
            cambiar((x) => {
              x.rutinas = x.rutinas.filter((y) => y.id !== r.id);
              x.asignaciones = x.asignaciones.filter((a) => a.rutinaId !== r.id);
            });
            ir("rutinas");
          }}
        >
          <Trash2 size={16} /> Borrar
        </Boton>
      </div>

      <div className={cx("fixed inset-x-0 bottom-16 z-20 px-4 transition md:bottom-6 md:left-60", sucio ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0")}>
        <div className="mx-auto flex max-w-xl items-center gap-3 rounded-2xl border border-pg-lima/40 bg-pg-card p-2.5 pl-4 shadow-2xl">
          <span className="flex-1 text-sm">Cambios sin guardar</span>
          <Boton onClick={guardar}>
            <Save size={16} /> Guardar
          </Boton>
        </div>
      </div>

      <ModalEjercicios
        d={d}
        abierto={elegir}
        cerrar={() => setElegir(false)}
        elegir={(id) => {
          set((x) => void x.dias[diaAbierto].items.push({ ejercicioId: id, series: 3, reps: "12", descanso: 60, carga: "", nota: "" }));
          toast("Ejercicio agregado");
        }}
      />
      <ModalAsignar d={d} rutina={r} abierto={asignar} cerrar={() => setAsignar(false)} />
    </div>
  );
}

function FilaItem({ d, it, n, total, cambiar: set, mover, borrar }: { d: PropsVista["d"]; it: ItemRutina; n: number; total: number; cambiar: (campo: keyof ItemRutina, v: string | number) => void; mover: (dir: number) => void; borrar: () => void }) {
  const ej = d.ejercicios.find((x) => x.id === it.ejercicioId);
  const peq = "h-9 rounded-lg border border-pg-line bg-pg-bg px-2 text-center text-sm text-white outline-none focus:border-pg-vio";
  return (
    <div className="rounded-xl bg-pg-card2 p-3">
      <div className="flex items-center gap-2">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pg-vio/25 text-[11px] font-bold text-pg-vio2">{n + 1}</span>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold">{ej?.nombre}</div>
          <div className="text-[11px] text-pg-gris">{ej?.grupo} · {ej?.equipo}</div>
        </div>
        <button disabled={n === 0} onClick={() => mover(-1)} className="grid h-8 w-8 place-items-center rounded-lg text-pg-gris hover:bg-white/5 disabled:opacity-20"><ChevronUp size={16} /></button>
        <button disabled={n === total - 1} onClick={() => mover(1)} className="grid h-8 w-8 place-items-center rounded-lg text-pg-gris hover:bg-white/5 disabled:opacity-20"><ChevronDown size={16} /></button>
        <button onClick={borrar} className="grid h-8 w-8 place-items-center rounded-lg text-pg-gris hover:bg-white/5 hover:text-red-300"><Trash2 size={15} /></button>
      </div>
      <div className="mt-2.5 grid grid-cols-4 gap-2 text-[10px] text-pg-gris">
        <label>Series<input type="number" value={it.series} onChange={(e) => set("series", Number(e.target.value))} className={cx(peq, "mt-0.5 w-full")} /></label>
        <label>Reps<input value={it.reps} onChange={(e) => set("reps", e.target.value)} className={cx(peq, "mt-0.5 w-full")} /></label>
        <label>Descanso (s)<input type="number" value={it.descanso} onChange={(e) => set("descanso", Number(e.target.value))} className={cx(peq, "mt-0.5 w-full")} /></label>
        <label>Carga<input value={it.carga} placeholder="—" onChange={(e) => set("carga", e.target.value)} className={cx(peq, "mt-0.5 w-full")} /></label>
      </div>
      <input value={it.nota} onChange={(e) => set("nota", e.target.value)} placeholder="Indicación para el socio (opcional)" className="mt-2 h-9 w-full rounded-lg border border-pg-line bg-pg-bg px-2.5 text-xs text-white outline-none placeholder:text-pg-gris/60 focus:border-pg-vio" />
    </div>
  );
}

export function ModalEjercicios({ d, abierto, cerrar, elegir }: { d: PropsVista["d"]; abierto: boolean; cerrar: () => void; elegir: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [grupo, setGrupo] = useState("");
  const grupos = Array.from(new Set(d.ejercicios.map((e) => e.grupo)));
  const lista = d.ejercicios.filter((e) => (!grupo || e.grupo === grupo) && (!q || e.nombre.toLowerCase().includes(q.toLowerCase())));
  return (
    <Modal abierto={abierto} cerrar={cerrar} titulo="Elegir ejercicio">
      <Buscador valor={q} cambiar={setQ} placeholder="Buscar ejercicio" />
      <div className="my-3 flex gap-1.5 overflow-x-auto pb-1">
        {["", ...grupos].map((g) => (
          <button key={g} onClick={() => setGrupo(g)} className={cx("h-8 shrink-0 rounded-full border px-3 text-xs font-semibold", grupo === g ? "border-pg-vio bg-pg-vio text-white" : "border-pg-line text-pg-gris")}>
            {g || "Todos"}
          </button>
        ))}
      </div>
      <div className="space-y-1.5">
        {lista.map((e) => (
          <button key={e.id} onClick={() => elegir(e.id)} className="flex w-full items-center gap-3 rounded-xl border border-pg-line bg-pg-card2 p-2.5 text-left hover:border-pg-lima">
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-bold">{e.nombre}</div>
              <div className="text-xs text-pg-gris">{e.grupo} · {e.equipo}</div>
            </div>
            <Plus size={17} className="text-pg-lima" />
          </button>
        ))}
      </div>
    </Modal>
  );
}

function ModalAsignar({ d, rutina, abierto, cerrar }: { d: PropsVista["d"]; rutina: Rutina; abierto: boolean; cerrar: () => void }) {
  const [q, setQ] = useState("");
  const tiene = (sid: string) => d.asignaciones.some((a) => a.socioId === sid && a.rutinaId === rutina.id);
  const lista = d.socios.filter((s) => !s.baja && (!q || nombreCompleto(s).toLowerCase().includes(q.toLowerCase()))).sort((a, b) => Number(tiene(b.id)) - Number(tiene(a.id)) || nombreCompleto(a).localeCompare(nombreCompleto(b)));
  return (
    <Modal abierto={abierto} cerrar={cerrar} titulo="Asignar rutina">
      <p className="mb-3 text-sm text-pg-gris">Tocá un socio para asignarle «{rutina.nombre}». Reemplaza la rutina que tenía.</p>
      <Buscador valor={q} cambiar={setQ} placeholder="Buscar socio" />
      <div className="mt-3 max-h-[50vh] space-y-1.5 overflow-y-auto">
        {lista.slice(0, 60).map((s) => {
          const on = tiene(s.id);
          return (
            <button
              key={s.id}
              onClick={() => {
                cambiar((x) => {
                  x.asignaciones = x.asignaciones.filter((a) => a.socioId !== s.id);
                  if (!on) x.asignaciones.push({ socioId: s.id, rutinaId: rutina.id, desde: hoy() });
                });
              }}
              className={cx("flex w-full items-center gap-3 rounded-xl border p-2 text-left text-sm", on ? "border-pg-lima bg-pg-lima/10" : "border-pg-line bg-pg-card2")}
            >
              <Avatar nombre={nombreCompleto(s)} tam={30} />
              <span className="flex-1 truncate">{nombreCompleto(s)}</span>
              {on && <Etiqueta color="lima">Asignada</Etiqueta>}
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
