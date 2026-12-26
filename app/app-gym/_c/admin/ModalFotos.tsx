"use client";
import { useState } from "react";
import { Camera, ImagePlus, X, Sparkles, AlertTriangle, Check, Loader2 } from "lucide-react";
import type { Datos, Plan } from "@/lib/gym/tipos";
import { cambiar, uid, leerFotos, type SocioLeido } from "@/lib/gym/store";
import { hoy } from "@/lib/gym/fechas";
import { Boton, Campo, Entrada, Lista, Modal, cx, toast } from "../ui";
import { comprimirFoto } from "./Tienda";

type Foto = { id: string; url: string };
type Fila = SocioLeido & { k: string; planId: string; incluir: boolean };

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Intenta reconocer el plan escrito en el cuaderno ("3 veces", "libre", "funcional"…)
export function planParecido(planes: Plan[], texto: string): Plan | undefined {
  const t = norm(texto);
  if (!t) return undefined;
  const activos = planes.filter((p) => p.activo);
  const n = /(\d)\s*(x|vez|veces|dias|d)/.exec(t)?.[1];
  if (n) {
    const p = activos.find((p) => p.veces === Number(n));
    if (p) return p;
  }
  if (/libre/.test(t)) return activos.find((p) => p.grupo === "Pase libre") ?? activos.find((p) => norm(p.nombre).includes("libre"));
  return activos.find((p) => norm(p.nombre).includes(t) || t.includes(norm(p.nombre).split(" ·")[0]));
}

