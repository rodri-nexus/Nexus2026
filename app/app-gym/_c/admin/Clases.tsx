"use client";
import { useState } from "react";
import { Plus, Pencil, Trash2, UserPlus, X } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Clase } from "@/lib/gym/tipos";
import { cambiar, uid, nombreCompleto, anotados } from "@/lib/gym/store";
import { hoy, diaSemana, proximoDia, fechaCorta, DIAS, DIAS_C } from "@/lib/gym/fechas";
import { Avatar, Boton, Buscador, Campo, Entrada, Lista, Modal, Progreso, Titulo, Vacio, cx, toast } from "../ui";

const COLOR: Record<Clase["color"], string> = { vio: "border-l-pg-vio", lima: "border-l-pg-lima", rosa: "border-l-pink-400", cian: "border-l-cyan-400" };

export default function Clases({ d, admin }: PropsVista) {
  const H = hoy();
  const hoyDia = Math.min(diaSemana(H), 6);
  const [dia, setDia] = useState(diaSemana(H) === 7 ? 1 : hoyDia);
  const [abierta, setAbierta] = useState<Clase | null>(null);
  const [editar, setEditar] = useState<Clase | "nueva" | null>(null);
  const fecha = proximoDia(dia);
  const delDia = d.clases.filter((c) => c.dia === dia).sort((a, b) => (a.hora < b.hora ? -1 : 1));

  return (
    <div>
      <Titulo sub="Cupos y reservas. Los socios reservan desde su app." accion={admin && <Boton onClick={() => setEditar("nueva")}><Plus size={17} /> <span className="hidden sm:inline">Nueva clase</span></Boton>}>
        Clases
      </Titulo>
      <div className="mb-4 grid grid-cols-6 gap-1.5">
        {[1, 2, 3, 4, 5, 6].map((n) => {
          const f = proximoDia(n);
          return (
            <button key={n} onClick={() => setDia(n)} className={cx("rounded-2xl border py-2.5 text-center transition", dia === n ? "border-pg-vio bg-pg-vio text-white" : "border-pg-line bg-pg-card text-pg-gris hover:text-white")}>
              <div className="text-[11px] font-bold uppercase">{DIAS_C[n]}</div>
              <div className="font-pgt text-xl leading-tight">{f.slice(8)}</div>
              {f === H && <div className="mx-auto mt-0.5 h-1 w-1 rounded-full bg-pg-lima" />}
            </button>
          );
        })}
      </div>
      <p className="mb-3 text-sm text-pg-gris first-letter:uppercase">
        {DIAS[dia === 7 ? 0 : dia]} {fechaCorta(fecha)} · {delDia.length} clases
      </p>
      {delDia.length ? (
        <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
          {delDia.map((c) => {
            const p = d.profes.find((x) => x.id === c.profeId);
            const an = anotados(d, c.id, fecha);
            const n = an.confirmadas.length;
            return (
              <button key={c.id} onClick={() => setAbierta(c)} className={cx("rounded-2xl border border-l-4 border-pg-line bg-pg-card p-3.5 text-left transition hover:border-pg-vio/60", COLOR[c.color])}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-pgt text-2xl leading-none text-white">{c.hora}</div>
                    <div className="mt-1 text-sm font-bold">{c.nombre}</div>
                    <div className="text-xs text-pg-gris">{c.duracion} min · {p?.corto}</div>
                  </div>
                  {p && <Avatar nombre={p.nombre} foto={p.foto} tam={38} />}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1">
                    <Progreso valor={(n / c.cupo) * 100} color={n >= c.cupo ? "bg-red-400" : n / c.cupo > 0.75 ? "bg-amber-300" : "bg-pg-lima"} />
                  </div>
                  <span className={cx("text-xs font-bold", n >= c.cupo ? "text-red-300" : "text-pg-gris")}>{n >= c.cupo ? (an.espera.length ? `Completa · ${an.espera.length} en espera` : "Completa") : `${n}/${c.cupo}`}</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <Vacio>No hay clases este día.</Vacio>
      )}

      {abierta && <ModalClase d={d} c={abierta} fecha={fecha} cerrar={() => setAbierta(null)} editar={admin ? () => (setEditar(abierta), setAbierta(null)) : undefined} />}
      <ModalEditar d={d} c={editar} cerrar={() => setEditar(null)} diaDef={dia} />
    </div>
  );
}

function ModalClase({ d, c, fecha, cerrar, editar }: { d: PropsVista["d"]; c: Clase; fecha: string; cerrar: () => void; editar?: () => void }) {
  const [q, setQ] = useState("");
  const { lista: todos, confirmadas, espera } = anotados(d, c.id, fecha);
  const ids = new Set(todos.map((r) => r.socioId));
  const resultados = q.trim() ? d.socios.filter((s) => !s.baja && !ids.has(s.id) && nombreCompleto(s).toLowerCase().includes(q.toLowerCase())).slice(0, 5) : [];
  const llena = confirmadas.length >= c.cupo;
  return (
    <Modal abierto cerrar={cerrar} titulo={`${c.nombre} · ${c.hora}`}>
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="capitalize text-pg-gris">{fechaCorta(fecha)} · {d.profes.find((p) => p.id === c.profeId)?.nombre}</span>
        <span className={cx("font-bold", llena ? "text-red-300" : "text-pg-lima")}>{confirmadas.length}/{c.cupo}</span>
      </div>
      {(
        <div className="mb-3">
          <Buscador valor={q} cambiar={setQ} placeholder={llena ? "Anotar en lista de espera" : "Anotar a un socio"} />
          {resultados.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                cambiar((x) => {
                  x.reservas.push({ id: uid("rv"), claseId: c.id, socioId: s.id, fecha, creado: new Date().toISOString() });
                });
                setQ("");
                toast(llena ? `${s.nombre} quedó en lista de espera` : `${s.nombre} anotada/o ✓`);
              }}
              className="mt-1.5 flex w-full items-center gap-2.5 rounded-xl bg-pg-card2 p-2 text-left text-sm hover:bg-pg-vio/20"
            >
              <UserPlus size={16} className="text-pg-lima" /> {nombreCompleto(s)}
            </button>
          ))}
        </div>
      )}
      <div className="space-y-1.5">
        {[...confirmadas, ...espera].map((r, i) => {
          const s = d.socios.find((x) => x.id === r.socioId);
          if (!s) return null;
          const enEspera = i >= c.cupo;
          return (
            <div key={r.id}>
              {i === c.cupo && <div className="mb-1.5 mt-3 text-xs font-bold uppercase tracking-wider text-amber-300">Lista de espera</div>}
              <div className={cx("flex items-center gap-2.5 rounded-xl p-2 text-sm", enEspera ? "border border-amber-400/30 bg-amber-400/5" : "bg-pg-card2")}>
                <span className="w-5 text-center text-xs text-pg-gris">{enEspera ? i - c.cupo + 1 : i + 1}</span>
                <Avatar nombre={nombreCompleto(s)} tam={30} />
                <span className="flex-1 truncate">{nombreCompleto(s)}</span>
                <button
                  onClick={() =>
                    cambiar((x) => {
                      x.reservas = x.reservas.filter((y) => y.id !== r.id);
                    })
                  }
                  className="grid h-8 w-8 place-items-center rounded-lg text-pg-gris hover:text-red-300"
                  title="Quitar"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          );
        })}
        {espera.length > 0 && <p className="pt-1 text-xs text-pg-gris">Si alguien cancela, el primero de la lista de espera pasa a tener lugar solo y lo ve en su app.</p>}
        {!todos.length && <p className="py-4 text-center text-sm text-pg-gris">Nadie anotado todavía.</p>}
      </div>
      {editar && (
        <Boton tipo="linea" className="mt-4 w-full" onClick={editar}>
          <Pencil size={16} /> Editar clase
        </Boton>
      )}
    </Modal>
  );
}

