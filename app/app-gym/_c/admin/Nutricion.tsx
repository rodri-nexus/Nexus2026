"use client";
import { useEffect, useState } from "react";
import { Plus, ArrowLeft, Trash2, ChevronUp, ChevronDown, Copy, Users, Save, Apple, X } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { PlanNutricion, Comida, Datos } from "@/lib/gym/tipos";
import { cambiar, uid, nombreCompleto } from "@/lib/gym/store";
import { hoy, sumarDias, fechaNum } from "@/lib/gym/fechas";
import { Avatar, Boton, Buscador, Campo, Entrada, Area, Etiqueta, Modal, Pildoras, Tarjeta, Titulo, Vacio, cx, toast } from "../ui";

export const planVacio = (autor: string): PlanNutricion => ({
  id: uid("n"), nombre: "Plan nuevo", tipo: "general", objetivo: "", calorias: null, proteinas: null, carbos: null, grasas: null,
  comidas: [
    { nombre: "Desayuno", hora: "08:00", items: [], opcion: "" },
    { nombre: "Almuerzo", hora: "13:00", items: [], opcion: "" },
    { nombre: "Merienda", hora: "17:00", items: [], opcion: "" },
    { nombre: "Cena", hora: "21:00", items: [], opcion: "" },
  ],
  indicaciones: "", creada: hoy(), autor,
});

// Copia personalizada de un plan para un socio, asignada a él
export function personalizar(d: Datos, plan: PlanNutricion, socioId: string, autor: string): string {
  const s = d.socios.find((x) => x.id === socioId)!;
  const id = uid("n");
  cambiar((x) => {
    x.nutricion.push({ ...structuredClone(plan), id, tipo: "personalizado", socioId, baseId: plan.id, nombre: `${plan.nombre.replace(/ · .*$/, "")} · ${s.nombre}`, creada: hoy(), autor, vence: sumarDias(hoy(), 60) });
    const so = x.socios.find((y) => y.id === socioId);
    if (so) so.nutricionId = id;
  });
  return id;
}

