"use client";
import { useState } from "react";
import { Plus, PlayCircle, Trash2 } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Ejercicio, GrupoMuscular } from "@/lib/gym/tipos";
import { cambiar, uid } from "@/lib/gym/store";
import { Area, Boton, Buscador, Campo, Entrada, Lista, Modal, Pildoras, Tarjeta, Titulo, toast } from "../ui";

const GRUPOS: GrupoMuscular[] = ["Piernas", "Glúteos", "Espalda", "Pecho", "Hombros", "Brazos", "Core", "Cardio"];
export const linkVideo = (e: Ejercicio) => e.video || `https://www.youtube.com/results?search_query=${encodeURIComponent("cómo hacer " + e.nombre)}`;

export default function Ejercicios({ d }: PropsVista) {
  const [q, setQ] = useState("");
  const [grupo, setGrupo] = useState<string>("todos");
  const [edit, setEdit] = useState<Ejercicio | null>(null);
  const lista = d.ejercicios.filter((e) => (grupo === "todos" || e.grupo === grupo) && (!q || e.nombre.toLowerCase().includes(q.toLowerCase())));
  const usos = (id: string) => d.rutinas.filter((r) => r.dias.some((x) => x.items.some((i) => i.ejercicioId === id))).length;

  return (
    <div>
      <Titulo sub={`${d.ejercicios.length} ejercicios. Sumá el link a tu propio video para que el socio vea cómo se hace.`} accion={<Boton onClick={() => setEdit({ id: "", nombre: "", grupo: "Piernas", equipo: "", indicaciones: "", video: "" })}><Plus size={17} /> <span className="hidden sm:inline">Nuevo</span></Boton>}>
        Ejercicios
      </Titulo>
      <div className="mb-3">
        <Buscador valor={q} cambiar={setQ} placeholder="Buscar ejercicio" />
      </div>
      <div className="mb-4">
        <Pildoras valor={grupo} cambiar={setGrupo} opciones={[{ id: "todos", texto: "Todos" }, ...GRUPOS.map((g) => ({ id: g, texto: g }))]} />
      </div>
      <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
        {lista.map((e) => (
          <Tarjeta key={e.id} onClick={() => setEdit(e)} className="p-3.5">
            <div className="flex items-start gap-3">
              <a href={linkVideo(e)} target="_blank" rel="noopener" onClick={(x) => x.stopPropagation()} className={"grid h-11 w-11 shrink-0 place-items-center rounded-xl " + (e.video ? "bg-pg-lima/15 text-pg-lima" : "bg-white/5 text-pg-gris")} title={e.video ? "Ver video" : "Buscar video en YouTube"}>
                <PlayCircle size={22} />
              </a>
              <div className="min-w-0 flex-1">
                <div className="truncate font-bold">{e.nombre}</div>
                <div className="text-xs text-pg-vio2">{e.grupo} · <span className="text-pg-gris">{e.equipo}</span></div>
                <p className="mt-1 line-clamp-2 text-xs text-pg-gris">{e.indicaciones}</p>
              </div>
            </div>
            <div className="mt-2 text-right text-[10px] text-pg-gris">En {usos(e.id)} rutinas</div>
          </Tarjeta>
        ))}
      </div>
      <ModalEjercicio e={edit} cerrar={() => setEdit(null)} usado={edit ? usos(edit.id) : 0} />
    </div>
  );
}

function ModalEjercicio({ e, cerrar, usado }: { e: Ejercicio | null; cerrar: () => void; usado: number }) {
  const [f, setF] = useState<Ejercicio | null>(null);
  if (e && (!f || f.id !== e.id || (e.id === "" && f.id !== ""))) setF(e);
  if (!e && f) setF(null);
  if (!f) return null;
  const guardar = () => {
    if (!f.nombre.trim()) return;
    cambiar((x) => {
      if (f.id) x.ejercicios = x.ejercicios.map((y) => (y.id === f.id ? f : y));
      else x.ejercicios.push({ ...f, id: uid("e") });
    });
    toast("Ejercicio guardado ✓");
    cerrar();
  };
  return (
    <Modal abierto={!!e} cerrar={cerrar} titulo={f.id ? "Editar ejercicio" : "Nuevo ejercicio"}>
      <div className="space-y-3">
        <Campo label="Nombre">
          <Entrada value={f.nombre} onChange={(x) => setF({ ...f, nombre: x.target.value })} />
        </Campo>
        <div className="grid grid-cols-2 gap-3">
          <Campo label="Grupo muscular">
            <Lista value={f.grupo} onChange={(x) => setF({ ...f, grupo: x.target.value as GrupoMuscular })}>
              {GRUPOS.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </Lista>
          </Campo>
          <Campo label="Equipo">
            <Entrada value={f.equipo} onChange={(x) => setF({ ...f, equipo: x.target.value })} placeholder="Ej.: mancuernas" />
          </Campo>
        </div>
        <Campo label="Cómo se hace">
          <Area value={f.indicaciones} onChange={(x) => setF({ ...f, indicaciones: x.target.value })} />
        </Campo>
        <Campo label="Link al video (Instagram, YouTube, Drive)">
          <Entrada value={f.video} onChange={(x) => setF({ ...f, video: x.target.value })} placeholder="https://…" />
        </Campo>
      </div>
      <div className="mt-4 flex gap-2">
        {f.id && (
          <Boton
            tipo="peligro"
            onClick={() => {
              if (usado && !confirm(`Está en ${usado} rutinas y se va a quitar de todas. ¿Borrar igual?`)) return;
              cambiar((x) => {
                x.ejercicios = x.ejercicios.filter((y) => y.id !== f.id);
                x.rutinas.forEach((r) => r.dias.forEach((di) => (di.items = di.items.filter((i) => i.ejercicioId !== f.id))));
              });
              cerrar();
            }}
          >
            <Trash2 size={16} />
          </Boton>
        )}
        <Boton className="flex-1" onClick={guardar}>Guardar</Boton>
      </div>
    </Modal>
  );
}