function ModalEditar({ d, c, cerrar, diaDef }: { d: PropsVista["d"]; c: Clase | "nueva" | null; cerrar: () => void; diaDef: number }) {
  const base: Clase = c && c !== "nueva" ? c : { id: "", nombre: "", dia: diaDef, hora: "18:00", duracion: 60, profeId: d.profes[0].id, cupo: 12, color: "vio" };
  const [f, setF] = useState<Clase>(base);
  const [clave, setClave] = useState<string | null>(null);
  const k = c === "nueva" ? "nueva" : c?.id ?? null;
  if (k !== clave) {
    setClave(k);
    setF(base);
  }
  const guardar = () => {
    if (!f.nombre.trim()) return;
    cambiar((x) => {
      if (f.id) x.clases = x.clases.map((y) => (y.id === f.id ? f : y));
      else x.clases.push({ ...f, id: uid("c") });
    });
    toast("Clase guardada ✓");
    cerrar();
  };
  return (
    <Modal abierto={!!c} cerrar={cerrar} titulo={f.id ? "Editar clase" : "Nueva clase"}>
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Campo label="Nombre">
            <Entrada value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} placeholder="Ej.: Spinning" />
          </Campo>
        </div>
        <Campo label="Día">
          <Lista value={f.dia} onChange={(e) => setF({ ...f, dia: Number(e.target.value) })}>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n} className="capitalize">{DIAS[n]}</option>
            ))}
          </Lista>
        </Campo>
        <Campo label="Hora">
          <Entrada type="time" value={f.hora} onChange={(e) => setF({ ...f, hora: e.target.value })} />
        </Campo>
        <Campo label="Duración (min)">
          <Entrada type="number" value={f.duracion} onChange={(e) => setF({ ...f, duracion: Number(e.target.value) })} />
        </Campo>
        <Campo label="Cupo">
          <Entrada type="number" value={f.cupo} onChange={(e) => setF({ ...f, cupo: Number(e.target.value) })} />
        </Campo>
        <Campo label="Profe">
          <Lista value={f.profeId} onChange={(e) => setF({ ...f, profeId: e.target.value })}>
            {d.profes.map((p) => (
              <option key={p.id} value={p.id}>{p.nombre}</option>
            ))}
          </Lista>
        </Campo>
        <Campo label="Color">
          <Lista value={f.color} onChange={(e) => setF({ ...f, color: e.target.value as Clase["color"] })}>
            <option value="vio">Violeta</option>
            <option value="lima">Verde</option>
            <option value="rosa">Rosa</option>
            <option value="cian">Celeste</option>
          </Lista>
        </Campo>
      </div>
      <div className="mt-4 flex gap-2">
        {f.id && (
          <Boton
            tipo="peligro"
            onClick={() => {
              if (!confirm("¿Borrar esta clase?")) return;
              cambiar((x) => {
                x.clases = x.clases.filter((y) => y.id !== f.id);
                x.reservas = x.reservas.filter((y) => y.claseId !== f.id);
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
