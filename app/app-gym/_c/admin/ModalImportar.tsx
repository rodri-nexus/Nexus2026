"use client";
import { useMemo, useState } from "react";
import { FileSpreadsheet, Upload } from "lucide-react";
import type { Datos, Socio } from "@/lib/gym/tipos";
import { cambiar, uid } from "@/lib/gym/store";
import { hoy } from "@/lib/gym/fechas";
import { Boton, Campo, Lista, Modal, toast } from "../ui";

// Importa socios desde el Excel de Leila: en Excel, "Guardar como" → CSV, o copiar las celdas y pegarlas acá.
type Fila = Record<string, string>;
const CAMPOS: { id: keyof Socio; texto: string; pistas: string[] }[] = [
  { id: "nombre", texto: "Nombre", pistas: ["nombre", "nombres", "name"] },
  { id: "apellido", texto: "Apellido", pistas: ["apellido", "apellidos"] },
  { id: "dni", texto: "DNI", pistas: ["dni", "documento", "doc"] },
  { id: "tel", texto: "Teléfono", pistas: ["tel", "telefono", "teléfono", "celular", "whatsapp", "cel"] },
  { id: "email", texto: "Email", pistas: ["email", "mail", "correo"] },
  { id: "planId", texto: "Plan", pistas: ["plan", "actividad", "modalidad"] },
  { id: "nacimiento", texto: "Nacimiento", pistas: ["nacimiento", "fecha de nacimiento", "cumple"] },
];

function parsear(texto: string): { cols: string[]; filas: Fila[] } {
  const lineas = texto.replace(/\r/g, "").split("\n").filter((l) => l.trim());
  if (!lineas.length) return { cols: [], filas: [] };
  const sep = lineas[0].includes("\t") ? "\t" : lineas[0].split(";").length > lineas[0].split(",").length ? ";" : ",";
  const partir = (l: string) => {
    const out: string[] = [];
    let cur = "", q = false;
    for (const ch of l) {
      if (ch === '"') q = !q;
      else if (ch === sep && !q) (out.push(cur.trim()), (cur = ""));
      else cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  const cols = partir(lineas[0]);
  return { cols, filas: lineas.slice(1).map((l) => Object.fromEntries(partir(l).map((v, i) => [cols[i] ?? "col" + i, v]))) };
}

const fechaIso = (v: string) => {
  const m = v.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
  if (m) return `${m[3].length === 2 ? "19" + m[3] : m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
};

export default function ModalImportar({ d, abierto, cerrar }: { d: Datos; abierto: boolean; cerrar: () => void }) {
  const [texto, setTexto] = useState("");
  const { cols, filas } = useMemo(() => parsear(texto), [texto]);
  const [mapa, setMapa] = useState<Record<string, string>>({});
  const [planDef, setPlanDef] = useState(d.planes[0]?.id ?? "");

  const auto = useMemo(() => {
    const m: Record<string, string> = {};
    CAMPOS.forEach((c) => {
      const col = cols.find((x) => c.pistas.includes(x.toLowerCase().trim()));
      if (col) m[c.id] = col;
    });
    return m;
  }, [cols]);
  const mp = { ...auto, ...mapa };

  const preparados = filas
    .map((f) => {
      let nombre = f[mp.nombre] ?? "";
      let apellido = f[mp.apellido] ?? "";
      if (!apellido && nombre.includes(" ")) {
        const p = nombre.trim().split(/\s+/);
        apellido = p.pop()!;
        nombre = p.join(" ");
      }
      const planTxt = (f[mp.planId] ?? "").toLowerCase();
      const plan = planTxt ? d.planes.find((p) => p.nombre.toLowerCase().includes(planTxt) || planTxt.includes(p.nombre.toLowerCase().split(" ·")[0])) : undefined;
      return { nombre: nombre.trim(), apellido: apellido.trim(), dni: (f[mp.dni] ?? "").replace(/\D/g, ""), tel: f[mp.tel] ?? "", email: f[mp.email] ?? "", nacimiento: fechaIso(f[mp.nacimiento] ?? ""), planId: plan?.id ?? planDef };
    })
    .filter((s) => s.nombre && s.dni.length >= 7);
  const nuevos = preparados.filter((s) => !d.socios.some((x) => x.dni === s.dni));

  const importar = () => {
    cambiar((x) => {
      nuevos.forEach((s) => x.socios.push({ ...s, id: uid("s"), alta: hoy(), objetivo: "", notas: "", salud: "", profeId: x.planes.find((p) => p.id === s.planId)?.profeId }));
    });
    toast(`${nuevos.length} socios importados ✓`);
    setTexto("");
    cerrar();
  };

  return (
    <Modal abierto={abierto} cerrar={cerrar} titulo="Importar socios" ancho="max-w-2xl">
      {!filas.length ? (
        <div className="space-y-3">
          <p className="text-sm text-pg-gris">Traé tu planilla de Excel: copiá las celdas (con la fila de títulos) y pegalas acá, o subí el archivo guardado como CSV.</p>
          <textarea value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={"Nombre\tApellido\tDNI\tTeléfono\tPlan\nMaría\tGómez\t35123456\t3434123456\tPase libre"} className="h-40 w-full rounded-xl border border-pg-line bg-pg-bg p-3 font-mono text-xs text-white outline-none focus:border-pg-vio" />
          <label className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-pg-line text-sm font-semibold text-pg-gris hover:border-pg-vio hover:text-white">
            <Upload size={17} /> Subir archivo CSV
            <input type="file" accept=".csv,.txt" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setTexto(await f.text()); }} />
          </label>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2 rounded-xl bg-pg-card2 p-3 text-sm">
            <FileSpreadsheet size={18} className="text-pg-lima" /> {filas.length} filas leídas · <b className="text-pg-lima">{nuevos.length} socios nuevos</b>
            {preparados.length - nuevos.length > 0 && <span className="text-pg-gris">({preparados.length - nuevos.length} ya estaban)</span>}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CAMPOS.map((c) => (
              <Campo key={c.id} label={c.texto}>
                <Lista value={mp[c.id] ?? ""} onChange={(e) => setMapa({ ...mapa, [c.id]: e.target.value })}>
                  <option value="">—</option>
                  {cols.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </Lista>
              </Campo>
            ))}
            <Campo label="Plan si no coincide">
              <Lista value={planDef} onChange={(e) => setPlanDef(e.target.value)}>
                {d.planes.map((p) => (
                  <option key={p.id} value={p.id}>{p.nombre}</option>
                ))}
              </Lista>
            </Campo>
          </div>
          <div className="max-h-52 overflow-auto rounded-xl border border-pg-line">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-pg-card2 text-pg-gris">
                <tr>
                  <th className="p-2">Nombre</th><th className="p-2">DNI</th><th className="p-2">Teléfono</th><th className="p-2">Plan</th>
                </tr>
              </thead>
              <tbody>
                {nuevos.slice(0, 50).map((s, i) => (
                  <tr key={i} className="border-t border-pg-line">
                    <td className="p-2">{s.nombre} {s.apellido}</td><td className="p-2">{s.dni}</td><td className="p-2">{s.tel}</td><td className="p-2">{d.planes.find((p) => p.id === s.planId)?.nombre}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex gap-2">
            <Boton tipo="linea" onClick={() => setTexto("")}>Volver</Boton>
            <Boton className="flex-1" onClick={importar} disabled={!nuevos.length}>Importar {nuevos.length} socios</Boton>
          </div>
        </div>
      )}
    </Modal>
  );
}
