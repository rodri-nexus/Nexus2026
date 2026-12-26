"use client";
import { useState } from "react";
import { Megaphone, Pin, Plus, Trash2 } from "lucide-react";
import type { PropsVista } from "../Admin";
import { cambiar, uid } from "@/lib/gym/store";
import { hoy, fechaNum } from "@/lib/gym/fechas";
import { Area, Boton, Campo, Entrada, Etiqueta, Modal, Tarjeta, Titulo, Vacio, toast } from "../ui";

export default function Avisos({ d }: PropsVista) {
  const [nuevo, setNuevo] = useState(false);
  const [f, setF] = useState({ titulo: "", texto: "", fijado: false });
  const lista = [...d.avisos].sort((a, b) => Number(b.fijado) - Number(a.fijado) || (a.fecha < b.fecha ? 1 : -1));
  return (
    <div>
      <Titulo sub="Lo que publiques acá les aparece a los socios en su app." accion={<Boton onClick={() => setNuevo(true)}><Plus size={17} /> <span className="hidden sm:inline">Nuevo aviso</span></Boton>}>
        Avisos
      </Titulo>
      {lista.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {lista.map((a) => (
            <Tarjeta key={a.id} className={a.fijado ? "border-pg-lima/40" : ""}>
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-pg-vio/20 text-pg-vio2">
                  <Megaphone size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold">{a.titulo}</h3>
                    {a.fijado && <Etiqueta color="lima"><Pin size={10} /> Fijado</Etiqueta>}
                  </div>
                  <p className="mt-1 whitespace-pre-line text-sm text-pg-gris">{a.texto}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-pg-gris">
                    {fechaNum(a.fecha)}
                    <button onClick={() => cambiar((x) => void (x.avisos.find((y) => y.id === a.id)!.fijado = !a.fijado))} className="font-semibold text-pg-vio2">
                      {a.fijado ? "Desfijar" : "Fijar"}
                    </button>
                    <button onClick={() => confirm("¿Borrar el aviso?") && cambiar((x) => void (x.avisos = x.avisos.filter((y) => y.id !== a.id)))} className="ml-auto hover:text-red-300">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </Tarjeta>
          ))}
        </div>
      ) : (
        <Vacio>No hay avisos publicados.</Vacio>
      )}
      <Modal abierto={nuevo} cerrar={() => setNuevo(false)} titulo="Nuevo aviso">
        <div className="space-y-3">
          <Campo label="Título">
            <Entrada value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} placeholder="Ej.: Cambio de horario" />
          </Campo>
          <Campo label="Mensaje">
            <Area value={f.texto} onChange={(e) => setF({ ...f, texto: e.target.value })} className="min-h-[120px]" />
          </Campo>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={f.fijado} onChange={(e) => setF({ ...f, fijado: e.target.checked })} className="h-4 w-4 accent-[#a6f01e]" /> Fijarlo arriba
          </label>
          <Boton
            className="h-12 w-full"
            disabled={!f.titulo.trim() || !f.texto.trim()}
            onClick={() => {
              cambiar((x) => void x.avisos.push({ id: uid("a"), fecha: hoy(), ...f }));
              setF({ titulo: "", texto: "", fijado: false });
              setNuevo(false);
              toast("Aviso publicado ✓");
            }}
          >
            Publicar
          </Boton>
        </div>
      </Modal>
    </div>
  );
}
