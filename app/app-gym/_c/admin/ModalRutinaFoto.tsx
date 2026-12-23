"use client";
import { useState } from "react";
import { Camera, ImagePlus, X, Sparkles, Loader2, Check, Plus } from "lucide-react";
import type { Datos, Ejercicio, Rutina } from "@/lib/gym/tipos";
import { cambiar, uid, leerRutinaFotos, type RutinaLeida } from "@/lib/gym/store";
import { hoy, sumarDias } from "@/lib/gym/fechas";
import { Boton, Etiqueta, Modal, toast } from "../ui";

type Foto = { id: string; partes: string[]; vista: string };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

// Las capturas largas se cortan en partes para que la IA lea bien la letra chica
function prepararFoto(archivo: File): Promise<Foto> {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1100 / img.width, 7000 / img.height);
      const w = Math.round(img.width * k);
      const h = Math.round(img.height * k);
      const alto = h / w > 2 ? Math.round(w * 1.5) : h;
      const solape = alto < h ? Math.round(alto * 0.06) : 0;
      const partes: string[] = [];
      for (let y = 0; y < h && partes.length < 10; y += alto - solape) {
        const ph = Math.min(alto, h - y);
        if (partes.length && ph < solape * 1.5) break;
        const c = document.createElement("canvas");
        c.width = w;
        c.height = ph;
        const g = c.getContext("2d")!;
        g.fillStyle = "#fff";
        g.fillRect(0, 0, w, ph);
        g.drawImage(img, 0, -y, w, h);
        partes.push(c.toDataURL("image/jpeg", 0.85));
        if (y + ph >= h) break;
      }
      const v = document.createElement("canvas");
      const kv = Math.min(1, 300 / w);
      v.width = Math.round(w * kv);
      v.height = Math.round(Math.min(h, w * 1.4) * kv);
      v.getContext("2d")!.drawImage(img, 0, 0, img.width, (v.height / kv) / k, 0, 0, v.width, v.height);
      URL.revokeObjectURL(img.src);
      ok({ id: uid("f"), partes, vista: v.toDataURL("image/jpeg", 0.7) });
    };
    img.onerror = mal;
    img.src = URL.createObjectURL(archivo);
  });
}

