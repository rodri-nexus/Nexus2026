"use client";
import { useMemo, useState } from "react";
import { Plus, MessageCircle, Banknote, Landmark, Smartphone, Send } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Medio, Socio } from "@/lib/gym/tipos";
import { estadoCuota, nombreCompleto, planDe, mensajeRecordatorio, linkWhatsapp, ingresosDelMes } from "@/lib/gym/store";
import { hoy, nombreMes, periodoActual, sumarMeses, pesos, fechaNum, periodoDe } from "@/lib/gym/fechas";
import { Avatar, Boton, Buscador, Dato, EtiquetaCuota, Pildoras, Tarjeta, Titulo, Vacio, cx } from "../ui";
import ModalCobro from "./ModalCobro";

type Tab = "cobrar" | "pagos";
const ICONO: Record<Medio, JSX.Element> = { Efectivo: <Banknote size={15} />, Transferencia: <Landmark size={15} />, "Mercado Pago": <Smartphone size={15} /> };

export default function Cobros({ d, ir, profeId }: PropsVista) {
  const [tab, setTab] = useState<Tab>("cobrar");
  const [cobrar, setCobrar] = useState<Socio | null | undefined>(undefined);
  const [q, setQ] = useState("");
  const [mes, setMes] = useState(periodoActual());
  const [filtro, setFiltro] = useState<"todos" | "pendiente" | "recargo" | "vencido">("todos");
  const P = periodoActual();
  const dia = Number(hoy().slice(8, 10));

  const deben = useMemo(
    () =>
      d.socios
        .filter((s) => !s.baja)
        .map((s) => ({ s, e: estadoCuota(d, s) }))
        .filter((x) => x.e.tipo !== "al-dia")
        .sort((a, b) => b.e.adeudados.length - a.e.adeudados.length || b.e.aCobrar - a.e.aCobrar),
    [d],
  );
  const pagosMes = useMemo(() => d.pagos.filter((p) => periodoDe(p.fecha) === mes).sort((a, b) => (a.fecha < b.fecha ? 1 : -1)), [d.pagos, mes]);
  const porMedio = (m: Medio) => pagosMes.filter((p) => p.medio === m).reduce((t, p) => t + p.monto, 0);
  const activos = d.socios.filter((s) => !s.baja).length;
  const pagaron = new Set(d.pagos.filter((p) => p.periodo === P).map((p) => p.socioId)).size;
  const recargos = pagosMes.reduce((t, p) => t + (p.recargo ? p.monto - p.monto / (1 + p.recargo / 100) : 0), 0);

  const t = q.toLowerCase();
  const lista = deben.filter((x) => (filtro === "todos" || x.e.tipo === filtro) && (!t || nombreCompleto(x.s).toLowerCase().includes(t)));
  const conTel = lista.filter((x) => x.s.tel);

  return (
    <div>
      <Titulo
        sub={dia <= d.ajustes.diaLimite ? `La cuota se paga del 1 al ${d.ajustes.diaLimite}. Faltan ${d.ajustes.diaLimite - dia} días.` : `Desde el ${d.ajustes.recargo1.desde}: +${d.ajustes.recargo1.pct} % · desde el ${d.ajustes.recargo2.desde}: +${d.ajustes.recargo2.pct} %`}
        accion={
          <Boton onClick={() => setCobrar(null)}>
            <Plus size={17} /> <span className="hidden sm:inline">Registrar pago</span>
          </Boton>
        }
      >
        Cobros
      </Titulo>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Dato titulo={`Cobrado en ${nombreMes(P)}`} valor={pesos(ingresosDelMes(d, P))} color="text-pg-lima" detalle={`${pagaron} de ${activos} socios pagaron`} />
        <Dato titulo="Por cobrar" valor={pesos(deben.reduce((t, x) => t + x.e.aCobrar, 0))} color="text-amber-300" detalle={`${deben.length} socios`} />
        <Dato titulo="Con recargo o vencidos" valor={deben.filter((x) => x.e.tipo !== "pendiente").length} detalle="socios" />
        <Dato titulo="Cobrado por recargos" valor={pesos(recargos)} detalle={`en ${nombreMes(mes)}`} />
      </div>

      <div className="mb-4 mt-5">
        <Pildoras
          valor={tab}
          cambiar={setTab}
          opciones={[
            { id: "cobrar", texto: `Por cobrar ${deben.length}` },
            { id: "pagos", texto: "Pagos recibidos" },
          ]}
        />
      </div>

      {tab === "cobrar" ? (
        <>
          <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_auto]">
            <Buscador valor={q} cambiar={setQ} placeholder="Buscar socio" />
            <div className="flex gap-1.5 overflow-x-auto">
              {(["todos", "pendiente", "recargo", "vencido"] as const).map((f) => (
                <button key={f} onClick={() => setFiltro(f)} className={cx("h-11 shrink-0 rounded-xl border px-3 text-xs font-semibold", filtro === f ? "border-pg-vio bg-pg-vio/15 text-white" : "border-pg-line bg-pg-card text-pg-gris")}>
                  {f === "todos" ? "Todos" : f === "pendiente" ? "En término" : f === "recargo" ? "Con recargo" : "Vencidos"}
                </button>
              ))}
            </div>
          </div>
          {conTel.length > 1 && (
            <Tarjeta className="mb-3 flex flex-wrap items-center gap-3 border-pg-vio/40 bg-pg-vio/10">
              <Send size={18} className="text-pg-vio2" />
              <p className="flex-1 text-sm">Mandá los recordatorios uno por uno desde la lista: cada botón abre WhatsApp con el mensaje y el monto ya escritos.</p>
            </Tarjeta>
          )}
          {lista.length ? (
            <div className="overflow-hidden rounded-2xl border border-pg-line bg-pg-card">
              {lista.map(({ s, e }) => (
                <div key={s.id} className="flex items-center gap-3 border-b border-pg-line px-4 py-3 last:border-0">
                  <button onClick={() => ir("socio/" + s.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                    <Avatar nombre={nombreCompleto(s)} tam={38} />
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold">{nombreCompleto(s)}</div>
                      <div className="truncate text-xs text-pg-gris">
                        {planDe(d, s)?.nombre} · {e.adeudados.map((p) => nombreMes(p, true)).join(", ")}
                      </div>
                    </div>
                  </button>
                  <div className="hidden text-right sm:block">
                    <div className="text-sm font-bold">{pesos(e.aCobrar)}</div>
                    <EtiquetaCuota e={e} />
                  </div>
                  <a href={linkWhatsapp(s.tel, mensajeRecordatorio(d, s, e))} target="_blank" rel="noopener" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#25d366]/15 text-[#25d366]" title="Recordatorio">
                    <MessageCircle size={18} />
                  </a>
                  <Boton chico onClick={() => setCobrar(s)} className="h-10">
                    <span className="sm:hidden">{pesos(e.aCobrar)}</span>
                    <span className="hidden sm:inline">Cobrar</span>
                  </Boton>
                </div>
              ))}
            </div>
          ) : (
            <Vacio>Nadie debe con ese filtro 🎉</Vacio>
          )}
        </>
      ) : (
        <>
          <div className="mb-3 flex items-center gap-2">
            <Boton tipo="linea" chico onClick={() => setMes(sumarMeses(mes, -1))}>←</Boton>
            <div className="flex-1 text-center font-pgt text-xl uppercase tracking-wide">{nombreMes(mes)} {mes.slice(0, 4)}</div>
            <Boton tipo="linea" chico onClick={() => setMes(sumarMeses(mes, 1))} disabled={mes >= P}>→</Boton>
          </div>
          <div className="mb-3 grid grid-cols-3 gap-2">
            {(["Efectivo", "Transferencia", "Mercado Pago"] as Medio[]).map((m) => (
              <Tarjeta key={m} className="p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-pg-gris">{ICONO[m]} {m}</div>
                <div className="mt-1 font-pgt text-lg tracking-wide">{pesos(porMedio(m))}</div>
              </Tarjeta>
            ))}
          </div>
          {pagosMes.length ? (
            <div className="overflow-hidden rounded-2xl border border-pg-line bg-pg-card">
              {pagosMes.map((p) => {
                const s = d.socios.find((x) => x.id === p.socioId);
                return (
                  <button key={p.id} onClick={() => s && ir("socio/" + s.id)} className="flex w-full items-center gap-3 border-b border-pg-line px-4 py-2.5 text-left text-sm last:border-0 hover:bg-white/[.03]">
                    <span className="w-14 text-xs text-pg-gris">{fechaNum(p.fecha).slice(0, 5)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{s ? nombreCompleto(s) : "—"}</span>
                      <span className="block truncate text-xs capitalize text-pg-gris">
                        {nombreMes(p.periodo)}
                        {p.recargo ? ` · +${p.recargo} %` : ""}
                      </span>
                    </span>
                    <span className="hidden items-center gap-1 text-xs text-pg-gris sm:flex">{ICONO[p.medio]} {p.medio}</span>
                    <span className="font-bold">{pesos(p.monto)}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <Vacio>No hay pagos en este mes.</Vacio>
          )}
        </>
      )}

      <ModalCobro d={d} socio={cobrar ?? undefined} abierto={cobrar !== undefined} cerrar={() => setCobrar(undefined)} profeId={profeId} />
    </div>
  );
}
