"use client";
import { useMemo, useState } from "react";
import { Users, Wallet, AlertTriangle, ScanLine, MessageCircle, ChevronRight, Cake, UserPlus, ShoppingBag } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Socio } from "@/lib/gym/tipos";
import { estadoCuota, nombreCompleto, mensajeRecordatorio, linkWhatsapp, diasSinVenir, planDe, ingresosDelMes } from "@/lib/gym/store";
import { hoy, fechaLarga, periodoActual, sumarMeses, nombreMes, pesos, pesosCorto, diaSemana, periodoDe, deTexto } from "@/lib/gym/fechas";
import { Avatar, Barras, Boton, Dato, Dona, Etiqueta, EtiquetaCuota, Progreso, Seccion, Tarjeta } from "../ui";
import ModalCobro from "./ModalCobro";

export default function Inicio({ d, ir, profeId, admin }: PropsVista) {
  const yo = d.profes.find((p) => p.id === profeId)!;
  const H = hoy();
  const P = periodoActual();
  const [cobrar, setCobrar] = useState<Socio | null>(null);

  const x = useMemo(() => {
    const activos = d.socios.filter((s) => !s.baja);
    const estados = activos.map((s) => ({ s, e: estadoCuota(d, s) }));
    const deben = estados.filter((t) => t.e.tipo !== "al-dia").sort((a, b) => b.e.aCobrar - a.e.aCobrar);
    const riesgo = activos.map((s) => ({ s, dias: diasSinVenir(d, s) })).filter((t) => t.dias >= d.ajustes.diasRiesgo).sort((a, b) => b.dias - a.dias);
    const altas = activos.filter((s) => periodoDe(s.alta) === P).length;
    const cobrado = ingresosDelMes(d, P);
    const cobradoAnt = ingresosDelMes(d, sumarMeses(P, -1));
    const diaMes = Number(H.slice(8, 10));
    // Comparación justa: lo cobrado el mes pasado hasta el mismo día
    const antMismoDia = d.pagos.filter((p) => periodoDe(p.fecha) === sumarMeses(P, -1) && Number(p.fecha.slice(8, 10)) <= diaMes).reduce((t, p) => t + p.monto, 0);
    const hoyIngresos = d.ingresos.filter((i) => i.fecha === H).sort((a, b) => (a.hora < b.hora ? 1 : -1));
    const meses = Array.from({ length: 6 }, (_, i) => sumarMeses(P, i - 5)).map((p) => ({ etiqueta: nombreMes(p, true), valor: ingresosDelMes(d, p) }));
    const grupos = ["Asistencia personalizada", "Resistencia grupal", "Pase libre", "Otros"].map((g) => ({ g, n: activos.filter((s) => planDe(d, s)?.grupo === g).length }));
    const clasesHoy = d.clases.filter((c) => c.dia === diaSemana(H)).sort((a, b) => (a.hora < b.hora ? -1 : 1)).map((c) => ({ c, n: Math.min(c.cupo, d.reservas.filter((r) => r.claseId === c.id && r.fecha === H).length) }));
    const cumple = activos
      .map((s) => {
        const n = deTexto(s.nacimiento);
        const este = new Date(deTexto(H).getFullYear(), n.getMonth(), n.getDate());
        const dias = Math.round((este.getTime() - deTexto(H).getTime()) / 864e5);
        return { s, dias };
      })
      .filter((t) => t.dias >= 0 && t.dias <= 7)
      .sort((a, b) => a.dias - b.dias);
    return { activos, deben, riesgo, altas, cobrado, cobradoAnt, antMismoDia, hoyIngresos, meses, grupos, clasesHoy, cumple, aCobrar: deben.reduce((t, x) => t + x.e.aCobrar, 0) };
  }, [d, H, P]);

  const hora = new Date().getHours();
  const saludo = hora < 13 ? "Buen día" : hora < 20 ? "Buenas tardes" : "Buenas noches";
  const variacion = x.antMismoDia ? Math.round(((x.cobrado - x.antMismoDia) / x.antMismoDia) * 100) : 0;
  const COL = ["#9d3cff", "#a6f01e", "#38bdf8", "#f472b6"];

  const nuevos = d.pedidos.filter((p) => p.estado === "nuevo").length;
  return (
    <div>
      <div className="mb-5">
        <p className="text-sm text-pg-gris first-letter:uppercase">{fechaLarga(H)}</p>
        <h1 className="font-pgt text-[32px] uppercase leading-tight tracking-wide md:text-[40px]">
          {saludo}, <span className="text-pg-lima">{yo.corto}</span> 👋
        </h1>
      </div>

      {nuevos > 0 && (
        <button onClick={() => ir("tienda")} className="mb-4 flex w-full items-center gap-3 rounded-2xl border border-pg-vio/50 bg-pg-vio/10 p-3.5 text-left">
          <ShoppingBag size={20} className="text-pg-vio2" />
          <span className="flex-1 text-sm">
            <b>{nuevos} {nuevos === 1 ? "pedido nuevo" : "pedidos nuevos"}</b> en la tienda para preparar
          </span>
          <ChevronRight size={17} />
        </button>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Dato titulo="Socios activos" valor={x.activos.length} detalle={<span className="text-pg-lima">+{x.altas} altas este mes</span>} icono={<Users size={16} />} />
        {admin ? (
          <Dato titulo={`Cobrado en ${nombreMes(P)}`} valor={pesosCorto(x.cobrado)} detalle={x.antMismoDia ? <span className={variacion >= 0 ? "text-pg-lima" : "text-red-300"}>{variacion >= 0 ? "+" : ""}{variacion}% vs. mismo día del mes pasado</span> : undefined} icono={<Wallet size={16} />} color="text-pg-lima" />
        ) : (
          <Dato titulo="Clases hoy" valor={x.clasesHoy.length} detalle={`${x.clasesHoy.reduce((t, c) => t + c.n, 0)} reservas`} icono={<Wallet size={16} />} />
        )}
        <Dato titulo="Cuotas sin pagar" valor={x.deben.length} detalle={admin ? `${pesos(x.aCobrar)} por cobrar` : "socios"} icono={<AlertTriangle size={16} />} color="text-amber-300" />
        <Dato titulo="Ingresaron hoy" valor={x.hoyIngresos.length} detalle={`${x.riesgo.length} hace +${d.ajustes.diasRiesgo} días que no vienen`} icono={<ScanLine size={16} />} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {admin && (
            <Tarjeta>
              <Seccion accion={<button onClick={() => ir("cobros")} className="flex items-center text-xs font-semibold text-pg-gris hover:text-white">Ver todos <ChevronRight size={14} /></button>}>Para cobrar</Seccion>
              <div className="divide-y divide-pg-line">
                {x.deben.slice(0, 6).map(({ s, e }) => (
                  <div key={s.id} className="flex items-center gap-3 py-2.5">
                    <button onClick={() => ir("socio/" + s.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                      <Avatar nombre={nombreCompleto(s)} tam={36} />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold">{nombreCompleto(s)}</div>
                        <div className="text-xs text-pg-gris">{pesos(e.aCobrar)}</div>
                      </div>
                    </button>
                    <span className="hidden sm:inline"><EtiquetaCuota e={e} /></span>
                    <a href={linkWhatsapp(s.tel, mensajeRecordatorio(d, s, e))} target="_blank" rel="noopener" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#25d366]/15 text-[#25d366]" title="Recordatorio por WhatsApp">
                      <MessageCircle size={17} />
                    </a>
                    <Boton chico onClick={() => setCobrar(s)}>Cobrar</Boton>
                  </div>
                ))}
                {!x.deben.length && <p className="py-6 text-center text-sm text-pg-gris">Todos al día 🎉</p>}
              </div>
            </Tarjeta>
          )}

          {admin && (
            <Tarjeta>
              <Seccion accion={<button onClick={() => ir("reportes")} className="flex items-center text-xs font-semibold text-pg-gris hover:text-white">Reportes <ChevronRight size={14} /></button>}>Cobrado por mes</Seccion>
              <Barras datos={x.meses} formato={pesosCorto} />
            </Tarjeta>
          )}

          <Tarjeta>
            <Seccion accion={<button onClick={() => ir("clases")} className="flex items-center text-xs font-semibold text-pg-gris hover:text-white">Semana <ChevronRight size={14} /></button>}>Clases de hoy</Seccion>
            {x.clasesHoy.length ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {x.clasesHoy.map(({ c, n }) => {
                  const p = d.profes.find((y) => y.id === c.profeId)!;
                  return (
                    <div key={c.id} className="flex items-center gap-3 rounded-xl bg-pg-card2 p-2.5">
                      <div className="w-12 text-center font-pgt text-lg leading-none text-pg-lima">{c.hora}</div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-bold">{c.nombre}</div>
                        <div className="mb-1 text-[11px] text-pg-gris">
                          {p.corto} · {n}/{c.cupo}
                        </div>
                        <Progreso valor={(n / c.cupo) * 100} color={n >= c.cupo ? "bg-red-400" : n / c.cupo > 0.75 ? "bg-amber-300" : "bg-pg-vio"} />
                      </div>
                      <Avatar nombre={p.nombre} foto={p.foto} tam={30} />
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="py-4 text-center text-sm text-pg-gris">Hoy no hay clases.</p>
            )}
          </Tarjeta>
        </div>

        <div className="space-y-5">
          <Tarjeta>
            <Seccion>Socios por plan</Seccion>
            <div className="flex items-center gap-4">
              <Dona partes={x.grupos.map((g, i) => ({ valor: g.n, color: COL[i] }))} tam={110} centro={<div><div className="font-pgt text-2xl leading-none">{x.activos.length}</div><div className="text-[10px] text-pg-gris">activos</div></div>} />
              <div className="flex-1 space-y-1.5">
                {x.grupos.map((g, i) => (
                  <div key={g.g} className="flex items-center gap-2 text-xs">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: COL[i] }} />
                    <span className="flex-1 text-pg-gris">{g.g}</span>
                    <b>{g.n}</b>
                  </div>
                ))}
              </div>
            </div>
          </Tarjeta>

          <Tarjeta>
            <Seccion accion={<span className="text-[11px] text-pg-gris">+{d.ajustes.diasRiesgo} días sin venir</span>}>Para recuperar</Seccion>
            <div className="space-y-2">
              {x.riesgo.slice(0, 5).map(({ s, dias }) => (
                <div key={s.id} className="flex items-center gap-2.5">
                  <button onClick={() => ir("socio/" + s.id)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                    <Avatar nombre={nombreCompleto(s)} tam={32} />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{nombreCompleto(s)}</div>
                      <div className="text-[11px] text-pg-gris">Hace {dias} días</div>
                    </div>
                  </button>
                  <a href={linkWhatsapp(s.tel, `¡Hola ${s.nombre}! 💜 Te extrañamos en ${d.ajustes.gimnasio}. ¿Todo bien? Cuando quieras volver, te esperamos con tu rutina lista 💪`)} target="_blank" rel="noopener" className="grid h-8 w-8 place-items-center rounded-lg bg-[#25d366]/15 text-[#25d366]">
                    <MessageCircle size={15} />
                  </a>
                </div>
              ))}
              {!x.riesgo.length && <p className="py-3 text-center text-sm text-pg-gris">Nadie, ¡vienen todos! 💪</p>}
            </div>
          </Tarjeta>

          {x.cumple.length > 0 && (
            <Tarjeta>
              <Seccion>Cumpleaños de la semana</Seccion>
              <div className="space-y-2">
                {x.cumple.slice(0, 5).map(({ s, dias }) => (
                  <div key={s.id} className="flex items-center gap-2.5">
                    <Cake size={17} className="text-pink-300" />
                    <span className="flex-1 truncate text-sm">{nombreCompleto(s)}</span>
                    <Etiqueta color={dias === 0 ? "rosa" : "gris"}>{dias === 0 ? "¡Hoy!" : dias === 1 ? "Mañana" : `En ${dias} días`}</Etiqueta>
                    {dias === 0 && (
                      <a href={linkWhatsapp(s.tel, `¡Feliz cumple, ${s.nombre}! 🎂💜 Que tengas un día hermoso. Te abraza todo el equipo de ${d.ajustes.gimnasio}.`)} target="_blank" rel="noopener" className="grid h-8 w-8 place-items-center rounded-lg bg-[#25d366]/15 text-[#25d366]">
                        <MessageCircle size={15} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </Tarjeta>
          )}

          <Tarjeta>
            <Seccion accion={<button onClick={() => ir("asistencia")} className="flex items-center text-xs font-semibold text-pg-gris hover:text-white">Recepción <ChevronRight size={14} /></button>}>Últimos ingresos</Seccion>
            <div className="space-y-2">
              {x.hoyIngresos.slice(0, 6).map((i) => {
                const s = d.socios.find((y) => y.id === i.socioId);
                return s ? (
                  <div key={i.id} className="flex items-center gap-2.5 text-sm">
                    <span className="w-11 font-semibold text-pg-lima">{i.hora}</span>
                    <span className="flex-1 truncate">{nombreCompleto(s)}</span>
                  </div>
                ) : null;
              })}
              {!x.hoyIngresos.length && <p className="py-3 text-center text-sm text-pg-gris">Todavía no ingresó nadie hoy.</p>}
            </div>
          </Tarjeta>

          <Boton tipo="linea" className="w-full" onClick={() => ir("socios/nuevo")}>
            <UserPlus size={17} /> Nuevo socio
          </Boton>
        </div>
      </div>
      <ModalCobro d={d} socio={cobrar} abierto={!!cobrar} cerrar={() => setCobrar(null)} profeId={profeId} />
    </div>
  );
}
