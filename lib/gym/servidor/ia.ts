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
type Parte = { text: string } | { inline_data: { mime_type: string; data: string } };
async function llamar(key: string, modelo: string, partes: Parte[], esquema: object, temperatura: number, cfg: Config, limite: number) {
  const cuerpo = {
    contents: [{ role: "user", parts: partes }],
    generationConfig: {
      temperature: temperatura,
      responseMimeType: "application/json",
      ...(cfg.esquema ? { responseJsonSchema: esquema } : {}),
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

type Forzar = { modelo: string; pensar?: Config["pensar"] };

// Pide a Gemini una respuesta JSON: elige modelo, prueba configuraciones más simples si algo no se acepta y pasa al siguiente modelo si uno está saturado
async function pedirJSON(gym: string, partes: Parte[], esquema: object, temperatura: number, forzar?: Forzar): Promise<{ datos: Record<string, unknown>; modelo: string; intentos: string[] }> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new ErrorIA("La inteligencia artificial todavía no está activada", 503);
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
        r = await llamar(key, modelo, partes, esquema, temperatura, cfg, Math.min(limite, Date.now() + (/lite/i.test(modelo) ? 45_000 : 90_000)));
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
      try {
        const datos = JSON.parse(texto);
        if (datos && typeof datos === "object") return { datos, modelo, intentos };
      } catch {}
      ultimo = "respuesta no es JSON";
    }
  }
  console.error("Gemini falló:", ultimo);
  modelos = null;
  const err = new ErrorIA(ultimo === "limite" ? "Se llegó al límite gratis por ahora. Probá en un rato." : ultimo === "tiempo agotado" ? "Tardó demasiado. Probá de nuevo." : "No se pudo completar. Probá de nuevo en un momento.");
  err.intentos = intentos;
  throw err;
}

export async function leerFotos(gym: string, imagenes: Imagen[], forzar?: Forzar): Promise<{ socios: SocioLeido[]; modelo: string; intentos: string[] }> {
  const partes: Parte[] = [{ text: PROMPT }, ...imagenes.map((i) => ({ inline_data: { mime_type: i.tipo, data: i.datos } }))];
  const { datos, modelo, intentos } = await pedirJSON(gym, partes, ESQUEMA, 0.1, forzar);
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

// ——— Rutinas con IA ———
export type PedidoRutina = {
  objetivo: string;
  nivel: "Inicial" | "Intermedio" | "Avanzado";
  dias: number;
  minutos: number;
  lesiones: string;
  indicaciones: string;
  persona: string; // edad, sexo, etc. (sin nombre)
};
export type EjercicioCatalogo = { id: string; nombre: string; grupo: string; equipo: string };
export type RutinaIA = {
  nombre: string;
  objetivo: string;
  nivel: PedidoRutina["nivel"];
  explicacion: string;
  dias: { nombre: string; items: { ejercicioId: string; series: number; reps: string; descanso: number; carga: string; nota: string }[] }[];
};

const ESQUEMA_RUTINA = {
  type: "object",
  properties: {
    nombre: { type: "string", description: "Nombre corto de la rutina, ej: 'Full body 3 días'" },
    explicacion: { type: "string", description: "Dos o tres frases para la profe: por qué está armada así" },
    dias: {
      type: "array",
      items: {
        type: "object",
        properties: {
          nombre: { type: "string", description: "Ej: 'Día A · Piernas y glúteos'" },
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string", description: "id exacto de un ejercicio del catálogo" },
                series: { type: "integer" },
                reps: { type: "string", description: "Ej: '12', '10-12', '30 seg'" },
                descanso: { type: "integer", description: "Segundos de descanso entre series" },
                nota: { type: "string", description: "Indicación breve opcional, o vacío" },
              },
              required: ["id", "series", "reps", "descanso", "nota"],
            },
          },
        },
        required: ["nombre", "items"],
      },
    },
  },
  required: ["nombre", "explicacion", "dias"],
};

