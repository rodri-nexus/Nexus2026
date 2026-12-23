// Lectura de fotos del cuaderno de socios con Gemini (clave GEMINI_API_KEY en el servidor)
import { sql } from "./db";

const BASE = process.env.GYM_IA_BASE || "https://generativelanguage.googleapis.com/v1beta"; // GYM_IA_BASE solo para pruebas
const LIMITE_DIARIO = 80; // lecturas por gimnasio por día

export type Imagen = { tipo: string; datos: string }; // datos en base64, sin el prefijo data:
export type SocioLeido = {
  nombre: string;
  apellido: string;
  dni: string;
  telefono: string;
  nacimiento: string;
  plan: string;
  pago: string;
  notas: string;
  dudoso: boolean;
};

export class ErrorIA extends Error {
  intentos: string[] = [];
  constructor(m: string, public status = 502) {
    super(m);
  }
}

export const iaConfigurada = () => !!process.env.GEMINI_API_KEY;

// ——— Elegir modelo ———
// Se le pregunta a la API qué modelos hay y se elige uno rápido con visión, para no depender de un nombre fijo.
let modelos: string[] | null = null;
async function candidatos(key: string): Promise<string[]> {
  if (process.env.GYM_IA_MODELO) return [process.env.GYM_IA_MODELO];
  if (modelos) return modelos;
  const t0 = Date.now();
  const r = await fetch(`${BASE}/models?pageSize=200`, { headers: { "x-goog-api-key": key }, cache: "no-store", signal: AbortSignal.timeout(8000) });
  console.log("ia: lista de modelos", r.status, Date.now() - t0, "ms");
  if (!r.ok) throw new ErrorIA(r.status === 400 || r.status === 403 ? "La clave de Gemini no es válida o no tiene permiso" : "No se pudo consultar Gemini");
  const j = (await r.json()) as { models?: { name: string; displayName?: string; supportedGenerationMethods?: string[] }[] };
  const fuera = /(embed|tts|image|imagen|veo|live|audio|aqa|robotic|computer|learnlm|gemma|decision|nano|banana|lyria|transcribe|omni|antigravity|research|customtools)/i;
  const lista = (j.models ?? [])
    .filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
    .map((m) => ({ id: m.name.replace(/^models\//, ""), txt: `${m.name} ${m.displayName ?? ""}` }))
    .filter((m) => !fuera.test(m.txt));
  const version = (s: string) => Number(/(\d+(?:\.\d+)?)/.exec(s)?.[1] ?? 0);
  // Medido en producción (dic 2026): los "flash lite" leen una hoja en 2 a 5 s; los "flash" tardan más de un minuto o están saturados
  const lite = (m: { txt: string }) => /flash[- ]lite/i.test(m.txt);
  const puntaje = (m: { id: string; txt: string }) =>
    (lite(m) ? 120 : /flash/i.test(m.txt) ? 60 : 0) +
    (/(preview|exp)/i.test(m.txt) ? -15 : 0) +
    (/latest/i.test(m.id) ? -5 : 0) +
    version(m.id);
  const orden = lista.sort((a, b) => puntaje(b) - puntaje(a));
  // Tres "lite" y, de respaldo, el mejor que no lo sea
  modelos = [...orden.filter(lite).slice(0, 3), ...orden.filter((m) => !lite(m)).slice(0, 1)].map((m) => m.id);
  console.log("ia: candidatos", modelos.join(", "), "de", lista.map((m) => m.id).join(", "));
  if (!modelos.length) modelos = ["gemini-flash-latest"];
  return modelos;
}

// Para diagnóstico (solo administración): qué modelos ve la clave y cuáles se eligen
export async function verModelos() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new ErrorIA("Sin clave", 503);
  modelos = null;
  const elegidos = await candidatos(key);
  const r = await fetch(`${BASE}/models?pageSize=200`, { headers: { "x-goog-api-key": key }, cache: "no-store" });
  const j = (await r.json()) as { models?: { name: string; displayName?: string; supportedGenerationMethods?: string[]; thinking?: boolean }[] };
  return { elegidos, todos: (j.models ?? []).filter((m) => m.supportedGenerationMethods?.includes("generateContent")).map((m) => `${m.name} | ${m.displayName ?? ""}${m.thinking ? " | piensa" : ""}`) };
}

// ——— Límite diario ———
async function contar(gym: string) {
  const clave = `ia:${gym}:${new Date().toISOString().slice(0, 10)}`;
  const [f] = await sql()`insert into gym_intentos (clave, fallos, desde) values (${clave}, 1, now())
    on conflict (clave) do update set fallos = gym_intentos.fallos + 1 returning fallos`;
  if (Number(f.fallos) > LIMITE_DIARIO) throw new ErrorIA("Llegaste al límite de lecturas de hoy. Probá mañana.", 429);
}

const ESQUEMA = {
  type: "object",
  properties: {
    socios: {
      type: "array",
      items: {
        type: "object",
        properties: {
          nombre: { type: "string", description: "Nombre o nombres" },
          apellido: { type: "string", description: "Apellido. Vacío si no figura" },
          dni: { type: "string", description: "Solo números, 7 u 8 dígitos. Vacío si no figura o no se lee" },
          telefono: { type: "string", description: "Teléfono tal como figura, solo números" },
          nacimiento: { type: "string", description: "Fecha de nacimiento AAAA-MM-DD, o vacío" },
          plan: { type: "string", description: "Plan, actividad o modalidad tal como está escrita (ej: 3 veces, pase libre, funcional)" },
          pago: { type: "string", description: "Último pago o meses pagados tal como figuran (ej: 'marzo $15000'), o vacío" },
          notas: { type: "string", description: "Cualquier otro dato escrito de esa persona (lesiones, observaciones)" },
          dudoso: { type: "boolean", description: "true si algún dato de esta persona no se lee bien" },
        },
        required: ["nombre", "apellido", "dni", "telefono", "nacimiento", "plan", "pago", "notas", "dudoso"],
      },
    },
  },
  required: ["socios"],
};

const PROMPT = `Sos asistente de un gimnasio de Argentina. Te paso fotos de hojas de un cuaderno o planilla donde anotan a los socios, muchas veces escritas a mano.
Extraé una entrada por cada persona. Reglas:
- Copiá solo lo que está escrito. No inventes ni completes datos: si algo no figura o no se lee, dejalo vacío y marcá "dudoso": true.
- Ignorá títulos, encabezados, totales, tachones y filas vacías.
- Si el nombre está como "Apellido, Nombre" o todo junto, separalo en nombre y apellido.
- El DNI son 7 u 8 dígitos (puede tener puntos: sacáselos). El teléfono suele empezar con 343 o 11, poné solo números.
- Si una misma persona aparece en varias fotos, ponela una sola vez.
Respondé solo con JSON con la forma {"socios":[{"nombre","apellido","dni","telefono","nacimiento","plan","pago","notas","dudoso"}]}.`;

type Config = { esquema: boolean; pensar: "nivel" | "presupuesto" | null };
// Primero con esquema y poco razonamiento (más rápido); si la API no acepta algo, se prueba más simple
const CONFIGS: Config[] = [
  { esquema: true, pensar: "nivel" },
  { esquema: true, pensar: "presupuesto" },
  { esquema: false, pensar: "nivel" },
  { esquema: false, pensar: null },
];
async function llamar(key: string, modelo: string, imagenes: Imagen[], cfg: Config, limite: number) {
  const cuerpo = {
    contents: [{ role: "user", parts: [{ text: PROMPT }, ...imagenes.map((i) => ({ inline_data: { mime_type: i.tipo, data: i.datos } }))] }],
    generationConfig: {
      temperature: 0.1,
      responseMimeType: "application/json",
      ...(cfg.esquema ? { responseJsonSchema: ESQUEMA } : {}),
      ...(cfg.pensar === "nivel" ? { thinkingConfig: { thinkingLevel: "low" } } : cfg.pensar === "presupuesto" ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
    },
  };
  return fetch(`${BASE}/models/${encodeURIComponent(modelo)}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify(cuerpo),
    cache: "no-store",
    signal: AbortSignal.timeout(Math.max(3000, limite - Date.now())),
  });
}

const txt = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function leerFotos(gym: string, imagenes: Imagen[], forzar?: { modelo: string; pensar?: Config["pensar"] }): Promise<{ socios: SocioLeido[]; modelo: string; intentos: string[] }> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new ErrorIA("La lectura de fotos todavía no está activada", 503);
  await contar(gym);
  let ultimo = "";
  const intentos: string[] = [];
  const limite = Date.now() + 240_000;
  const configs = forzar ? [{ esquema: true, pensar: forzar.pensar ?? null }, { esquema: false, pensar: forzar.pensar ?? null }] : CONFIGS;
  for (const modelo of forzar ? [forzar.modelo] : await candidatos(key)) {
    for (const cfg of configs) {
      if (Date.now() > limite - 4000) break;
      const t0 = Date.now();
      let r: Response;
      try {
        r = await llamar(key, modelo, imagenes, cfg, Math.min(limite, Date.now() + (/lite/i.test(modelo) ? 45_000 : 90_000)));
      } catch (e) {
        console.log("ia:", modelo, "sin respuesta", Date.now() - t0, "ms", String(e).slice(0, 120));
        intentos.push(`${modelo} ${JSON.stringify(cfg)} sin respuesta ${Date.now() - t0}ms`);
        ultimo = "tiempo agotado";
        break;
      }
      console.log("ia:", modelo, JSON.stringify(cfg), r.status, Date.now() - t0, "ms");
      intentos.push(`${modelo} ${JSON.stringify(cfg)} ${r.status} ${Date.now() - t0}ms`);
      if (!r.ok) {
        const t = await r.text();
        ultimo = `${r.status} ${t.slice(0, 200)}`;
        intentos.push(t.slice(0, 160));
        if (r.status === 429) {
          ultimo = "limite";
          break; // cada modelo tiene su propio límite: probar el siguiente
        }
        if (r.status === 400) continue; // probar una configuración más simple
        break; // probar otro modelo
      }
      const j = (await r.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
      const texto = (j.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? "").join("").replace(/^```(?:json)?|```$/gm, "").trim();
      let datos: { socios?: unknown[] };
      try {
        datos = JSON.parse(texto);
      } catch {
        ultimo = "respuesta no es JSON";
        continue;
      }
      const socios = (Array.isArray(datos.socios) ? datos.socios : []).slice(0, 300).map((x) => {
        const s = (x ?? {}) as Record<string, unknown>;
        const dni = txt(s.dni).replace(/\D/g, "");
        const nac = txt(s.nacimiento);
        return {
          nombre: txt(s.nombre, 60),
          apellido: txt(s.apellido, 60),
          dni: dni.length >= 7 && dni.length <= 8 ? dni : "",
          telefono: txt(s.telefono, 30).replace(/[^\d+]/g, ""),
          nacimiento: /^\d{4}-\d{2}-\d{2}$/.test(nac) ? nac : "",
          plan: txt(s.plan, 60),
          pago: txt(s.pago, 80),
          notas: txt(s.notas, 300),
          dudoso: s.dudoso === true || (dni.length > 0 && (dni.length < 7 || dni.length > 8)),
        };
      }).filter((s) => s.nombre || s.apellido);
      return { socios, modelo, intentos };
    }
  }
  console.error("Gemini falló:", ultimo);
  modelos = null;
  const err = new ErrorIA(ultimo === "limite" ? "Se llegó al límite gratis de lecturas por ahora. Probá en un rato." : ultimo === "tiempo agotado" ? "La lectura tardó demasiado. Probá con menos fotos por vez." : "No se pudieron leer las fotos. Probá de nuevo en un momento.");
  err.intentos = intentos;
  throw err;
}
