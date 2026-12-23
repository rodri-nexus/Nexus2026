"use client";
import { useMemo, useState } from "react";
import { KeyRound, Camera, Apple, Flag, Sparkles, ArrowLeft, MessageCircle, Phone, Pencil, Wallet, HeartPulse, Target, CalendarDays, ClipboardList, Plus, UserX, UserCheck, Trash2, Copy } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Evaluacion, Meta } from "@/lib/gym/tipos";
import { PlanVista, personalizar } from "./Nutricion";
import { estadoCuota, nombreCompleto, planDe, linkWhatsapp, mensajeRecordatorio, rutinaDe, diasSinVenir, cambiar, uid, racha, esReal, useAccesos, ponerClave, nutricionDe, progresoMeta } from "@/lib/gym/store";
import { hoy, edad, fechaNum, fechaCorta, nombreMes, pesos, sumarDias, diaSemana, fechaLarga } from "@/lib/gym/fechas";
import { Avatar, Boton, Campo, Entrada, Area, Etiqueta, EtiquetaCuota, Linea, Lista, Modal, Pildoras, Progreso, Seccion, Tarjeta, Vacio, cx, toast } from "../ui";
import ModalCobro from "./ModalCobro";
import ModalRutinaIA from "./ModalRutinaIA";
import ModalRutinaFoto from "./ModalRutinaFoto";
import ModalSocio from "./ModalSocio";

type Tab = "resumen" | "pagos" | "asistencia" | "rutina" | "evaluaciones" | "alimentacion";