export default function ModalRutinaFoto({ d, abierto, cerrar, socioId, profeId, abrir }: { d: Datos; abierto: boolean; cerrar: () => void; socioId: string; profeId: string; abrir: (rutinaId: string) => void }) {
  const s = d.socios.find((x) => x.id === socioId);
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [leyendo, setLeyendo] = useState(false);
  const [res, setRes] = useState<RutinaLeida | null>(null);
  const [ejemplo, setEjemplo] = useState(false);
  const [error, setError] = useState("");

  const reiniciar = () => {
    setFotos([]);
    setRes(null);
    setError("");
    setEjemplo(false);
  };
  const salir = () => {
    reiniciar();
    cerrar();
  };

  const agregar = async (lista: FileList | null) => {
    if (!lista) return;
    const nuevas: Foto[] = [];
    for (const f of Array.from(lista).slice(0, 4 - fotos.length)) {
      try {
        nuevas.push(await prepararFoto(f));
      } catch {
        toast("No se pudo abrir una de las fotos");
      }
    }
    setFotos((v) => [...v, ...nuevas].slice(0, 4));
  };

  const partes = fotos.flatMap((f) => f.partes);
  const leer = async () => {
    if (partes.length > 12) return setError("Son demasiadas fotos juntas. Probá con menos.");
    setLeyendo(true);
    setError("");
    const r = await leerRutinaFotos(partes.map((u) => ({ tipo: "image/jpeg", datos: u.split(",")[1] })));
    setLeyendo(false);
    if (r.error || !r.rutina) return setError(r.error ?? "No se pudo leer la rutina");
    setRes(r.rutina);
    setEjemplo(!!r.ejemplo);
  };

  // Busca el ejercicio en la biblioteca por id o por nombre; si no está, se crea
  const buscar = (lista: Ejercicio[], id: string, nombre: string) => lista.find((e) => e.id === id) ?? lista.find((e) => norm(e.nombre) === norm(nombre));
  const nuevos = res ? Array.from(new Set(res.dias.flatMap((x) => x.items).filter((it) => !buscar(d.ejercicios, it.ejercicioId, it.ejercicio)).map((it) => norm(it.ejercicio)))).length : 0;

  const usar = () => {
    if (!res || !s) return;
    const id = uid("rp");
    cambiar((x) => {
      const dias = res.dias.map((dia) => ({
        nombre: dia.nombre,
        items: dia.items.map((it) => {
          let e = buscar(x.ejercicios, it.ejercicioId, it.ejercicio);
          if (!e) {
            e = { id: uid("e"), nombre: it.ejercicio, grupo: it.grupo, equipo: "", indicaciones: "", video: "" };
            x.ejercicios.push(e);
          }
          return { ejercicioId: e.id, series: it.series, reps: it.reps, descanso: it.descanso, carga: it.carga, nota: it.nota };
        }),
      }));
      const r: Rutina = { id, nombre: res.nombre, tipo: "personalizada", socioId: s.id, objetivo: "Rutina propia", nivel: res.nivel, dias, creada: hoy(), autor: profeId, vence: sumarDias(hoy(), 60), indicaciones: res.indicaciones };
      x.rutinas.push(r);
      x.asignaciones = x.asignaciones.filter((a) => a.socioId !== s.id);
      x.asignaciones.push({ socioId: s.id, rutinaId: id, desde: hoy() });
    });
    toast(`Rutina cargada para ${s.nombre} ✓`);
    salir();
    abrir(id);
  };

  return (
    <Modal abierto={abierto} cerrar={salir} titulo={`Cargar rutina desde foto${s ? ` · ${s.nombre}` : ""}`} ancho="max-w-2xl">
      {!res ? (
        <div className="space-y-3">
          <p className="text-sm text-pg-gris">Sacale una foto a la rutina o elegí la captura de la galería. Se copia tal cual (días, ejercicios, repeticiones, pesos y notas) y queda solo para este socio.</p>
          {fotos.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {fotos.map((f) => (
                <div key={f.id} className="relative aspect-[3/4] overflow-hidden rounded-xl border border-pg-line bg-white">
                  <img src={f.vista} alt="Rutina" className="h-full w-full object-cover object-top" />
                  {f.partes.length > 1 && <span className="absolute bottom-1 left-1 rounded-full bg-black/70 px-2 py-0.5 text-[10px]">captura larga</span>}
                  {!leyendo && (
                    <button onClick={() => setFotos((v) => v.filter((x) => x.id !== f.id))} className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-black/70" title="Quitar">
                      <X size={14} />
                    </button>
                  )}
                  {leyendo && <div className="pg-escaneo absolute inset-0" />}
                </div>
              ))}
            </div>
          )}
          {fotos.length < 4 && !leyendo && (
            <div className="grid grid-cols-2 gap-2">
              <label className="flex h-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-pg-line text-sm font-semibold text-pg-gris hover:border-pg-vio hover:text-white">
                <Camera size={20} className="text-pg-lima" /> Sacar foto
                <input type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => { agregar(e.target.files); e.target.value = ""; }} />
              </label>
              <label className="flex h-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-pg-line text-sm font-semibold text-pg-gris hover:border-pg-vio hover:text-white">
                <ImagePlus size={20} className="text-pg-vio2" /> Elegir de la galería
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => { agregar(e.target.files); e.target.value = ""; }} />
              </label>
            </div>
          )}
          {error && <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
          {fotos.length > 0 && (
            <Boton className="w-full" disabled={leyendo} onClick={leer}>
              {leyendo ? <><Loader2 size={17} className="animate-spin" /> Leyendo la rutina…</> : <><Sparkles size={17} /> Leer rutina</>}
            </Boton>
          )}
          {leyendo && <p className="text-center text-xs text-pg-gris">Puede tardar hasta un minuto. No cierres esta ventana.</p>}
        </div>
      ) : (
        <div className="space-y-3">
          {ejemplo && <p className="rounded-xl border border-pg-vio/40 bg-pg-vio/10 p-3 text-xs text-pg-gris">Esto es la demo: se muestra una rutina de ejemplo. En la app real se lee tu foto.</p>}
          <div>
            <div className="flex flex-wrap gap-2">
              <Etiqueta color="lima">Solo para {s?.nombre}</Etiqueta>
              <Etiqueta color="gris">{res.dias.length} {res.dias.length === 1 ? "día" : "días"}</Etiqueta>
              {nuevos > 0 && <Etiqueta color="vio">{nuevos} ejercicios nuevos en la biblioteca</Etiqueta>}
            </div>
            <h3 className="mt-2 font-pgt text-2xl uppercase tracking-wide">{res.nombre}</h3>
            {res.indicaciones && <p className="mt-1 whitespace-pre-line text-sm text-pg-gris">{res.indicaciones}</p>}
          </div>
          <div className="max-h-[46vh] space-y-2.5 overflow-y-auto pr-1">
            {res.dias.map((dia, i) => (
              <div key={i} className="rounded-xl bg-pg-card2 p-3">
                <div className="mb-1.5 text-sm font-bold text-pg-lima">{dia.nombre}</div>
                {dia.items.map((it, j) => {
                  const nuevo = !buscar(d.ejercicios, it.ejercicioId, it.ejercicio);
                  const nombre = buscar(d.ejercicios, it.ejercicioId, it.ejercicio)?.nombre ?? it.ejercicio;
                  return (
                    <div key={j} className="border-t border-pg-line py-1.5 text-[13px] first:border-0">
                      <div className="flex justify-between gap-2">
                        <span className="min-w-0">
                          {nombre}
                          {nuevo && <Plus size={12} className="ml-1 inline text-pg-vio2" />}
                        </span>
                        <span className="shrink-0 text-right text-pg-gris">
                          {it.series > 1 ? `${it.series} × ` : ""}{it.reps}
                          {it.carga && <span className="block text-pg-lima">{it.carga}</span>}
                        </span>
                      </div>
                      {it.nota && <div className="text-[11px] text-pg-gris">{it.nota}</div>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          {nuevos > 0 && <p className="text-[11px] text-pg-gris"><Plus size={11} className="inline text-pg-vio2" /> No estaba en la biblioteca: se agrega solo.</p>}
          <div className="flex flex-wrap gap-2">
            <Boton tipo="linea" onClick={reiniciar}>Otra foto</Boton>
            <Boton className="flex-1" onClick={usar}>
              <Check size={17} /> Usar y asignar
            </Boton>
          </div>
        </div>
      )}
    </Modal>
  );
}
