"use client";
import { useEffect, useState } from "react";
import type { Datos, Socio } from "@/lib/gym/tipos";
import { cambiar, uid } from "@/lib/gym/store";
import { hoy, pesos } from "@/lib/gym/fechas";
import { Area, Boton, Campo, Entrada, Lista, Modal, toast } from "../ui";

const VACIO: Omit<Socio, "id"> = { nombre: "", apellido: "", dni: "", tel: "", email: "", nacimiento: "", alta: "", planId: "", objetivo: "", notas: "", salud: "" };

export default function ModalSocio({ d, socio, abierto, cerrar, creado }: { d: Datos; socio?: Socio | null; abierto: boolean; cerrar: () => void; creado?: (id: string) => void }) {
  const [f, setF] = useState<Omit<Socio, "id">>(VACIO);
  const [error, setError] = useState("");
  useEffect(() => {
    if (abierto) {
      setF(socio ? { ...socio } : { ...VACIO, alta: hoy(), planId: d.planes.find((p) => p.activo)?.id ?? "" });
      setError("");
    }
  }, [abierto, socio, d.planes]);
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));

  const guardar = () => {
    if (!f.nombre.trim() || !f.apellido.trim()) return setError("Falta el nombre y apellido.");
    const dni = f.dni.replace(/\D/g, "");
    if (dni.length < 7) return setError("Revisá el DNI (sin puntos).");
    if (d.socios.some((s) => s.dni === dni && s.id !== socio?.id)) return setError("Ya hay un socio con ese DNI.");
    const plan = d.planes.find((p) => p.id === f.planId);
    const datos = { ...f, dni, nombre: f.nombre.trim(), apellido: f.apellido.trim(), profeId: f.profeId || plan?.profeId };
    if (socio) {
      cambiar((x) => {
        const i = x.socios.findIndex((s) => s.id === socio.id);
        x.socios[i] = { ...x.socios[i], ...datos };
      });
      toast("Cambios guardados");
    } else {
      const id = uid("s");
      cambiar((x) => {
        x.socios.push({ ...datos, id });
      });
      toast("Socio dado de alta ✓");
      creado?.(id);
    }
    cerrar();
  };

  return (
    <Modal abierto={abierto} cerrar={cerrar} titulo={socio ? "Editar socio" : "Nuevo socio"}>
      <div className="grid grid-cols-2 gap-3">
        <Campo label="Nombre">
          <Entrada value={f.nombre} onChange={(e) => set("nombre", e.target.value)} autoFocus />
        </Campo>
        <Campo label="Apellido">
          <Entrada value={f.apellido} onChange={(e) => set("apellido", e.target.value)} />
        </Campo>
        <Campo label="DNI">
          <Entrada inputMode="numeric" value={f.dni} onChange={(e) => set("dni", e.target.value)} />
        </Campo>
        <Campo label="WhatsApp">
          <Entrada inputMode="tel" placeholder="343 4123456" value={f.tel} onChange={(e) => set("tel", e.target.value)} />
        </Campo>
        <Campo label="Fecha de nacimiento">
          <Entrada type="date" value={f.nacimiento} onChange={(e) => set("nacimiento", e.target.value)} />
        </Campo>
        <Campo label="Fecha de alta">
          <Entrada type="date" value={f.alta} onChange={(e) => set("alta", e.target.value)} />
        </Campo>
        <div className="col-span-2">
          <Campo label="Email (opcional)">
            <Entrada type="email" value={f.email} onChange={(e) => set("email", e.target.value)} />
          </Campo>
        </div>
        <div className="col-span-2">
          <Campo label="Plan">
            <Lista value={f.planId} onChange={(e) => set("planId", e.target.value)}>
              {d.planes.filter((p) => p.activo || p.id === f.planId).map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nombre} · {pesos(p.precio)}
                </option>
              ))}
            </Lista>
          </Campo>
        </div>
        <div className="col-span-2">
          <Campo label="Profe a cargo">
            <Lista value={f.profeId ?? ""} onChange={(e) => set("profeId", e.target.value || undefined)}>
              <option value="">La del plan</option>
              {d.profes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nombre}
                </option>
              ))}
            </Lista>
          </Campo>
        </div>
        <div className="col-span-2">
          <Campo label="Objetivo">
            <Entrada placeholder="Ej.: tonificar, bajar de peso, fuerza" value={f.objetivo} onChange={(e) => set("objetivo", e.target.value)} />
          </Campo>
        </div>
        <div className="col-span-2">
          <Campo label="Salud y lesiones">
            <Area placeholder="Lesiones, operaciones o indicaciones médicas" value={f.salud} onChange={(e) => set("salud", e.target.value)} />
          </Campo>
        </div>
        <div className="col-span-2">
          <Campo label="Notas internas">
            <Area value={f.notas} onChange={(e) => set("notas", e.target.value)} />
          </Campo>
        </div>
      </div>
      {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
      <Boton className="mt-4 h-12 w-full" onClick={guardar}>
        {socio ? "Guardar cambios" : "Dar de alta"}
      </Boton>
    </Modal>
  );
}