export async function armarRutina(gym: string, pedido: PedidoRutina, catalogo: EjercicioCatalogo[], forzar?: Forzar): Promise<{ rutina: RutinaIA; modelo: string; intentos: string[] }> {
  const lista = catalogo.map((e) => `${e.id} | ${e.nombre} | ${e.grupo} | ${e.equipo || "-"}`).join("\n");
  const prompt = `Sos profe de musculación en un gimnasio de Argentina. Armá una rutina semanal para un socio usando SOLO ejercicios de este catálogo (id | nombre | grupo | equipo):
${lista}

Datos del socio:
- Objetivo: ${pedido.objetivo || "mejorar su estado físico"}
- Nivel: ${pedido.nivel}
- Días por semana: ${pedido.dias}
- Tiempo por sesión: ${pedido.minutos} minutos
${pedido.persona ? `- Sobre la persona: ${pedido.persona}\n` : ""}${pedido.lesiones ? `- Lesiones o cuidados: ${pedido.lesiones} (evitá los ejercicios que puedan agravarlas)\n` : ""}${pedido.indicaciones ? `- Pedido de la profe: ${pedido.indicaciones}\n` : ""}
Reglas:
- Exactamente ${pedido.dias} días. Usá los id tal cual aparecen en el catálogo, sin inventar ejercicios.
- Cantidad de ejercicios por día acorde al tiempo (aprox. 1 ejercicio cada 7 a 9 minutos).
- Nivel inicial: menos series, ejercicios simples y máquinas; avanzado: más volumen.
- Repartí bien los grupos musculares en la semana y no repitas el mismo ejercicio dos veces en un día.
- Las notas, cortas y en castellano rioplatense. Respondé solo con JSON.`;
  const { datos, modelo, intentos } = await pedirJSON(gym, [{ text: prompt }], ESQUEMA_RUTINA, 0.4, forzar);
  const ids = new Set(catalogo.map((e) => e.id));
  const num = (v: unknown, min: number, max: number, def: number) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : def;
  };
  const diasIA = Array.isArray(datos.dias) ? datos.dias : [];
  const dias = diasIA.slice(0, 7).map((x, i) => {
    const d = (x ?? {}) as Record<string, unknown>;
    const vistos = new Set<string>();
    const items = (Array.isArray(d.items) ? d.items : [])
      .map((y) => (y ?? {}) as Record<string, unknown>)
      .filter((it) => {
        const id = txt(it.id ?? it.ejercicioId, 80);
        if (!ids.has(id) || vistos.has(id)) return false;
        vistos.add(id);
        return true;
      })
      .slice(0, 14)
      .map((it) => ({
        ejercicioId: txt(it.id ?? it.ejercicioId, 80),
        series: num(it.series, 1, 8, 3),
        reps: txt(it.reps, 20) || "12",
        descanso: num(it.descanso, 0, 300, 60),
        carga: "",
        nota: txt(it.nota, 140),
      }));
    return { nombre: txt(d.nombre, 60) || `Día ${String.fromCharCode(65 + i)}`, items };
  }).filter((d) => d.items.length);
  if (!dias.length) throw new ErrorIA("La IA no devolvió una rutina válida. Probá de nuevo.");
  return {
    rutina: { nombre: txt(datos.nombre, 60) || `Rutina ${pedido.dias} días`, objetivo: pedido.objetivo, nivel: pedido.nivel, explicacion: txt(datos.explicacion, 500), dias },
    modelo,
    intentos,
  };
}

// ——— Leer una rutina desde fotos (se copia tal cual, para un socio) ———
const GRUPOS_IA = ["Piernas", "Glúteos", "Espalda", "Pecho", "Hombros", "Brazos", "Core", "Cardio"];
export type ItemLeido = { ejercicioId: string; ejercicio: string; grupo: string; series: number; reps: string; descanso: number; carga: string; nota: string };
export type RutinaLeida = { nombre: string; nivel: "Inicial" | "Intermedio" | "Avanzado"; indicaciones: string; dias: { nombre: string; items: ItemLeido[] }[] };

const ESQUEMA_LEER_RUTINA = {
  type: "object",
  properties: {
    nombre: { type: "string" },
    nivel: { type: "string", enum: ["Inicial", "Intermedio", "Avanzado"] },
    indicaciones: { type: "string" },
    dias: {
      type: "array",
      items: {
        type: "object",
        properties: {
          nombre: { type: "string" },
          items: {
            type: "array",
            items: {
              type: "object",
              properties: {
                id: { type: "string" },
                ejercicio: { type: "string" },
                grupo: { type: "string", enum: GRUPOS_IA },
                series: { type: "integer" },
                reps: { type: "string" },
                descanso: { type: "integer" },
                carga: { type: "string" },
                nota: { type: "string" },
              },
              required: ["id", "ejercicio", "grupo", "series", "reps", "descanso", "carga", "nota"],
            },
          },
        },
        required: ["nombre", "items"],
      },
    },
  },
  required: ["nombre", "nivel", "indicaciones", "dias"],
};

