"use client";
import { useMemo } from "react";
import { Download } from "lucide-react";
import type { PropsVista } from "../Admin";
import { ingresosDelMes, nombreCompleto, planDe, estadoCuota } from "@/lib/gym/store";
import { periodoActual, sumarMeses, nombreMes, pesos, pesosCorto, periodoDe, sumarDias, hoy, diaSemana, DIAS_C } from "@/lib/gym/fechas";
import { Barras, Boton, Dato, Dona, Seccion, Tarjeta, Titulo } from "../ui";

function descargar(nombre: string, filas: (string | number)[][]) {
  const csv = "\ufeff" + filas.map((f) => f.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = nombre;
  a.click();
}

export default function Reportes({ d }: PropsVista) {
  const P = periodoActual();
  const r = useMemo(() => {
    const meses = Array.from({ length: 12 }, (_, i) => sumarMeses(P, i - 11));
    const cobrado = meses.map((p) => ({ etiqueta: nombreMes(p, true), valor: ingresosDelMes(d, p) }));
    const altas = meses.slice(-6).map((p) => ({ etiqueta: nombreMes(p, true), valor: d.socios.filter((s) => periodoDe(s.alta) === p).length }));
    const bajas = meses.slice(-6).map((p) => ({ etiqueta: nombreMes(p, true), valor: d.socios.filter((s) => s.baja && periodoDe(s.baja) === p).length }));
    const ult3 = meses.slice(-3);
    const pagos3 = d.pagos.filter((p) => ult3.includes(periodoDe(p.fecha)));
    const medios = (["Efectivo", "Transferencia", "Mercado Pago"] as const).map((m) => ({ m, v: pagos3.filter((p) => p.medio === m).reduce((t, p) => t + p.monto, 0) }));
    const activos = d.socios.filter((s) => !s.baja);
    const porPlan = d.planes.map((p) => ({ p, n: activos.filter((s) => s.planId === p.id).length })).filter((x) => x.n).sort((a, b) => b.n - a.n);
    const porProfe = d.profes.map((p) => ({ p, n: activos.filter((s) => s.profeId === p.id).length })).sort((a, b) => b.n - a.n);
    const desde = sumarDias(hoy(), -28);
    const porDia = [1, 2, 3, 4, 5, 6].map((n) => ({ etiqueta: DIAS_C[n], valor: Math.round(d.ingresos.filter((i) => i.fecha >= desde && diaSemana(i.fecha) === n).length / 4) }));
    const esperado = activos.reduce((t, s) => t + (planDe(d, s)?.precio ?? 0), 0);
    const ticket = activos.length ? esperado / activos.length : 0;
    const anual = cobrado.reduce((t, x) => t + x.valor, 0);
    return { cobrado, altas, bajas, medios, porPlan, porProfe, porDia, esperado, ticket, anual, activos };
  }, [d, P]);
  const COL = ["#a6f01e", "#9d3cff", "#38bdf8"];
  const totalMedios = r.medios.reduce((t, x) => t + x.v, 0) || 1;

  return (
    <div>
      <Titulo
        sub="Números del gimnasio para tomar decisiones."
        accion={
          <div className="flex gap-2">
            <Boton tipo="linea" chico onClick={() => descargar("socios.csv", [["Nombre", "Apellido", "DNI", "Teléfono", "Plan", "Estado", "Alta", "Baja"], ...d.socios.map((s) => [s.nombre, s.apellido, s.dni, s.tel, planDe(d, s)?.nombre ?? "", estadoCuota(d, s).texto, s.alta, s.baja ?? ""])])}>
              <Download size={15} /> Socios
            </Boton>
            <Boton tipo="linea" chico onClick={() => descargar("pagos.csv", [["Fecha", "Socio", "Mes", "Monto", "Recargo %", "Medio"], ...d.pagos.map((p) => { const s = d.socios.find((x) => x.id === p.socioId); return [p.fecha, s ? nombreCompleto(s) : "", p.periodo, p.monto, p.recargo, p.medio]; })])}>
              <Download size={15} /> Pagos
            </Boton>
          </div>
        }
      >
        Reportes
      </Titulo>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Dato titulo="Cobrado en 12 meses" valor={pesosCorto(r.anual)} color="text-pg-lima" />
        <Dato titulo="Facturación esperada / mes" valor={pesosCorto(r.esperado)} detalle="si todos pagan su plan" />
        <Dato titulo="Cuota promedio" valor={pesos(r.ticket)} />
        <Dato titulo="Bajas últimos 6 meses" valor={r.bajas.reduce((t, x) => t + x.valor, 0)} detalle={`${r.altas.reduce((t, x) => t + x.valor, 0)} altas`} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Tarjeta className="lg:col-span-2">
          <Seccion>Cobrado por mes</Seccion>
          <Barras datos={r.cobrado} formato={pesosCorto} alto={180} />
        </Tarjeta>
        <Tarjeta>
          <Seccion accion={<span className="text-xs text-pg-gris">últimos 3 meses</span>}>Medios de pago</Seccion>
          <div className="flex items-center gap-4">
            <Dona partes={r.medios.map((m, i) => ({ valor: m.v, color: COL[i] }))} tam={110} />
            <div className="flex-1 space-y-2">
              {r.medios.map((m, i) => (
                <div key={m.m} className="text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: COL[i] }} />
                    <span className="flex-1 text-pg-gris">{m.m}</span>
                    <b>{Math.round((m.v / totalMedios) * 100)}%</b>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Tarjeta>
        <Tarjeta>
          <Seccion>Altas por mes</Seccion>
          <Barras datos={r.altas} alto={130} color="#a6f01e" resaltarUltimo={false} />
        </Tarjeta>
        <Tarjeta>
          <Seccion>Bajas por mes</Seccion>
          <Barras datos={r.bajas} alto={130} color="#f87171" resaltarUltimo={false} />
        </Tarjeta>
        <Tarjeta>
          <Seccion accion={<span className="text-xs text-pg-gris">promedio</span>}>Ingresos por día</Seccion>
          <Barras datos={r.porDia} alto={130} color="#c59bff" resaltarUltimo={false} />
        </Tarjeta>
        <Tarjeta className="lg:col-span-2">
          <Seccion>Socios por plan</Seccion>
          <div className="space-y-2">
            {r.porPlan.map(({ p, n }) => (
              <div key={p.id} className="flex items-center gap-3 text-sm">
                <span className="w-32 shrink-0 truncate text-pg-gris sm:w-56">{p.nombre}</span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full bg-pg-vio" style={{ width: `${(n / r.porPlan[0].n) * 100}%` }} />
                </div>
                <b className="w-8 text-right">{n}</b>
              </div>
            ))}
          </div>
        </Tarjeta>
        <Tarjeta>
          <Seccion>Socios por profe</Seccion>
          <div className="space-y-2">
            {r.porProfe.map(({ p, n }) => (
              <div key={p.id} className="flex items-center gap-2.5 text-sm">
                <img src={p.foto} alt="" className="h-7 w-7 rounded-full object-cover" />
                <span className="flex-1">{p.corto}</span>
                <b>{n}</b>
              </div>
            ))}
          </div>
        </Tarjeta>
      </div>
    </div>
  );
}