export default function ModalFotos({ d, abierto, cerrar }: { d: Datos; abierto: boolean; cerrar: () => void }) {
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [leyendo, setLeyendo] = useState(false);
  const [filas, setFilas] = useState<Fila[] | null>(null);
  const [ejemplo, setEjemplo] = useState(false);
  const [error, setError] = useState("");
  const planDef = d.planes.find((p) => p.activo)?.id ?? "";

  const reiniciar = () => {
    setFotos([]);
    setFilas(null);
    setError("");
    setEjemplo(false);
  };
  const salir = () => {
    if (filas?.some((f) => f.incluir) && !confirm("¿Salir sin importar los socios leídos?")) return;
    reiniciar();
    cerrar();
  };

  const agregar = async (lista: FileList | null) => {
    if (!lista) return;
    const nuevas: Foto[] = [];
    for (const f of Array.from(lista).slice(0, 6 - fotos.length)) {
      try {
        nuevas.push({ id: uid("f"), url: await comprimirFoto(f, 1600) });
      } catch {
        toast("No se pudo abrir una de las fotos");
      }
    }
    setFotos((v) => [...v, ...nuevas].slice(0, 6));
  };

  const leer = async () => {
    setLeyendo(true);
    setError("");
    const r = await leerFotos(fotos.map((f) => ({ tipo: "image/jpeg", datos: f.url.split(",")[1] })));
    setLeyendo(false);
    if (r.error || !r.socios) return setError(r.error ?? "No se pudieron leer las fotos");
    if (!r.socios.length) return setError("No encontramos socios en las fotos. Probá con fotos más cerca y con buena luz.");
    setEjemplo(!!r.ejemplo);
    setFilas(
      r.socios.map((s, i) => {
        const existe = !!s.dni && d.socios.some((x) => x.dni === s.dni);
        return { ...s, k: "r" + i, planId: planParecido(d.planes, s.plan)?.id ?? planDef, incluir: !existe };
      }),
    );
  };

  const cambiarFila = (k: string, c: Partial<Fila>) => setFilas((v) => v!.map((f) => (f.k === k ? { ...f, ...c } : f)));
  const elegidas = (filas ?? []).filter((f) => f.incluir && f.nombre.trim());
  const dniRepetido = (f: Fila) => !!f.dni && d.socios.some((x) => x.dni === f.dni);

  const importar = () => {
    cambiar((x) => {
      elegidas.forEach((f) => {
        const extra = [f.plan && `plan anotado: ${f.plan}`, f.pago && `pago: ${f.pago}`].filter(Boolean).join(" · ");
        x.socios.push({
          id: uid("s"),
          nombre: f.nombre.trim(),
          apellido: f.apellido.trim(),
          dni: f.dni.replace(/\D/g, ""),
          tel: f.telefono,
          email: "",
          nacimiento: f.nacimiento,
          alta: hoy(),
          planId: f.planId,
          profeId: x.planes.find((p) => p.id === f.planId)?.profeId,
          objetivo: "",
          notas: extra ? `Del cuaderno: ${extra}` : "",
          salud: f.notas,
        });
      });
    });
    toast(`${elegidas.length} socios cargados ✓`);
    reiniciar();
    cerrar();
  };

  return (
    <Modal abierto={abierto} cerrar={salir} titulo="Cargar socios desde fotos" ancho="max-w-2xl">
      {!filas ? (
        <div className="space-y-3">
          <p className="text-sm text-pg-gris">Sacale fotos a las hojas del cuaderno (hasta 6 por vez). La app lee los nombres, DNI y teléfonos, y vos revisás todo antes de guardar.</p>
          {fotos.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {fotos.map((f) => (
                <div key={f.id} className="relative aspect-[3/4] overflow-hidden rounded-xl border border-pg-line">
                  <img src={f.url} alt="Foto del cuaderno" className="h-full w-full object-cover" />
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
          {fotos.length < 6 && !leyendo && (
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
          <ul className="space-y-1 text-xs text-pg-gris">
            <li>• Una hoja por foto, derecha y con buena luz.</li>
            <li>• Que se vea toda la hoja, sin cortar los bordes.</li>
          </ul>
          {leyendo && <p className="text-center text-xs text-pg-gris">Puede tardar hasta un minuto. No cierres esta ventana.</p>}
          {error && <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
          <Boton className="w-full" disabled={!fotos.length || leyendo} onClick={leer}>
            {leyendo ? (
              <>
                <Loader2 size={17} className="animate-spin" /> Leyendo {fotos.length === 1 ? "la foto" : `${fotos.length} fotos`}…
              </>
            ) : (
              <>
                <Sparkles size={17} /> Leer {fotos.length > 1 ? `${fotos.length} fotos` : "foto"}
              </>
            )}
          </Boton>
        </div>
      ) : (
        <div className="space-y-3">
          {ejemplo && <p className="rounded-xl border border-pg-vio/40 bg-pg-vio/10 p-3 text-xs text-pg-gris">Esto es la demo: se muestra un resultado de ejemplo. En la app real se leen tus fotos.</p>}
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-pg-card2 p-3 text-sm">
            <Sparkles size={17} className="text-pg-lima" /> {filas.length} personas leídas · <b className="text-pg-lima">{elegidas.length} para cargar</b>
          </div>
          <p className="text-xs text-pg-gris">Revisá cada una: podés corregir lo que haga falta. Las marcadas en amarillo tienen algo que no se leyó bien.</p>
          <div className="max-h-[52vh] space-y-2 overflow-y-auto pr-1">
            {filas.map((f) => {
              const rep = dniRepetido(f);
              const aviso = rep ? "Ya hay un socio con este DNI" : f.dudoso ? "Revisá: algún dato no se leyó bien" : !f.dni ? "Falta el DNI (lo podés completar después)" : "";
              return (
                <div key={f.k} className={cx("rounded-2xl border p-3", !f.incluir ? "border-pg-line bg-pg-card opacity-60" : f.dudoso || rep ? "border-amber-400/50 bg-amber-400/5" : "border-pg-line bg-pg-card2")}>
                  <div className="mb-2 flex items-center gap-2">
                    <button onClick={() => cambiarFila(f.k, { incluir: !f.incluir })} className={cx("grid h-6 w-6 shrink-0 place-items-center rounded-md border", f.incluir ? "border-pg-lima bg-pg-lima text-black" : "border-pg-line")} title={f.incluir ? "No cargar" : "Cargar"}>
                      {f.incluir && <Check size={14} />}
                    </button>
                    <span className="min-w-0 flex-1 truncate text-sm font-bold">{(f.nombre + " " + f.apellido).trim() || "Sin nombre"}</span>
                    {aviso && (
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                        <AlertTriangle size={13} /> <span className="hidden sm:inline">{aviso}</span>
                      </span>
                    )}
                  </div>
                  {aviso && <p className="mb-2 text-[11px] text-amber-300 sm:hidden">{aviso}</p>}
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <Entrada placeholder="Nombre" value={f.nombre} onChange={(e) => cambiarFila(f.k, { nombre: e.target.value })} />
                    <Entrada placeholder="Apellido" value={f.apellido} onChange={(e) => cambiarFila(f.k, { apellido: e.target.value })} />
                    <Entrada placeholder="DNI" inputMode="numeric" value={f.dni} onChange={(e) => cambiarFila(f.k, { dni: e.target.value.replace(/\D/g, "").slice(0, 8) })} />
                    <Entrada placeholder="Teléfono" inputMode="tel" value={f.telefono} onChange={(e) => cambiarFila(f.k, { telefono: e.target.value })} />
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr]">
                    <Campo label={f.plan ? `Plan (anotado: “${f.plan}”)` : "Plan"}>
                      <Lista value={f.planId} onChange={(e) => cambiarFila(f.k, { planId: e.target.value })}>
                        {d.planes.filter((p) => p.activo).map((p) => (
                          <option key={p.id} value={p.id}>{p.nombre}</option>
                        ))}
                      </Lista>
                    </Campo>
                    {(f.pago || f.notas) && (
                      <div className="rounded-xl bg-pg-bg/60 p-2.5 text-[11px] text-pg-gris">
                        {f.pago && <div><b className="text-white">Pago anotado:</b> {f.pago}</div>}
                        {f.notas && <div><b className="text-white">Notas:</b> {f.notas}</div>}
                        <div className="mt-1 opacity-70">Se guardan en la ficha. El pago no se registra solo.</div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex gap-2">
            <Boton tipo="linea" onClick={() => setFilas(null)}>Volver</Boton>
            <Boton className="flex-1" disabled={!elegidas.length} onClick={importar}>
              Cargar {elegidas.length} {elegidas.length === 1 ? "socio" : "socios"}
            </Boton>
          </div>
        </div>
      )}
    </Modal>
  );
}
