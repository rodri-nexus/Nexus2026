"use client";
import { useEffect, useMemo, useState } from "react";
import { UserPlus, FileSpreadsheet, ChevronRight, Camera } from "lucide-react";
import type { PropsVista } from "../Admin";
import { estadoCuota, nombreCompleto, planDe, diasSinVenir } from "@/lib/gym/store";
import { Avatar, Boton, Buscador, EtiquetaCuota, Etiqueta, Lista, Pildoras, Titulo, Vacio } from "../ui";
import ModalSocio from "./ModalSocio";
import ModalImportar from "./ModalImportar";
import ModalFotos from "./ModalFotos";

type Filtro = "activos" | "al-dia" | "deben" | "riesgo" | "bajas";

export default function Socios({ d, ir, param, admin }: PropsVista) {
  const [q, setQ] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("activos");
  const [plan, setPlan] = useState("");
  const [nuevo, setNuevo] = useState(false);
  const [importar, setImportar] = useState(false);
  const [fotos, setFotos] = useState(false);
  const [cuantos, setCuantos] = useState(40);
  useEffect(() => {
    if (param === "nuevo") setNuevo(true);
  }, [param]);

  const filas = useMemo(
    () =>
      d.socios
        .map((s) => ({ s, e: estadoCuota(d, s), dias: diasSinVenir(d, s), plan: planDe(d, s) }))
        .sort((a, b) => nombreCompleto(a.s).localeCompare(nombreCompleto(b.s))),
    [d],
  );
  const cuenta = (f: Filtro) => filas.filter((x) => pasa(x, f)).length;
  function pasa(x: (typeof filas)[number], f: Filtro) {
    if (f === "bajas") return !!x.s.baja;
    if (x.s.baja) return false;
    if (f === "al-dia") return x.e.tipo === "al-dia";
    if (f === "deben") return x.e.tipo !== "al-dia";
    if (f === "riesgo") return x.dias >= d.ajustes.diasRiesgo;
    return true;
  }
  const t = q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const lista = filas.filter((x) => pasa(x, filtro) && (!plan || x.s.planId === plan) && (!t || (nombreCompleto(x.s) + " " + x.s.dni).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(t)));

  return (
    <div>
      <Titulo
        sub={`${cuenta("activos")} activos · ${cuenta("bajas")} de baja`}
        accion={
          <div className="flex gap-2">
            {admin && (
              <Boton tipo="linea" onClick={() => setImportar(true)} className="hidden sm:inline-flex">
                <FileSpreadsheet size={17} /> Importar Excel
              </Boton>
            )}
            {admin && (
              <Boton tipo="linea" onClick={() => setFotos(true)}>
                <Camera size={17} /> <span className="hidden sm:inline">Desde fotos</span>
              </Boton>
            )}
            <Boton onClick={() => setNuevo(true)}>
              <UserPlus size={17} /> <span className="hidden sm:inline">Nuevo socio</span>
            </Boton>
          </div>
        }
      >
        Socios
      </Titulo>

      <div className="mb-3 grid gap-2 sm:grid-cols-[1fr_260px]">
        <Buscador valor={q} cambiar={(v) => (setQ(v), setCuantos(40))} placeholder="Buscá por nombre, apellido o DNI" />
        <Lista value={plan} onChange={(e) => setPlan(e.target.value)}>
          <option value="">Todos los planes</option>
          {d.planes.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nombre}
            </option>
          ))}
        </Lista>
      </div>
      <div className="mb-4">
        <Pildoras
          valor={filtro}
          cambiar={(v) => (setFiltro(v), setCuantos(40))}
          opciones={[
            { id: "activos", texto: `Activos ${cuenta("activos")}` },
            { id: "al-dia", texto: `Al día ${cuenta("al-dia")}` },
            { id: "deben", texto: `Deben ${cuenta("deben")}` },
            { id: "riesgo", texto: `Sin venir ${cuenta("riesgo")}` },
            { id: "bajas", texto: `Bajas ${cuenta("bajas")}` },
          ]}
        />
      </div>

      {lista.length ? (
        <div className="overflow-hidden rounded-2xl border border-pg-line bg-pg-card">
          <div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,1.6fr)_110px_120px_24px] gap-3 border-b border-pg-line px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-pg-gris md:grid">
            <span>Socio</span>
            <span>Plan</span>
            <span>Último ingreso</span>
            <span>Cuota</span>
            <span />
          </div>
          {lista.slice(0, cuantos).map(({ s, e, dias, plan: p }) => (
            <button key={s.id} onClick={() => ir("socio/" + s.id)} className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-pg-line px-4 py-3 text-left transition last:border-0 hover:bg-white/[.03] md:grid-cols-[minmax(0,2fr)_minmax(0,1.6fr)_110px_120px_24px]">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar nombre={nombreCompleto(s)} tam={38} />
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">{nombreCompleto(s)}</div>
                  <div className="truncate text-xs text-pg-gris md:hidden">{p?.nombre}</div>
                  <div className="hidden text-xs text-pg-gris md:block">DNI {s.dni}</div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 md:hidden">
                <EtiquetaCuota e={e} />
                {!s.baja && dias >= d.ajustes.diasRiesgo && <span className="text-[10px] text-amber-300">{dias} días sin venir</span>}
              </div>
              <span className="hidden truncate text-sm text-pg-gris md:block">{p?.nombre}</span>
              <span className="hidden text-sm md:block">{s.baja ? "—" : dias === 0 ? <span className="text-pg-lima">Hoy</span> : dias >= d.ajustes.diasRiesgo ? <Etiqueta color="ambar">Hace {dias} días</Etiqueta> : <span className="text-pg-gris">Hace {dias} días</span>}</span>
              <span className="hidden md:block">
                <EtiquetaCuota e={e} />
              </span>
              <ChevronRight size={16} className="hidden text-pg-gris md:block" />
            </button>
          ))}
          {lista.length > cuantos && (
            <button onClick={() => setCuantos(cuantos + 60)} className="w-full py-3 text-sm font-semibold text-pg-vio2 hover:bg-white/[.03]">
              Ver más ({lista.length - cuantos})
            </button>
          )}
        </div>
      ) : (
        <Vacio>No hay socios con ese filtro.</Vacio>
      )}

      <ModalSocio d={d} abierto={nuevo} cerrar={() => (setNuevo(false), param === "nuevo" && ir("socios"))} creado={(id) => setTimeout(() => ir("socio/" + id), 50)} />
      <ModalImportar d={d} abierto={importar} cerrar={() => setImportar(false)} />
      <ModalFotos d={d} abierto={fotos} cerrar={() => setFotos(false)} />
    </div>
  );
}