// Macros del día en tarjetas
export function Macros({ p }: { p: PlanNutricion }) {
  const m = [
    { t: "Calorías", v: p.calorias, u: "kcal", c: "text-pg-lima" },
    { t: "Proteínas", v: p.proteinas, u: "g", c: "text-pg-vio2" },
    { t: "Carbohidratos", v: p.carbos, u: "g", c: "text-amber-300" },
    { t: "Grasas", v: p.grasas, u: "g", c: "text-cyan-300" },
  ].filter((x) => x.v);
  if (!m.length) return null;
  return (
    <div className={cx("grid gap-2", m.length >= 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3")}>
      {m.map((x) => (
        <div key={x.t} className="rounded-xl bg-pg-card2 px-3 py-2">
          <div className="text-[11px] text-pg-gris">{x.t}</div>
          <div className={cx("font-pgt text-2xl tracking-wide", x.c)}>
            {x.v}
            <span className="ml-0.5 font-sans text-xs text-pg-gris">{x.u}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// El plan como lo ve el socio (también se usa en la ficha)
export function PlanVista({ p }: { p: PlanNutricion }) {
  return (
    <div className="space-y-3">
      <Macros p={p} />
      {p.comidas.map((c, i) => (
        <div key={i} className="rounded-2xl border border-pg-line bg-pg-card p-4">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <h3 className="font-bold">{c.nombre}</h3>
            {c.hora && <span className="font-pgt text-lg text-pg-lima">{c.hora}</span>}
          </div>
          <ul className="space-y-1.5">
            {c.items.map((it, k) => (
              <li key={k} className="flex items-start justify-between gap-3 text-sm">
                <span>
                  {it.alimento}
                  {it.nota && <span className="text-pg-gris"> · {it.nota}</span>}
                </span>
                <b className="shrink-0 text-pg-vio2">{it.cantidad}</b>
              </li>
            ))}
            {!c.items.length && <li className="text-sm text-pg-gris">Sin alimentos cargados.</li>}
          </ul>
          {c.opcion && (
            <p className="mt-2 rounded-lg bg-pg-card2 px-3 py-2 text-xs text-pg-gris">
              <b className="text-white">Opción:</b> {c.opcion}
            </p>
          )}
        </div>
      ))}
      {p.indicaciones && (
        <div className="rounded-2xl border border-pg-lima/30 bg-pg-lima/5 p-4 text-sm">
          <div className="mb-1 text-xs font-bold uppercase tracking-wider text-pg-lima">Indicaciones</div>
          <p className="whitespace-pre-line">{p.indicaciones}</p>
        </div>
      )}
    </div>
  );
}

export default function Nutricion(props: PropsVista) {
  const { d, ir, param, profeId } = props;
  const [tab, setTab] = useState<"general" | "personalizado">("general");
  const [q, setQ] = useState("");
  if (param) return <Editor {...props} />;

  const asignados = (id: string) => d.socios.filter((s) => s.nutricionId === id && !s.baja).length;
  const lista = d.nutricion.filter((n) => n.tipo === tab && (!q || (n.nombre + " " + n.objetivo).toLowerCase().includes(q.toLowerCase())));
  const nuevo = () => {
    const p = planVacio(profeId);
    cambiar((x) => void x.nutricion.push(p));
    ir("nutricion/" + p.id);
  };

  return (
    <div>
      <Titulo sub="Planes de alimentación generales o personalizados para cada socio." accion={<Boton onClick={nuevo}><Plus size={17} /> <span className="hidden sm:inline">Nuevo plan</span></Boton>}>
        Alimentación
      </Titulo>
      <div className="mb-3 grid gap-2 sm:grid-cols-[auto_1fr]">
        <Pildoras
          valor={tab}
          cambiar={setTab}
          opciones={[
            { id: "general", texto: `Generales ${d.nutricion.filter((n) => n.tipo === "general").length}` },
            { id: "personalizado", texto: `Personalizados ${d.nutricion.filter((n) => n.tipo === "personalizado").length}` },
          ]}
        />
        <Buscador valor={q} cambiar={setQ} placeholder="Buscar plan…" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((n) => {
          const s = d.socios.find((x) => x.id === n.socioId);
          return (
            <Tarjeta key={n.id} onClick={() => ir("nutricion/" + n.id)} className="cursor-pointer transition hover:border-pg-vio/60">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pg-lima/15 text-pg-lima">
                  <Apple size={19} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold">{n.nombre}</h3>
                  <p className="truncate text-xs text-pg-gris">{n.objetivo || "Sin objetivo"}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {n.calorias && <Etiqueta color="lima">{n.calorias} kcal</Etiqueta>}
                <Etiqueta color="gris">{n.comidas.length} comidas</Etiqueta>
                {n.tipo === "general" ? <Etiqueta color="vio">{asignados(n.id)} socios</Etiqueta> : s && <Etiqueta color="vio">{s.nombre} {s.apellido}</Etiqueta>}
                {n.vence && <Etiqueta color={n.vence <= sumarDias(hoy(), 10) ? "ambar" : "gris"}>Vence {fechaNum(n.vence)}</Etiqueta>}
              </div>
            </Tarjeta>
          );
        })}
      </div>
      {!lista.length && <Vacio icono={<Apple size={28} />}>{tab === "general" ? "Todavía no hay planes generales. Creá el primero con “Nuevo plan”." : "Los planes personalizados se crean desde la ficha de cada socio, copiando uno general."}</Vacio>}
    </div>
  );
}

const num = (v: string) => (v.trim() === "" ? null : Math.max(0, Math.round(Number(v.replace(",", ".")) || 0)));

function Editor({ d, ir, param, profeId }: PropsVista) {
  const original = d.nutricion.find((n) => n.id === param);
  const [p, setP] = useState<PlanNutricion | null>(original ? structuredClone(original) : null);
  const [asignar, setAsignar] = useState(false);
  useEffect(() => {
    if (original && !p) setP(structuredClone(original));
  }, [original, p]);
  if (!original || !p) return <Vacio>No encontramos este plan. <button className="text-pg-vio2" onClick={() => ir("nutricion")}>Volver</button></Vacio>;

  const sucio = JSON.stringify(p) !== JSON.stringify(original);
  const socio = d.socios.find((s) => s.id === p.socioId);
  const set = (f: (x: PlanNutricion) => void) => setP((v) => {
    const c = structuredClone(v!);
    f(c);
    return c;
  });
  const setComida = (i: number, f: (c: Comida) => void) => set((x) => f(x.comidas[i]));
  const guardar = () => {
    cambiar((x) => void (x.nutricion = x.nutricion.map((n) => (n.id === p.id ? p : n))));
    toast("Plan guardado");
  };

  return (
    <div className="pb-24">
      <button onClick={() => ir(socio ? "socio/" + socio.id : "nutricion")} className="mb-3 flex items-center gap-1.5 text-sm text-pg-gris hover:text-white">
        <ArrowLeft size={16} /> {socio ? `${socio.nombre} ${socio.apellido}` : "Alimentación"}
      </button>
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <Tarjeta>
            <div className="grid gap-3 sm:grid-cols-2">
              <Campo label="Nombre del plan">
                <Entrada value={p.nombre} onChange={(e) => set((x) => void (x.nombre = e.target.value))} />
              </Campo>
              <Campo label="Objetivo">
                <Entrada value={p.objetivo} onChange={(e) => set((x) => void (x.objetivo = e.target.value))} placeholder="Ej: bajar de peso" />
              </Campo>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {([["calorias", "Calorías (kcal)"], ["proteinas", "Proteínas (g)"], ["carbos", "Carbohidratos (g)"], ["grasas", "Grasas (g)"]] as const).map(([k, t]) => (
                <Campo key={k} label={t}>
                  <Entrada inputMode="numeric" value={p[k] ?? ""} onChange={(e) => set((x) => void (x[k] = num(e.target.value)))} />
                </Campo>
              ))}
            </div>
          </Tarjeta>

          {p.comidas.map((c, i) => (
            <Tarjeta key={i}>
              <div className="flex items-center gap-2">
                <Entrada value={c.nombre} onChange={(e) => setComida(i, (x) => void (x.nombre = e.target.value))} className="flex-1 font-bold" />
                <Entrada type="time" value={c.hora} onChange={(e) => setComida(i, (x) => void (x.hora = e.target.value))} className="w-28" />
                <button disabled={i === 0} onClick={() => set((x) => void ([x.comidas[i - 1], x.comidas[i]] = [x.comidas[i], x.comidas[i - 1]]))} className="grid h-11 w-9 place-items-center rounded-xl text-pg-gris hover:bg-white/5 disabled:opacity-30" title="Subir">
                  <ChevronUp size={17} />
                </button>
                <button disabled={i === p.comidas.length - 1} onClick={() => set((x) => void ([x.comidas[i + 1], x.comidas[i]] = [x.comidas[i], x.comidas[i + 1]]))} className="grid h-11 w-9 place-items-center rounded-xl text-pg-gris hover:bg-white/5 disabled:opacity-30" title="Bajar">
                  <ChevronDown size={17} />
                </button>
                <button onClick={() => confirm(`¿Quitar “${c.nombre}”?`) && set((x) => void x.comidas.splice(i, 1))} className="grid h-11 w-9 place-items-center rounded-xl text-pg-gris hover:bg-red-500/10 hover:text-red-300" title="Quitar comida">
                  <Trash2 size={16} />
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {c.items.map((it, k) => (
                  <div key={k} className="grid grid-cols-[1fr_96px_40px] gap-2 sm:grid-cols-[1fr_110px_1fr_40px]">
                    <Entrada placeholder="Alimento" value={it.alimento} onChange={(e) => setComida(i, (x) => void (x.items[k].alimento = e.target.value))} />
                    <Entrada placeholder="150 g" value={it.cantidad} onChange={(e) => setComida(i, (x) => void (x.items[k].cantidad = e.target.value))} />
                    <Entrada placeholder="Nota (opcional)" value={it.nota} onChange={(e) => setComida(i, (x) => void (x.items[k].nota = e.target.value))} className="order-4 col-span-3 sm:order-3 sm:col-span-1" />
                    <button onClick={() => setComida(i, (x) => void x.items.splice(k, 1))} className="order-3 grid h-11 place-items-center rounded-xl text-pg-gris hover:bg-red-500/10 hover:text-red-300 sm:order-4" title="Quitar">
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button onClick={() => setComida(i, (x) => void x.items.push({ alimento: "", cantidad: "", nota: "" }))} className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-pg-line text-sm font-semibold text-pg-vio2 hover:border-pg-vio">
                  <Plus size={15} /> Agregar alimento
                </button>
                <Entrada placeholder="Opción para reemplazar (opcional)" value={c.opcion} onChange={(e) => setComida(i, (x) => void (x.opcion = e.target.value))} />
              </div>
            </Tarjeta>
          ))}
          <Boton tipo="linea" className="w-full" onClick={() => set((x) => void x.comidas.push({ nombre: "Comida", hora: "", items: [], opcion: "" }))}>
            <Plus size={16} /> Agregar comida
          </Boton>
          <Tarjeta>
            <Campo label="Indicaciones generales">
              <Area value={p.indicaciones} onChange={(e) => set((x) => void (x.indicaciones = e.target.value))} placeholder="Agua, horarios, qué evitar, suplementación…" />
            </Campo>
          </Tarjeta>
        </div>

        <div className="space-y-3">
          <Tarjeta>
            <div className="text-xs font-semibold text-pg-gris">{p.tipo === "general" ? "Plan general" : "Plan personalizado"}</div>
            {socio && (
              <button onClick={() => ir("socio/" + socio.id)} className="mt-2 flex items-center gap-2 text-sm font-bold">
                <Avatar nombre={nombreCompleto(socio)} tam={30} /> {socio.nombre} {socio.apellido}
              </button>
            )}
            {p.tipo === "personalizado" && (
              <div className="mt-3">
                <Campo label="Vence (para renovarlo)">
                  <Entrada type="date" value={p.vence ?? ""} onChange={(e) => set((x) => void (x.vence = e.target.value || undefined))} />
                </Campo>
              </div>
            )}
            <div className="mt-3 space-y-2">
              {p.tipo === "general" && (
                <Boton tipo="linea" className="w-full" onClick={() => setAsignar(true)}>
                  <Users size={16} /> Asignar a socios ({d.socios.filter((s) => s.nutricionId === p.id && !s.baja).length})
                </Boton>
              )}
              <Boton
                tipo="linea"
                className="w-full"
                onClick={() => {
                  const n = { ...structuredClone(p), id: uid("n"), nombre: p.nombre + " (copia)", tipo: "general" as const, socioId: undefined, vence: undefined, creada: hoy(), autor: profeId };
                  cambiar((x) => void x.nutricion.push(n));
                  ir("nutricion/" + n.id);
                }}
              >
                <Copy size={16} /> Duplicar como general
              </Boton>
              <Boton
                tipo="peligro"
                className="w-full"
                onClick={() => {
                  if (!confirm(`¿Borrar “${p.nombre}”? Los socios que lo tengan quedan sin plan.`)) return;
                  cambiar((x) => {
                    x.nutricion = x.nutricion.filter((n) => n.id !== p.id);
                    x.socios.forEach((s) => s.nutricionId === p.id && delete s.nutricionId);
                  });
                  ir(socio ? "socio/" + socio.id : "nutricion");
                }}
              >
                <Trash2 size={16} /> Borrar plan
              </Boton>
            </div>
          </Tarjeta>
          <p className="px-1 text-xs text-pg-gris">Así lo ve el socio en su app, en la pestaña Comidas.</p>
        </div>
      </div>

      {sucio && (
        <div className="fixed inset-x-0 bottom-16 z-30 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-2xl border border-pg-vio/50 bg-pg-card/95 p-3 shadow-2xl backdrop-blur md:bottom-6 md:left-60">
          <span className="text-sm font-semibold">Cambios sin guardar</span>
          <div className="flex gap-2">
            <Boton tipo="fantasma" chico onClick={() => setP(structuredClone(original))}>
              Descartar
            </Boton>
            <Boton chico onClick={guardar}>
              <Save size={15} /> Guardar
            </Boton>
          </div>
        </div>
      )}
      <ModalAsignar d={d} plan={p} abierto={asignar} cerrar={() => setAsignar(false)} />
    </div>
  );
}

function ModalAsignar({ d, plan, abierto, cerrar }: { d: Datos; plan: PlanNutricion; abierto: boolean; cerrar: () => void }) {
  const [q, setQ] = useState("");
  const socios = d.socios
    .filter((s) => !s.baja && (!q || (nombreCompleto(s) + s.dni).toLowerCase().includes(q.toLowerCase())))
    .sort((a, b) => nombreCompleto(a).localeCompare(nombreCompleto(b)));
  return (
    <Modal abierto={abierto} cerrar={cerrar} titulo={`Asignar “${plan.nombre}”`}>
      <Buscador valor={q} cambiar={setQ} placeholder="Buscar socio…" />
      <div className="mt-3 max-h-[55vh] space-y-1 overflow-y-auto">
        {socios.slice(0, 80).map((s) => {
          const on = s.nutricionId === plan.id;
          const otro = !on && s.nutricionId ? d.nutricion.find((n) => n.id === s.nutricionId) : undefined;
          return (
            <button
              key={s.id}
              onClick={() =>
                cambiar((x) => {
                  const so = x.socios.find((y) => y.id === s.id)!;
                  if (on) delete so.nutricionId;
                  else so.nutricionId = plan.id;
                })
              }
              className={cx("flex w-full items-center gap-3 rounded-xl p-2 text-left", on ? "bg-pg-lima/10" : "hover:bg-white/5")}
            >
              <Avatar nombre={nombreCompleto(s)} tam={32} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{nombreCompleto(s)}</div>
                {otro && <div className="truncate text-xs text-pg-gris">Ahora: {otro.nombre}</div>}
              </div>
              <span className={cx("grid h-6 w-6 place-items-center rounded-md border text-xs", on ? "border-pg-lima bg-pg-lima text-black" : "border-pg-line")}>{on ? "✓" : ""}</span>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