export async function leerRutina(gym: string, imagenes: Imagen[], catalogo: EjercicioCatalogo[], forzar?: Forzar): Promise<{ rutina: RutinaLeida; modelo: string; intentos: string[] }> {
  const prompt = `Te paso fotos o capturas de la rutina de gimnasio de una persona. Pasala a JSON copiándola TAL CUAL: mismos días, mismo orden, mismos ejercicios, repeticiones, pesos y notas. No cambies, no completes y no agregues nada que no esté escrito.
Catálogo de ejercicios del gimnasio (id | nombre):
${catalogo.map((e) => `${e.id} | ${e.nombre}`).join("\n")}

Para cada ejercicio:
- "ejercicio": el nombre como figura en la foto.
- "id": si es claramente el mismo ejercicio que uno del catálogo, su id exacto; si no, "".
- "grupo": el grupo muscular principal.
- "series": el número si figura; si no figura, 1.
- "reps": como figura (ej: "10", "9-10", "8 o más", "al fallo · 6-10", "15-25").
- "carga": el peso como figura (ej: "20 kg c/u", "12,5 kg por lado ↑", "Peso corporal", "3 ladrillos (15 kg)"); "" si no figura.
- "descanso" en segundos: 0 si va directo al siguiente ejercicio (primer ejercicio de una superserie o biserie); si no, el descanso indicado en la rutina; si no se indica, 90.
- "nota": todo lo demás escrito para ese ejercicio, corto: superserie (ej: "Superserie 1 · sin descanso, seguí con el siguiente" en el primero y "Superserie 1 · segundo ejercicio" en el segundo), calentamiento (ej: "Calentar: 10 ×5 · 15 ×2 · 17,5 ×1"), pausas, ritmo, straps, flechas de subir/bajar peso.
Para cada día: "nombre" como figura, sumando el día de la semana si está (ej: "A · Pecho y espalda · Lunes").
"indicaciones": las explicaciones generales de la rutina (cómo se hace, descansos, calentamiento, cuándo subir de peso), en pocas líneas separadas por saltos de línea.
"nombre": el título de la rutina. "nivel": Avanzado si es una rutina con cargas altas, al fallo o superseries; si no, Intermedio.
Respondé solo con JSON.`;
  const partes: Parte[] = [{ text: prompt }, ...imagenes.map((i) => ({ inline_data: { mime_type: i.tipo, data: i.datos } }))];
  const { datos, modelo, intentos } = await pedirJSON(gym, partes, ESQUEMA_LEER_RUTINA, 0.1, forzar);
  const ids = new Set(catalogo.map((e) => e.id));
  const num = (v: unknown, min: number, max: number, def: number) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : def;
  };
  const dias = (Array.isArray(datos.dias) ? datos.dias : []).slice(0, 7).map((x, i) => {
    const d = (x ?? {}) as Record<string, unknown>;
    const items = (Array.isArray(d.items) ? d.items : []).slice(0, 25).map((y) => {
      const it = (y ?? {}) as Record<string, unknown>;
      const id = txt(it.id, 80);
      const grupo = txt(it.grupo, 20);
      return {
        ejercicioId: ids.has(id) ? id : "",
        ejercicio: txt(it.ejercicio, 70),
        grupo: GRUPOS_IA.includes(grupo) ? grupo : "Core",
        series: num(it.series, 1, 10, 1),
        reps: txt(it.reps, 30) || "—",
        descanso: num(it.descanso, 0, 600, 90),
        carga: txt(it.carga, 50),
        nota: txt(it.nota, 180),
      };
    }).filter((it) => it.ejercicio || it.ejercicioId);
    return { nombre: txt(d.nombre, 60) || `Día ${String.fromCharCode(65 + i)}`, items };
  }).filter((d) => d.items.length);
  if (!dias.length) throw new ErrorIA("No se encontró una rutina en la foto. Probá con una foto más clara.");
  const nivel = ["Inicial", "Intermedio", "Avanzado"].includes(String(datos.nivel)) ? (datos.nivel as RutinaLeida["nivel"]) : "Intermedio";
  return { rutina: { nombre: txt(datos.nombre, 60) || "Mi rutina", nivel, indicaciones: txt(datos.indicaciones, 900), dias }, modelo, intentos };
}