export default function FichaSocio({ d, ir, param, profeId, admin }: PropsVista) {
  const s = d.socios.find((x) => x.id === param);
  const [tab, setTab] = useState<Tab>("resumen");
  const [cobrar, setCobrar] = useState(false);
  const [editar, setEditar] = useState(false);
  const [evaluar, setEvaluar] = useState(false);
  const [cambiarRutina, setCambiarRutina] = useState(false);
  const [rutinaIA, setRutinaIA] = useState(false);
  const [rutinaFoto, setRutinaFoto] = useState(false);
  if (!s) return <Vacio>No encontramos este socio. <button className="text-pg-vio2" onClick={() => ir("socios")}>Volver a socios</button></Vacio>;

  const e = estadoCuota(d, s);
  const plan = planDe(d, s);
  const profe = d.profes.find((p) => p.id === s.profeId);
  const rutina = rutinaDe(d, s.id);
  const dias = diasSinVenir(d, s);
  const pagos = d.pagos.filter((p) => p.socioId === s.id).sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
  const evals = d.evaluaciones.filter((x) => x.socioId === s.id).sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  const ingresos = d.ingresos.filter((i) => i.socioId === s.id);
  const delMes = ingresos.filter((i) => i.fecha.slice(0, 7) === hoy().slice(0, 7)).length;

  const darBaja = () => {
    if (!confirm(s.baja ? `¿Reactivar a ${s.nombre}?` : `¿Dar de baja a ${s.nombre}? Queda guardado su historial.`)) return;
    cambiar((x) => {
      const y = x.socios.find((z) => z.id === s.id)!;
      y.baja = s.baja ? undefined : hoy();
    });
    toast(s.baja ? "Socio reactivado" : "Socio dado de baja");
  };

  return (
    <div>
      <button onClick={() => ir("socios")} className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-pg-gris hover:text-white">
        <ArrowLeft size={16} /> Socios
      </button>

      <Tarjeta className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-pg-vio/20 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-4">
          <Avatar nombre={nombreCompleto(s)} tam={68} className="ring-2 ring-pg-vio/50" />
          <div className="min-w-0 flex-1">
            <h1 className="font-pgt text-[28px] uppercase leading-none tracking-wide">{nombreCompleto(s)}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <EtiquetaCuota e={e} />
              {s.baja && <Etiqueta color="gris">Baja desde {fechaNum(s.baja)}</Etiqueta>}
              {!s.baja && dias >= d.ajustes.diasRiesgo && <Etiqueta color="ambar">{dias} días sin venir</Etiqueta>}
              <Etiqueta color="gris">DNI {s.dni}</Etiqueta>
              {s.nacimiento && <Etiqueta color="gris">{edad(s.nacimiento)} años</Etiqueta>}
            </div>
          </div>
          <div className="flex w-full gap-2 sm:w-auto">
            <Boton tipo="linea" href={linkWhatsapp(s.tel, `¡Hola ${s.nombre}! `)} className="flex-1 sm:flex-none">
              <MessageCircle size={17} className="text-[#25d366]" /> WhatsApp
            </Boton>
            <Boton tipo="linea" href={`tel:${s.tel}`} className="px-3">
              <Phone size={17} />
            </Boton>
            <Boton tipo="linea" onClick={() => setEditar(true)} className="px-3">
              <Pencil size={17} />
            </Boton>
          </div>
        </div>
      </Tarjeta>

      <div className="my-4">
        <Pildoras
          valor={tab}
          cambiar={setTab}
          opciones={[
            { id: "resumen", texto: "Resumen" },
            ...(admin ? [{ id: "pagos" as Tab, texto: `Pagos ${pagos.length}` }] : []),
            { id: "asistencia", texto: "Asistencia" },
            { id: "rutina", texto: "Rutina" },
            { id: "alimentacion", texto: "Alimentación" },
            { id: "evaluaciones", texto: `Evaluaciones ${evals.length}` },
          ]}
        />
      </div>

      {tab === "resumen" && (
        <div className="grid gap-4 lg:grid-cols-3">
          <Tarjeta className="lg:col-span-2">
            <Seccion>Cuota</Seccion>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex-1">
                <div className="text-sm text-pg-gris">{plan?.nombre}</div>
                <div className="font-pgt text-3xl tracking-wide">{pesos(plan?.precio ?? 0)}<span className="ml-1 font-sans text-sm text-pg-gris">/ mes</span></div>
                <div className="mt-1 text-sm">
                  {e.tipo === "al-dia" ? (
                    <span className="text-pg-lima">Pagó {e.ultimo && nombreMes(e.ultimo)} ✓</span>
                  ) : e.tipo === "baja" ? (
                    <span className="text-pg-gris">Sin cuota activa</span>
                  ) : (
                    <span className="text-amber-300">Debe {e.adeudados.map((p) => nombreMes(p)).join(" y ")}: {pesos(e.aCobrar)}</span>
                  )}
                </div>
              </div>
              {admin && !s.baja && (
                <div className="flex w-full gap-2 sm:w-auto">
                  {e.tipo !== "al-dia" && (
                    <Boton tipo="linea" href={linkWhatsapp(s.tel, mensajeRecordatorio(d, s, e))} className="flex-1">
                      <MessageCircle size={16} /> Recordar
                    </Boton>
                  )}
                  <Boton onClick={() => setCobrar(true)} className="flex-1">
                    <Wallet size={16} /> Cobrar
                  </Boton>
                </div>
              )}
            </div>
          </Tarjeta>
          <Tarjeta>
            <Seccion>Este mes</Seccion>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="rounded-xl bg-pg-card2 p-3">
                <div className="font-pgt text-3xl text-pg-lima">{delMes}</div>
                <div className="text-[11px] text-pg-gris">veces que vino</div>
              </div>
              <div className="rounded-xl bg-pg-card2 p-3">
                <div className="font-pgt text-3xl text-pg-vio2">{racha(d, s.id)}</div>
                <div className="text-[11px] text-pg-gris">semanas seguidas</div>
              </div>
            </div>
          </Tarjeta>
          <Tarjeta className="lg:col-span-2">
            <Seccion>Datos</Seccion>
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              <Fila t="WhatsApp" v={s.tel} />
              <Fila t="Email" v={s.email || "—"} />
              <Fila t="Nacimiento" v={s.nacimiento ? fechaNum(s.nacimiento) : "—"} />
              <Fila t="Socio desde" v={fechaNum(s.alta)} />
              <Fila t="Profe" v={profe?.nombre ?? "—"} />
              <Fila t="Rutina" v={rutina?.nombre ?? "Sin rutina"} />
            </dl>
          </Tarjeta>
          <div className="space-y-4">
            <Tarjeta>
              <div className="flex items-start gap-2.5">
                <Target size={18} className="mt-0.5 text-pg-lima" />
                <div>
                  <div className="text-xs font-semibold text-pg-gris">Objetivo</div>
                  <div className="text-sm">{s.objetivo || "—"}</div>
                </div>
              </div>
            </Tarjeta>
            <Tarjeta className={s.salud ? "border-red-500/30" : ""}>
              <div className="flex items-start gap-2.5">
                <HeartPulse size={18} className={cx("mt-0.5", s.salud ? "text-red-300" : "text-pg-gris")} />
                <div>
                  <div className="text-xs font-semibold text-pg-gris">Salud y lesiones</div>
                  <div className="text-sm">{s.salud || "Sin indicaciones"}</div>
                </div>
              </div>
            </Tarjeta>
            {s.notas && (
              <Tarjeta>
                <div className="text-xs font-semibold text-pg-gris">Notas</div>
                <div className="mt-1 whitespace-pre-line text-sm">{s.notas}</div>
              </Tarjeta>
            )}
            {esReal() && !s.baja && <AccesoApp nombre={s.nombre} socioId={s.id} tel={s.tel} gimnasio={d.ajustes.gimnasio} />}
            {admin && (
              <Boton tipo={s.baja ? "linea" : "peligro"} className="w-full" onClick={darBaja}>
                {s.baja ? <UserCheck size={16} /> : <UserX size={16} />} {s.baja ? "Reactivar socio" : "Dar de baja"}
              </Boton>
            )}
          </div>
        </div>
      )}

      {tab === "pagos" && (
        <Tarjeta>
          <Seccion accion={!s.baja && <Boton chico onClick={() => setCobrar(true)}><Plus size={15} /> Registrar pago</Boton>}>Historial de pagos</Seccion>
          {pagos.length ? (
            <div className="divide-y divide-pg-line">
              {pagos.map((p) => (
                <div key={p.id} className="flex items-center gap-3 py-2.5 text-sm">
                  <div className="w-16 text-pg-gris">{fechaNum(p.fecha)}</div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold capitalize">{nombreMes(p.periodo)} {p.periodo.slice(0, 4)}</div>
                    <div className="truncate text-xs text-pg-gris">{p.medio}{p.recargo ? ` · recargo ${p.recargo} %` : ""} · {d.profes.find((x) => x.id === p.por)?.corto}</div>
                  </div>
                  <div className="font-bold">{pesos(p.monto)}</div>
                  <button
                    onClick={() => {
                      if (!confirm("¿Borrar este pago?")) return;
                      cambiar((x) => {
                        x.pagos = x.pagos.filter((y) => y.id !== p.id);
                      });
                      toast("Pago borrado");
                    }}
                    className="grid h-8 w-8 place-items-center rounded-lg text-pg-gris hover:bg-white/5 hover:text-red-300"
                    title="Borrar"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <Vacio>Todavía no tiene pagos.</Vacio>
          )}
        </Tarjeta>
      )}

      {tab === "asistencia" && <AsistenciaSocio d={d} socioId={s.id} />}

      {tab === "rutina" && (
        <div className="space-y-4">
          {rutina ? (
            <Tarjeta>
              <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Etiqueta color={rutina.tipo === "personalizada" ? "lima" : "vio"}>{rutina.tipo === "personalizada" ? "Personalizada" : "General"}</Etiqueta>
                    <Etiqueta color="gris">{rutina.nivel}</Etiqueta>
                    {rutina.vence && <Etiqueta color={rutina.vence < sumarDias(hoy(), 10) ? "ambar" : "gris"}>Vence {fechaNum(rutina.vence)}</Etiqueta>}
                  </div>
                  <h3 className="mt-2 font-pgt text-2xl uppercase tracking-wide">{rutina.nombre}</h3>
                  <p className="text-sm text-pg-gris">{rutina.objetivo}</p>
                </div>
                <div className="flex flex-wrap gap-2 [&_button]:whitespace-nowrap">
                  {rutina.tipo === "general" && (
                    <Boton
                      tipo="linea"
                      chico
                      onClick={() => {
                        const id = uid("rp");
                        cambiar((x) => {
                          x.rutinas.push({ ...structuredClone(rutina), id, tipo: "personalizada", socioId: s.id, baseId: rutina.id, nombre: `${rutina.nombre} · ${s.nombre}`, creada: hoy(), autor: profeId, vence: sumarDias(hoy(), 60) });
                          x.asignaciones = x.asignaciones.filter((a) => a.socioId !== s.id);
                          x.asignaciones.push({ socioId: s.id, rutinaId: id, desde: hoy() });
                        });
                        ir("rutinas/" + id);
                      }}
                    >
                      <Copy size={15} /> Personalizar
                    </Boton>
                  )}
                  <Boton tipo="linea" chico onClick={() => ir("rutinas/" + rutina.id)}>
                    <Pencil size={15} /> Editar
                  </Boton>
                  <Boton tipo="linea" chico onClick={() => setCambiarRutina(true)}>
                    Cambiar
                  </Boton>
                  <Boton tipo="linea" chico onClick={() => setRutinaIA(true)}>
                    <Sparkles size={15} className="text-pg-lima" /> Con IA
                  </Boton>
                  <Boton tipo="linea" chico onClick={() => setRutinaFoto(true)}>
                    <Camera size={15} className="text-pg-vio2" /> Desde foto
                  </Boton>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {rutina.dias.map((dia, i) => (
                  <div key={i} className="rounded-xl bg-pg-card2 p-3">
                    <div className="mb-2 text-sm font-bold text-pg-lima">{dia.nombre}</div>
                    {dia.items.map((it, j) => {
                      const ej = d.ejercicios.find((x) => x.id === it.ejercicioId);
                      return (
                        <div key={j} className="flex justify-between gap-2 border-t border-pg-line py-1.5 text-[13px] first:border-0">
                          <span className="truncate">{ej?.nombre}</span>
                          <span className="shrink-0 text-pg-gris">{it.series} × {it.reps}{it.carga ? ` · ${it.carga}` : ""}</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </Tarjeta>
          ) : (
            <Vacio icono={<ClipboardList className="text-pg-vio2" />}>
              Todavía no tiene rutina.
              <div className="flex flex-wrap justify-center gap-2">
                <Boton chico onClick={() => setCambiarRutina(true)}>Asignar rutina</Boton>
                <Boton chico tipo="linea" onClick={() => setRutinaIA(true)}><Sparkles size={15} className="text-pg-lima" /> Armar con IA</Boton>
                <Boton chico tipo="linea" onClick={() => setRutinaFoto(true)}><Camera size={15} className="text-pg-vio2" /> Desde foto</Boton>
              </div>
            </Vacio>
          )}
          <Tarjeta>
            <Seccion>Lo que entrenó</Seccion>
            {(() => {
              const regs = d.registros.filter((r) => r.socioId === s.id).sort((a, b) => (a.fecha < b.fecha ? 1 : -1)).slice(0, 8);
              if (!regs.length) return <p className="py-3 text-center text-sm text-pg-gris">Cuando entrene con la app, acá ves cada sesión con sus pesos.</p>;
              return (
                <div className="divide-y divide-pg-line">
                  {regs.map((r) => {
                    const rt = d.rutinas.find((x) => x.id === r.rutinaId);
                    const vol = r.series.reduce((t, x) => t + x.kg * x.reps, 0);
                    return (
                      <div key={r.id} className="flex items-center gap-3 py-2.5 text-sm">
                        <CalendarDays size={16} className="text-pg-vio2" />
                        <span className="flex-1 first-letter:uppercase">{fechaLarga(r.fecha)} · {rt?.dias[r.dia]?.nombre}</span>
                        <span className="text-pg-gris">{r.series.length} series · {vol.toLocaleString("es-AR")} kg</span>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </Tarjeta>
        </div>
      )}

      <ModalRutinaFoto d={d} abierto={rutinaFoto} cerrar={() => setRutinaFoto(false)} socioId={s.id} profeId={profeId} abrir={(id) => ir("rutinas/" + id)} />
      <ModalRutinaIA d={d} abierto={rutinaIA} cerrar={() => setRutinaIA(false)} socioId={s.id} profeId={profeId} abrir={(id) => ir("rutinas/" + id)} />

      {tab === "alimentacion" && <AlimentacionSocio d={d} socioId={s.id} ir={ir} profeId={profeId} />}

      {tab === "evaluaciones" && (
        <div className="space-y-4">
          <MetaSocio d={d} socioId={s.id} />
          <div className="flex justify-end">
            <Boton onClick={() => setEvaluar(true)}>
              <Plus size={17} /> Nueva evaluación
            </Boton>
          </div>
          {evals.length ? (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                <Tarjeta>
                  <Seccion accion={<span className="text-xs text-pg-gris">{(evals[evals.length - 1].peso - evals[0].peso).toFixed(1)} kg desde el inicio</span>}>Peso</Seccion>
                  <Linea datos={evals.map((x) => ({ etiqueta: fechaCorta(x.fecha), valor: x.peso }))} />
                </Tarjeta>
                <Tarjeta>
                  <Seccion>Cintura (cm)</Seccion>
                  <Linea datos={evals.filter((x) => x.cintura).map((x) => ({ etiqueta: fechaCorta(x.fecha), valor: x.cintura! }))} color="#c59bff" />
                </Tarjeta>
              </div>
              <Tarjeta className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="text-xs text-pg-gris">
                    <tr>
                      {["Fecha", "Peso", "% grasa", "Cintura", "Cadera", "Brazo", "Muslo", ""].map((h) => (
                        <th key={h} className="pb-2 font-semibold">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[...evals].reverse().map((x) => (
                      <tr key={x.id} className="border-t border-pg-line">
                        <td className="py-2">{fechaNum(x.fecha)}</td>
                        <td className="font-bold">{x.peso} kg</td>
                        <td>{x.grasa ?? "—"}</td>
                        <td>{x.cintura ?? "—"}</td>
                        <td>{x.cadera ?? "—"}</td>
                        <td>{x.brazo ?? "—"}</td>
                        <td>{x.muslo ?? "—"}</td>
                        <td className="max-w-[160px] truncate text-xs text-pg-gris">{x.nota}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Tarjeta>
            </>
          ) : (
            <Vacio>Sin evaluaciones todavía. Cargá la primera para ver su evolución.</Vacio>
          )}
        </div>
      )}

      <ModalCobro d={d} socio={s} abierto={cobrar} cerrar={() => setCobrar(false)} profeId={profeId} />
      <ModalSocio d={d} socio={s} abierto={editar} cerrar={() => setEditar(false)} />
      <ModalEvaluacion abierto={evaluar} cerrar={() => setEvaluar(false)} socioId={s.id} ultima={evals[evals.length - 1]} />
      <Modal abierto={cambiarRutina} cerrar={() => setCambiarRutina(false)} titulo="Asignar rutina">
        <div className="space-y-2">
          {d.rutinas
            .filter((r) => r.tipo === "general" || r.socioId === s.id)
            .map((r) => (
              <button
                key={r.id}
                onClick={() => {
                  cambiar((x) => {
                    x.asignaciones = x.asignaciones.filter((a) => a.socioId !== s.id);
                    x.asignaciones.push({ socioId: s.id, rutinaId: r.id, desde: hoy() });
                  });
                  setCambiarRutina(false);
                  toast("Rutina asignada ✓");
                }}
                className={cx("flex w-full items-center gap-3 rounded-xl border p-3 text-left", rutina?.id === r.id ? "border-pg-lima bg-pg-lima/10" : "border-pg-line bg-pg-card2 hover:border-pg-vio")}
              >
                <ClipboardList size={18} className="text-pg-vio2" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{r.nombre}</div>
                  <div className="text-xs text-pg-gris">{r.nivel} · {r.dias.length} días · {r.objetivo}</div>
                </div>
                <Etiqueta color={r.tipo === "personalizada" ? "lima" : "vio"}>{r.tipo === "personalizada" ? "Suya" : "General"}</Etiqueta>
              </button>
            ))}
        </div>
      </Modal>
    </div>
  );
}

const Fila = ({ t, v }: { t: string; v: string }) => (
  <div>
    <dt className="text-xs text-pg-gris">{t}</dt>
    <dd className="truncate font-semibold">{v}</dd>
  </div>
);

function AsistenciaSocio({ d, socioId }: { d: PropsVista["d"]; socioId: string }) {
  const fechas = useMemo(() => new Set(d.ingresos.filter((i) => i.socioId === socioId).map((i) => i.fecha)), [d.ingresos, socioId]);
  const H = hoy();
  // Últimas 12 semanas, de lunes a sábado
  const lunesActual = sumarDias(H, -(diaSemana(H) - 1));
  const semanas = Array.from({ length: 12 }, (_, w) => sumarDias(lunesActual, -(11 - w) * 7));
  const total = Array.from(fechas).filter((f) => f >= semanas[0]).length;
  return (
    <Tarjeta>
      <Seccion accion={<span className="text-xs text-pg-gris">{total} ingresos en 12 semanas</span>}>Asistencia</Seccion>
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        <div className="flex flex-col gap-1.5 pt-5 text-[10px] text-pg-gris">
          {["L", "M", "M", "J", "V", "S"].map((x, i) => (
            <span key={i} className="grid h-5 place-items-center">{x}</span>
          ))}
        </div>
        {semanas.map((l) => (
          <div key={l} className="flex flex-col gap-1.5">
            <span className="h-4 text-center text-[9px] text-pg-gris">{Number(l.slice(8, 10)) <= 7 ? nombreMes(l.slice(0, 7), true) : ""}</span>
            {Array.from({ length: 6 }, (_, k) => {
              const f = sumarDias(l, k);
              const vino = fechas.has(f);
              return <span key={k} title={fechaNum(f)} className={cx("h-5 w-5 rounded-md", f > H ? "bg-transparent" : vino ? "bg-pg-lima" : "bg-white/[.06]", f === H && "ring-1 ring-white")} />;
            })}
          </div>
        ))}
      </div>
    </Tarjeta>
  );
}

function ModalEvaluacion({ abierto, cerrar, socioId, ultima }: { abierto: boolean; cerrar: () => void; socioId: string; ultima?: Evaluacion }) {
  const [f, setF] = useState<Record<string, string>>({});
  const n = (k: string) => (f[k] ? Number(f[k].replace(",", ".")) : null);
  const guardar = () => {
    const peso = n("peso");
    if (!peso) return;
    cambiar((x) => {
      x.evaluaciones.push({ id: uid("ev"), socioId, fecha: f.fecha || hoy(), peso, grasa: n("grasa"), cintura: n("cintura"), cadera: n("cadera"), brazo: n("brazo"), muslo: n("muslo"), nota: f.nota ?? "" });
    });
    toast("Evaluación guardada ✓");
    setF({});
    cerrar();
  };
  const campos: [string, string, number | null | undefined][] = [
    ["peso", "Peso (kg)", ultima?.peso],
    ["grasa", "% grasa", ultima?.grasa],
    ["cintura", "Cintura (cm)", ultima?.cintura],
    ["cadera", "Cadera (cm)", ultima?.cadera],
    ["brazo", "Brazo (cm)", ultima?.brazo],
    ["muslo", "Muslo (cm)", ultima?.muslo],
  ];
  return (
    <Modal abierto={abierto} cerrar={cerrar} titulo="Nueva evaluación">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Campo label="Fecha">
            <Entrada type="date" value={f.fecha ?? hoy()} onChange={(e) => setF({ ...f, fecha: e.target.value })} />
          </Campo>
        </div>
        {campos.map(([k, t, ant]) => (
          <Campo key={k} label={t + (ant ? ` · antes ${ant}` : "")}>
            <Entrada inputMode="decimal" value={f[k] ?? ""} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
          </Campo>
        ))}
        <div className="col-span-2">
          <Campo label="Observaciones">
            <Area value={f.nota ?? ""} onChange={(e) => setF({ ...f, nota: e.target.value })} />
          </Campo>
        </div>
      </div>
      <Boton className="mt-4 h-12 w-full" onClick={guardar} disabled={!f.peso}>
        Guardar evaluación
      </Boton>
    </Modal>
  );
}

// Clave para que el socio entre a la app con su DNI. Se genera al azar y se le manda por WhatsApp.
function AccesoApp({ nombre, socioId, tel, gimnasio }: { nombre: string; socioId: string; tel: string; gimnasio: string }) {
  const accesos = useAccesos();
  const tiene = accesos.includes(`socio:${socioId}`);
  const [nueva, setNueva] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);
  const crear = async () => {
    if (tiene && !confirm(`¿Darle una clave nueva a ${nombre}? La anterior deja de funcionar.`)) return;
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    setOcupado(true);
    const err = await ponerClave(`socio:${socioId}`, pin);
    setOcupado(false);
    if (err) toast(err);
    else setNueva(pin);
  };
  const quitar = async () => {
    if (!confirm(`¿Quitarle el acceso a la app a ${nombre}?`)) return;
    const err = await ponerClave(`socio:${socioId}`, null);
    if (err) toast(err);
    else setNueva(null);
  };
  const link = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
  const mensaje = nueva ? `¡Hola ${nombre}! Ya podés usar la app de ${gimnasio} para ver tu rutina, reservar clases y consultar tu cuota: ${link}\nEntrás con tu DNI y esta clave: ${nueva}` : "";
  return (
    <Tarjeta>
      <div className="flex items-center gap-3">
        <span className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-xl", tiene ? "bg-pg-lima/15 text-pg-lima" : "bg-white/5 text-pg-gris")}>
          <KeyRound size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-bold">Acceso a la app</div>
          <div className="text-xs text-pg-gris">{tiene ? "Tiene clave para entrar con su DNI" : "Todavía no tiene clave"}</div>
        </div>
        <Boton chico tipo={tiene ? "linea" : "lima"} onClick={crear} disabled={ocupado}>
          {tiene ? "Clave nueva" : "Crear clave"}
        </Boton>
      </div>
      {nueva && (
        <div className="mt-4 rounded-xl bg-pg-card2 p-3 text-center">
          <div className="text-xs text-pg-gris">Clave de {nombre}</div>
          <div className="font-pgt text-4xl tracking-[.3em] text-pg-lima">{nueva}</div>
          <div className="mt-1 text-xs text-pg-gris">Anotala o mandásela ahora: después no se puede volver a ver.</div>
          {tel && (
            <Boton className="mt-3 w-full" href={linkWhatsapp(tel, mensaje)}>
              Mandar por WhatsApp
            </Boton>
          )}
        </div>
      )}
      {tiene && !nueva && (
        <button onClick={quitar} className="mt-3 text-xs text-pg-gris hover:text-red-300">
          Quitar acceso
        </button>
      )}
    </Tarjeta>
  );
}

function AlimentacionSocio({ d, socioId, ir, profeId }: { d: PropsVista["d"]; socioId: string; ir: PropsVista["ir"]; profeId: string }) {
  const [elegir, setElegir] = useState(false);
  const plan = nutricionDe(d, socioId);
  const generales = d.nutricion.filter((n) => n.tipo === "general");
  const poner = (id: string | null) =>
    cambiar((x) => {
      const so = x.socios.find((y) => y.id === socioId)!;
      if (id) so.nutricionId = id;
      else delete so.nutricionId;
    });
  return (
    <div className="space-y-4">
      {plan ? (
        <Tarjeta>
          <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Etiqueta color={plan.tipo === "personalizado" ? "lima" : "vio"}>{plan.tipo === "personalizado" ? "Personalizado" : "General"}</Etiqueta>
                {plan.vence && <Etiqueta color={plan.vence < sumarDias(hoy(), 10) ? "ambar" : "gris"}>Vence {fechaNum(plan.vence)}</Etiqueta>}
              </div>
              <h3 className="mt-2 font-pgt text-2xl uppercase tracking-wide">{plan.nombre}</h3>
              <p className="text-sm text-pg-gris">{plan.objetivo}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {plan.tipo === "general" && (
                <Boton tipo="linea" chico onClick={() => ir("nutricion/" + personalizar(d, plan, socioId, profeId))}>
                  <Copy size={15} /> Personalizar
                </Boton>
              )}
              <Boton tipo="linea" chico onClick={() => ir("nutricion/" + plan.id)}>
                <Pencil size={15} /> Editar
              </Boton>
              <Boton tipo="linea" chico onClick={() => setElegir(true)}>
                Cambiar
              </Boton>
            </div>
          </div>
          <PlanVista p={plan} />
        </Tarjeta>
      ) : (
        <Vacio icono={<Apple className="text-pg-lima" />}>
          Todavía no tiene plan de alimentación.
          <Boton chico onClick={() => setElegir(true)}>Asignar plan</Boton>
        </Vacio>
      )}
      <Modal abierto={elegir} cerrar={() => setElegir(false)} titulo="Plan de alimentación">
        <div className="space-y-2">
          {generales.map((n) => (
            <button key={n.id} onClick={() => { poner(n.id); setElegir(false); toast("Plan asignado"); }} className={cx("flex w-full items-center gap-3 rounded-xl border p-3 text-left", plan?.id === n.id ? "border-pg-lima bg-pg-lima/10" : "border-pg-line bg-pg-card2 hover:border-pg-vio/60")}>
              <Apple size={18} className="text-pg-lima" />
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold">{n.nombre}</div>
                <div className="truncate text-xs text-pg-gris">{n.objetivo}{n.calorias ? ` · ${n.calorias} kcal` : ""}</div>
              </div>
            </button>
          ))}
          {!generales.length && <p className="py-3 text-center text-sm text-pg-gris">Primero creá un plan general en Alimentación.</p>}
          {plan && (
            <Boton tipo="fantasma" className="w-full" onClick={() => { poner(null); setElegir(false); }}>
              Quitar plan
            </Boton>
          )}
        </div>
      </Modal>
    </div>
  );
}

function MetaSocio({ d, socioId }: { d: PropsVista["d"]; socioId: string }) {
  const s = d.socios.find((x) => x.id === socioId)!;
  const [abierto, setAbierto] = useState(false);
  const evals = d.evaluaciones.filter((e) => e.socioId === socioId).sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  const ult = evals[evals.length - 1];
  const actualDe = (m: Meta["medida"]) => (ult ? (m === "peso" ? ult.peso : m === "cintura" ? ult.cintura : ult.grasa) : undefined) ?? 0;
  const [f, setF] = useState<{ medida: Meta["medida"]; desde: string; objetivo: string; fecha: string }>({ medida: "peso", desde: "", objetivo: "", fecha: "" });
  const pm = progresoMeta(d, s);
  const abrir = () => {
    const m = s.meta?.medida ?? "peso";
    setF({ medida: m, desde: String(s.meta?.desde ?? actualDe(m) ?? ""), objetivo: s.meta ? String(s.meta.objetivo) : "", fecha: s.meta?.fecha ?? "" });
    setAbierto(true);
  };
  const n = (v: string) => Number(v.replace(",", "."));
  return (
    <Tarjeta>
      <Seccion accion={<Boton chico tipo="linea" onClick={abrir}><Flag size={15} /> {s.meta ? "Editar meta" : "Poner meta"}</Boton>}>Meta</Seccion>
      {s.meta && pm ? (
        <div>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm">
              {pm.nombre}: de <b>{s.meta.desde} {pm.unidad}</b> a <b className="text-pg-lima">{s.meta.objetivo} {pm.unidad}</b>
              {s.meta.fecha && <span className="text-pg-gris"> · para el {fechaNum(s.meta.fecha)}</span>}
            </span>
            <span className="font-pgt text-2xl text-pg-lima">{Math.round(pm.avance * 100)}%</span>
          </div>
          <Progreso valor={pm.avance * 100} />
          <p className="mt-2 text-xs text-pg-gris">
            Hoy: {pm.actual} {pm.unidad}. {pm.avance >= 1 ? "¡Meta cumplida! 🎉" : `Faltan ${Math.abs(pm.falta)} ${pm.unidad}.`} El avance se actualiza con cada evaluación.
          </p>
        </div>
      ) : (
        <p className="text-sm text-pg-gris">Poné una meta (peso, cintura o % de grasa) y el socio ve su avance en la app con cada evaluación.</p>
      )}
      <Modal abierto={abierto} cerrar={() => setAbierto(false)} titulo="Meta del socio">
        <div className="space-y-3">
          <Campo label="Qué medir">
            <Lista value={f.medida} onChange={(e) => { const m = e.target.value as Meta["medida"]; setF({ ...f, medida: m, desde: String(actualDe(m) || f.desde) }); }}>
              <option value="peso">Peso (kg)</option>
              <option value="cintura">Cintura (cm)</option>
              <option value="grasa">% de grasa</option>
            </Lista>
          </Campo>
          <div className="grid grid-cols-2 gap-3">
            <Campo label="Desde">
              <Entrada inputMode="decimal" value={f.desde} onChange={(e) => setF({ ...f, desde: e.target.value })} />
            </Campo>
            <Campo label="Objetivo">
              <Entrada inputMode="decimal" value={f.objetivo} onChange={(e) => setF({ ...f, objetivo: e.target.value })} />
            </Campo>
          </div>
          <Campo label="Para cuándo (opcional)">
            <Entrada type="date" value={f.fecha} onChange={(e) => setF({ ...f, fecha: e.target.value })} />
          </Campo>
          <div className="flex gap-2">
            {s.meta && (
              <Boton tipo="peligro" onClick={() => { cambiar((x) => void delete x.socios.find((y) => y.id === socioId)!.meta); setAbierto(false); }}>
                <Trash2 size={16} />
              </Boton>
            )}
            <Boton
              className="flex-1"
              onClick={() => {
                if (!f.desde || !f.objetivo || isNaN(n(f.desde)) || isNaN(n(f.objetivo))) return toast("Completá desde y objetivo");
                cambiar((x) => void (x.socios.find((y) => y.id === socioId)!.meta = { medida: f.medida, desde: n(f.desde), objetivo: n(f.objetivo), fecha: f.fecha || undefined }));
                setAbierto(false);
                toast("Meta guardada");
              }}
            >
              Guardar meta
            </Boton>
          </div>
        </div>
      </Modal>
    </Tarjeta>
  );
}
