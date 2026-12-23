"use client";
import { useEffect, useMemo, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import type { Datos, Medio, Socio } from "@/lib/gym/tipos";
import { estadoCuota, nombreCompleto, planDe, registrarPago, linkWhatsapp } from "@/lib/gym/store";
import { hoy, nombreMes, periodoActual, sumarMeses, pesos } from "@/lib/gym/fechas";
import { Avatar, Boton, Buscador, Campo, Entrada, EtiquetaCuota, Lista, Modal, cx, toast } from "../ui";

export default function ModalCobro({ d, socio, abierto, cerrar, profeId }: { d: Datos; socio?: Socio | null; abierto: boolean; cerrar: () => void; profeId: string }) {
  const [elegido, setElegido] = useState<Socio | null>(socio ?? null);
  const [q, setQ] = useState("");
  const [periodos, setPeriodos] = useState<string[]>([]);
  const [planId, setPlanId] = useState("");
  const [medio, setMedio] = useState<Medio>("Efectivo");
  const [fecha, setFecha] = useState(hoy());
  const [monto, setMonto] = useState(0);
  const [hecho, setHecho] = useState<{ total: number; periodos: string[] } | null>(null);

  useEffect(() => {
    if (!abierto) return;
    setElegido(socio ?? null);
    setQ("");
    setHecho(null);
    setFecha(hoy());
    setMedio("Efectivo");
  }, [abierto, socio]);

  const e = elegido ? estadoCuota(d, elegido, fecha) : null;
  useEffect(() => {
    if (!elegido || !e) return;
    setPlanId(elegido.planId);
    setPeriodos(e.adeudados.length ? e.adeudados : [sumarMeses(e.ultimo ?? periodoActual(), 1)]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elegido?.id, fecha]);

  const plan = d.planes.find((p) => p.id === planId);
  const recargoDe = (per: string) => {
    if (!e) return 0;
    if (per < fecha.slice(0, 7)) return d.ajustes.recargo2.pct;
    if (per > fecha.slice(0, 7)) return 0;
    const dia = Number(fecha.slice(8, 10));
    return dia >= d.ajustes.recargo2.desde ? d.ajustes.recargo2.pct : dia >= d.ajustes.recargo1.desde ? d.ajustes.recargo1.pct : 0;
  };
  const calculado = useMemo(() => periodos.reduce((t, per) => t + Math.round(((plan?.precio ?? 0) * (1 + recargoDe(per) / 100)) / 100) * 100, 0), [periodos, plan, fecha]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => setMonto(calculado), [calculado]);

  const opcionesPeriodo = useMemo(() => {
    if (!e) return [];
    const set = new Set([...e.adeudados, sumarMeses(e.ultimo ?? periodoActual(), 1), sumarMeses(e.ultimo ?? periodoActual(), 2)]);
    return Array.from(set).sort();
  }, [e]);

  const resultados = q.trim().length > 0 ? d.socios.filter((s) => !s.baja && (nombreCompleto(s) + " " + s.dni).toLowerCase().includes(q.toLowerCase())).slice(0, 6) : [];

  const confirmar = () => {
    if (!elegido || !plan || !periodos.length) return;
    const porPeriodo = periodos.map((per) => Math.round((plan.precio * (1 + recargoDe(per) / 100)) / 100) * 100);
    const factor = calculado ? monto / calculado : 1;
    periodos.forEach((per, i) => registrarPago({ socioId: elegido.id, fecha, periodo: per, concepto: plan.nombre, monto: Math.round(porPeriodo[i] * factor), recargo: recargoDe(per), medio, por: profeId }));
    setHecho({ total: monto, periodos });
    toast("Pago registrado ✓");
  };

  return (
    <Modal abierto={abierto} cerrar={cerrar} titulo={hecho ? "Listo" : "Registrar pago"}>
      {hecho && elegido ? (
        <div className="py-4 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-pg-lima text-black">
            <Check size={32} strokeWidth={3} />
          </div>
          <p className="mt-4 font-pgt text-3xl tracking-wide">{pesos(hecho.total)}</p>
          <p className="mt-1 text-sm text-pg-gris">
            {elegido.nombre} · {hecho.periodos.map((p) => nombreMes(p)).join(", ")} · {medio}
          </p>
          <div className="mt-6 grid gap-2">
            <Boton tipo="vio" href={linkWhatsapp(elegido.tel, `¡Hola ${elegido.nombre}! 💜 Registramos tu pago de ${pesos(hecho.total)} (${hecho.periodos.map((p) => nombreMes(p)).join(", ")}). ¡Gracias por entrenar en ${d.ajustes.gimnasio}!`)}>
              <MessageCircle size={17} /> Mandarle el comprobante por WhatsApp
            </Boton>
            <Boton tipo="linea" onClick={cerrar}>
              Cerrar
            </Boton>
          </div>
        </div>
      ) : !elegido ? (
        <div className="space-y-3">
          <Buscador valor={q} cambiar={setQ} placeholder="Buscá por nombre o DNI" />
          <div className="space-y-1.5">
            {resultados.map((s) => (
              <button key={s.id} onClick={() => setElegido(s)} className="flex w-full items-center gap-3 rounded-xl border border-pg-line bg-pg-card2 p-2.5 text-left hover:border-pg-vio">
                <Avatar nombre={nombreCompleto(s)} tam={36} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{nombreCompleto(s)}</div>
                  <div className="text-xs text-pg-gris">DNI {s.dni}</div>
                </div>
                <EtiquetaCuota e={estadoCuota(d, s)} />
              </button>
            ))}
            {q && !resultados.length && <p className="py-4 text-center text-sm text-pg-gris">Sin resultados</p>}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-2xl bg-pg-card2 p-3">
            <Avatar nombre={nombreCompleto(elegido)} tam={42} />
            <div className="min-w-0 flex-1">
              <div className="truncate font-bold">{nombreCompleto(elegido)}</div>
              <div className="truncate text-xs text-pg-gris">{planDe(d, elegido)?.nombre}</div>
            </div>
            {e && <EtiquetaCuota e={e} />}
          </div>
          {!socio && (
            <button className="-mt-2 text-xs text-pg-vio2" onClick={() => setElegido(null)}>
              Cambiar socio
            </button>
          )}
          <Campo label="Plan">
            <Lista value={planId} onChange={(x) => setPlanId(x.target.value)}>
              {d.planes.filter((p) => p.activo || p.id === planId).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nombre} · {pesos(p.precio)}
                </option>
              ))}
            </Lista>
          </Campo>
          <div>
            <span className="mb-1.5 block text-xs font-semibold text-pg-gris">Meses que paga</span>
            <div className="flex flex-wrap gap-1.5">
              {opcionesPeriodo.map((per) => {
                const on = periodos.includes(per);
                const r = recargoDe(per);
                return (
                  <button key={per} onClick={() => setPeriodos(on ? periodos.filter((x) => x !== per) : [...periodos, per].sort())} className={cx("rounded-xl border px-3 py-2 text-left text-xs font-semibold capitalize transition", on ? "border-pg-lima bg-pg-lima/10 text-white" : "border-pg-line bg-pg-card2 text-pg-gris")}>
                    {nombreMes(per)} {per.slice(0, 4)}
                    {r > 0 && <span className="ml-1 text-amber-300">+{r}%</span>}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Campo label="Medio de pago">
              <Lista value={medio} onChange={(x) => setMedio(x.target.value as Medio)}>
                <option>Efectivo</option>
                <option>Transferencia</option>
                <option>Mercado Pago</option>
              </Lista>
            </Campo>
            <Campo label="Fecha">
              <Entrada type="date" value={fecha} onChange={(x) => setFecha(x.target.value)} />
            </Campo>
          </div>
          <Campo label={calculado !== monto ? `Monto (calculado ${pesos(calculado)})` : "Monto"}>
            <Entrada type="number" inputMode="numeric" value={monto || ""} onChange={(x) => setMonto(Number(x.target.value))} className="h-14 font-pgt text-2xl tracking-wide" />
          </Campo>
          <Boton className="h-12 w-full" onClick={confirmar} disabled={!periodos.length || !monto}>
            <Check size={18} /> Registrar {pesos(monto)}
          </Boton>
        </div>
      )}
    </Modal>
  );
}
