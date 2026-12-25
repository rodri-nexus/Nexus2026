"use client";
// Estado de la app. Dos modos con las mismas pantallas:
// - demo: los datos de ejemplo se guardan en el navegador (localStorage).
// - real: los datos viven en la base del gimnasio; cada cambio se manda al servidor
//   y cada 15 segundos se traen los cambios que hicieron los demás.

import { useSyncExternalStore } from "react";
import type { Datos, Socio, Plan, Rutina, Pago, PlanNutricion, GrupoMuscular } from "./tipos";
import { semilla, VERSION } from "./semilla";
import { hoy, periodoActual, periodoDe, mesesEntre, sumarMeses, diasEntre } from "./fechas";

const CLAVE = "powergym-app-v1";
const CLAVE_SESION = "powergym-sesion";

type Modo = { tipo: "demo" } | { tipo: "real"; gym: string };
let modo: Modo = { tipo: "demo" };
export const esReal = () => modo.tipo === "real";

export type Conexion = "cargando" | "listo" | "sin-instalar" | "sin-base" | "error";
let conexion: Conexion = "listo";
let accesos: string[] = [];
let estado: Datos | null = null;
const oyentes = new Set<() => void>();
const avisar = () => oyentes.forEach((f) => f());

let avisoError: (m: string) => void = () => {};
export const configurarAvisos = (f: (m: string) => void) => (avisoError = f);

function cargar(): Datos {
  try {
    const raw = localStorage.getItem(CLAVE);
    if (raw) {
      const d = JSON.parse(raw) as Datos;
      if (d.version === VERSION) return d;
    }
  } catch {}
  const d = semilla();
  guardar(d);
  return d;
}
function guardar(d: Datos) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(d));
  } catch {}
}

export function cambiar(fn: (d: Datos) => void) {
  if (!estado) return;
  const d = structuredClone(estado);
  fn(d);
  estado = d;
  if (modo.tipo === "demo") guardar(d);
  else {
    const c = diferencias(d);
    if (c.length) encolar(c);
    guardarCopia();
  }
  avisar();
}

export function reiniciarDemo() {
  if (modo.tipo !== "demo") return;
  estado = semilla();
  guardar(estado);
  avisar();
}

const suscribir = (f: () => void) => {
  oyentes.add(f);
  return () => oyentes.delete(f);
};

export function useDatos(): Datos | null {
  return useSyncExternalStore(
    suscribir,
    () => {
      if (!estado && modo.tipo === "demo" && typeof window !== "undefined") estado = cargar();
      return estado;
    },
    () => null,
  );
}
export const useConexion = () => useSyncExternalStore(suscribir, () => conexion, () => "cargando" as Conexion);
export const useAccesos = () => useSyncExternalStore(suscribir, () => accesos, () => accesos);

export const uid = (p = "") => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ——— Sesión ———
export type Sesion = { tipo: "staff"; profeId: string } | { tipo: "socio"; socioId: string };
let sesion: Sesion | null | undefined;
const oyentesSesion = new Set<() => void>();
const avisarSesion = () => oyentesSesion.forEach((f) => f());
export function useSesion(): Sesion | null {
  return useSyncExternalStore(
    (f) => {
      oyentesSesion.add(f);
      return () => oyentesSesion.delete(f);
    },
    () => {
      if (sesion === undefined && modo.tipo === "demo") {
        try {
          sesion = JSON.parse(localStorage.getItem(CLAVE_SESION) || "null");
        } catch {
          sesion = null;
        }
      }
      return sesion ?? null;
    },
    () => null,
  );
}
export function entrar(s: Sesion | null) {
  if (modo.tipo === "real") {
    if (s === null) void salirReal();
    return;
  }
  sesion = s;
  try {
    if (s) localStorage.setItem(CLAVE_SESION, JSON.stringify(s));
    else localStorage.removeItem(CLAVE_SESION);
  } catch {}
  avisarSesion();
}

// ——— Versión real: conexión con el servidor ———
const COLECCIONES = [
  "profes", "planes", "socios", "pagos", "ingresos", "clases", "reservas",
  "ejercicios", "rutinas", "asignaciones", "registros", "evaluaciones", "avisos",
  "nutricion", "productos", "pedidos",
] as const;
type Col = (typeof COLECCIONES)[number];
type Item = Record<string, unknown>;
type Cambio = { tipo: Col | "ajustes"; id: string; data: Item | null };
const claveDe = (tipo: Col, it: Item) => (tipo === "asignaciones" ? String(it.socioId) : String(it.id));

let desde = "";
let firmas = new Map<string, Map<string, string>>();
let sondeo: ReturnType<typeof setInterval> | null = null;

// ——— Sin conexión ———
// La última copia de los datos y los cambios sin enviar se guardan en el celular.
// Sin internet la app sigue andando con esa copia; los cambios se mandan solos cuando vuelve la conexión.
let enCola: Cambio[] = [];
let enviando: Promise<void> | null = null;
export type Red = { sinRed: boolean; pendientes: number };
let red: Red = { sinRed: false, pendientes: 0 };
export const useRed = () => useSyncExternalStore(suscribir, () => red, () => red);
function ponerRed(sinRed: boolean) {
  if (red.sinRed !== sinRed || red.pendientes !== enCola.length) red = { sinRed, pendientes: enCola.length };
}
const claveLocal = (q: string) => `powergym-${q}-${modo.tipo === "real" ? modo.gym : "demo"}`;
let copiaTimer: ReturnType<typeof setTimeout> | null = null;
function guardarCopia() {
  if (modo.tipo !== "real" || copiaTimer) return;
  copiaTimer = setTimeout(() => {
    copiaTimer = null;
    if (!estado) return;
    try {
      localStorage.setItem(claveLocal("copia"), JSON.stringify({ datos: estado, sesion, accesos, desde }));
    } catch {}
  }, 700);
}
function leerCopia(): { datos: Datos; sesion: Sesion | null; accesos: string[]; desde: string } | null {
  try {
    return JSON.parse(localStorage.getItem(claveLocal("copia")) || "null");
  } catch {
    return null;
  }
}
function guardarCola() {
  try {
    if (enCola.length) localStorage.setItem(claveLocal("cola"), JSON.stringify(enCola));
    else localStorage.removeItem(claveLocal("cola"));
  } catch {}
}
function leerCola(): Cambio[] {
  try {
    return JSON.parse(localStorage.getItem(claveLocal("cola")) || "[]");
  } catch {
    return [];
  }
}
// Aplica una lista de cambios sobre los datos (sin tocar las firmas)
function aplicar(base: Datos, lista: Cambio[]): Datos {
  const d = { ...base } as unknown as Record<string, unknown>;
  for (const c of lista) {
    if (c.tipo === "ajustes") {
      if (c.data) d.ajustes = c.data;
      continue;
    }
    const arr = ((d[c.tipo] as Item[]) ?? []).filter((it) => claveDe(c.tipo as Col, it) !== c.id);
    if (c.data) arr.push(c.data);
    d[c.tipo] = arr;
  }
  return d as unknown as Datos;
}

const api = (accion: string) => `/api/gym/${modo.tipo === "real" ? modo.gym : ""}/${accion}`;

async function pedir(accion: string, opciones?: { cuerpo?: unknown; query?: string }) {
  const r = await fetch(api(accion) + (opciones?.query ?? ""), {
    method: opciones?.cuerpo !== undefined ? "POST" : "GET",
    headers: opciones?.cuerpo !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: opciones?.cuerpo !== undefined ? JSON.stringify(opciones.cuerpo) : undefined,
    cache: "no-store",
    credentials: "same-origin",
    // Con señal débil (gimnasio) no esperar para siempre: si tarda, se usa la copia del celular
    signal: /^(leer-|armar-)/.test(accion) ? undefined : AbortSignal.timeout(9000),
  });
  let data: Record<string, unknown> = {};
  try {
    data = await r.json();
  } catch {}
  return { ok: r.ok, status: r.status, data };
}

function tomarFirmas(d: Datos) {
  firmas = new Map([["ajustes", new Map([["gym", JSON.stringify(d.ajustes)]])]]);
  const r = d as unknown as Record<Col, Item[]>;
  for (const c of COLECCIONES) {
    const m = new Map<string, string>();
    for (const it of r[c]) m.set(claveDe(c, it), JSON.stringify(it));
    firmas.set(c, m);
  }
}

function diferencias(d: Datos): Cambio[] {
  const out: Cambio[] = [];
  const aj = JSON.stringify(d.ajustes);
  if (firmas.get("ajustes")?.get("gym") !== aj) {
    out.push({ tipo: "ajustes", id: "gym", data: d.ajustes as unknown as Item });
    firmas.set("ajustes", new Map([["gym", aj]]));
  }
  const r = d as unknown as Record<Col, Item[]>;
  for (const c of COLECCIONES) {
    const viejo = firmas.get(c) ?? new Map<string, string>();
    const nuevo = new Map<string, string>();
    const items = new Map<string, Item>();
    for (const it of r[c]) {
      const k = claveDe(c, it);
      nuevo.set(k, JSON.stringify(it));
      items.set(k, it);
    }
    nuevo.forEach((s, k) => {
      if (viejo.get(k) !== s) out.push({ tipo: c, id: k, data: items.get(k)! });
    });
    viejo.forEach((_, k) => {
      if (!nuevo.has(k)) out.push({ tipo: c, id: k, data: null });
    });
    firmas.set(c, nuevo);
  }
  return out;
}

function encolar(cambios: Cambio[]) {
  // Si un mismo registro cambia dos veces antes de enviarse, queda solo el último cambio
  const nuevos = new Set(cambios.map((c) => c.tipo + "|" + c.id));
  enCola = enCola.filter((c) => !nuevos.has(c.tipo + "|" + c.id)).concat(cambios);
  guardarCola();
  ponerRed(red.sinRed);
  void enviar();
}

function enviar(): Promise<void> {
  if (enviando) return enviando;
  enviando = (async () => {
    while (enCola.length && modo.tipo === "real") {
      const lote = enCola.slice();
      let r: Awaited<ReturnType<typeof pedir>>;
      try {
        r = await pedir("guardar", { cuerpo: { cambios: lote } });
      } catch {
        ponerRed(true); // sin internet: quedan guardados y se reintenta solo
        break;
      }
      if (r.ok) {
        enCola = enCola.filter((c) => !lote.includes(c));
        guardarCola();
        ponerRed(false);
        continue;
      }
      if (r.status === 401) {
        avisoError("Tu sesión terminó. Volvé a entrar: tus cambios se envían después.");
        break;
      }
      if (r.status < 500) {
        enCola = enCola.filter((c) => !lote.includes(c));
        guardarCola();
        avisoError(String(r.data.error ?? "No se pudo guardar"));
        enviando = null;
        await recargar();
        return;
      }
      ponerRed(false);
      break; // el servidor falló: se reintenta en el próximo ciclo
    }
    ponerRed(red.sinRed);
    avisar();
  })().finally(() => {
    enviando = null;
  });
  return enviando;
}

export async function recargar() {
  if (modo.tipo !== "real") return;
  if (!enCola.length) enCola = leerCola();
  // Abrir al instante con la copia del celular; cuando contesta el servidor se reemplaza por lo último
  if (!estado) {
    const c = leerCopia();
    if (c?.datos) {
      estado = enCola.length ? aplicar(c.datos, enCola) : c.datos;
      sesion = c.sesion ?? null;
      accesos = c.accesos ?? [];
      desde = c.desde || "";
      tomarFirmas(estado);
      conexion = "listo";
      avisar();
      avisarSesion();
    }
  }
  try {
    const r = await pedir("estado");
    ponerRed(false);
    if (r.status === 503) conexion = "sin-base";
    else if (!r.ok) conexion = "error";
    else if (r.data.instalado === false) conexion = "sin-instalar";
    else {
      // Los cambios hechos sin conexión se suman encima de lo que trae el servidor
      estado = enCola.length ? aplicar(r.data.datos as Datos, enCola) : (r.data.datos as Datos);
      sesion = (r.data.sesion as Sesion | null) ?? null;
      accesos = (r.data.accesos as string[]) ?? [];
      desde = String(r.data.desde);
      tomarFirmas(estado);
      conexion = "listo";
      guardarCopia();
      if (enCola.length && sesion) void enviar();
    }
  } catch {
    // Sin internet: seguimos con la última copia guardada en el celular
    ponerRed(true);
    if (!estado) {
      const c = leerCopia();
      if (c?.datos) {
        estado = enCola.length ? aplicar(c.datos, enCola) : c.datos;
        sesion = c.sesion ?? null;
        accesos = c.accesos ?? [];
        desde = c.desde || "";
        tomarFirmas(estado);
        conexion = "listo";
      } else conexion = "error";
    }
  }
  avisar();
  avisarSesion();
}

async function traerCambios() {
  if (modo.tipo !== "real" || !sesion || !estado) return;
  if (enCola.length) return void enviar();
  if (!desde) return void recargar();
  try {
    const r = await pedir("cambios", { query: `?desde=${encodeURIComponent(desde)}` });
    if (r.status === 401) return void recargar();
    if (red.sinRed) {
      ponerRed(false);
      avisar();
    }
    if (!r.ok || enCola.length || enviando || !estado) return;
    desde = String(r.data.desde);
    if (r.data.accesos) accesos = r.data.accesos as string[];
    const lista = (r.data.cambios as Cambio[]) ?? [];
    let tocado = false;
    const d = { ...estado } as unknown as Record<string, unknown>;
    for (const c of lista) {
      if (c.tipo === "ajustes") {
        if (c.data && firmas.get("ajustes")?.get("gym") !== JSON.stringify(c.data)) {
          d.ajustes = c.data;
          firmas.set("ajustes", new Map([["gym", JSON.stringify(c.data)]]));
          tocado = true;
        }
        continue;
      }
      const f = firmas.get(c.tipo)!;
      const s = c.data ? JSON.stringify(c.data) : null;
      if ((f.get(c.id) ?? null) === s) continue;
      const arr = (d[c.tipo] as Item[]).filter((it) => claveDe(c.tipo as Col, it) !== c.id);
      if (c.data) {
        arr.push(c.data);
        f.set(c.id, s!);
      } else f.delete(c.id);
      d[c.tipo] = arr;
      tocado = true;
    }
    if (tocado) {
      estado = d as unknown as Datos;
      guardarCopia();
    }
    avisar();
  } catch {
    if (!red.sinRed) {
      ponerRed(true);
      avisar();
    }
  }
}

// Se llama desde la página real: cambia a modo servidor para ese gimnasio
export function usarServidor(gym: string) {
  if (typeof window === "undefined" || (modo.tipo === "real" && modo.gym === gym)) return;
  modo = { tipo: "real", gym };
  estado = null;
  sesion = null;
  accesos = [];
  conexion = "cargando";
  void recargar();
  if (!sondeo) {
    sondeo = setInterval(() => document.visibilityState === "visible" && void traerCambios(), 15000);
    document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && void traerCambios());
    window.addEventListener("online", () => void (estado ? traerCambios() : recargar()));
    window.addEventListener("offline", () => {
      ponerRed(true);
      avisar();
    });
  }
}

export async function entrarReal(datos: { tipo: "staff"; profeId: string; pin: string } | { tipo: "socio"; dni: string; pin: string }): Promise<string | null> {
  try {
    const r = await pedir("entrar", { cuerpo: datos });
    if (!r.ok) return String(r.data.error ?? "No se pudo entrar");
    await recargar();
    return null;
  } catch {
    return "Sin conexión. Probá de nuevo.";
  }
}

async function salirReal() {
  await enviar();
  try {
    await pedir("salir", { cuerpo: {} });
  } catch {}
  sesion = null;
  await recargar();
}

// quien: "staff:<id>" o "socio:<id>". pin null: quitar la clave
export async function ponerClave(quien: string, pin: string | null, actual?: string): Promise<string | null> {
  try {
    const r = await pedir("clave", { cuerpo: { quien, pin, actual } });
    if (!r.ok) return String(r.data.error ?? "No se pudo guardar la clave");
    accesos = pin === null ? accesos.filter((q) => q !== quien) : Array.from(new Set([...accesos, quien]));
    avisar();
    return null;
  } catch {
    return "Sin conexión. Probá de nuevo.";
  }
}

export async function instalarGym(codigo: string, pin: string): Promise<string | null> {
  try {
    const r = await pedir("instalar", { cuerpo: { codigo, pin } });
    if (!r.ok) return String(r.data.error ?? "No se pudo instalar");
    await recargar();
    return null;
  } catch {
    return "Sin conexión. Probá de nuevo.";
  }
}

// ——— Leer fotos del cuaderno (IA en el servidor; en la demo devuelve un ejemplo) ———
export type SocioLeido = { nombre: string; apellido: string; dni: string; telefono: string; nacimiento: string; plan: string; pago: string; notas: string; dudoso: boolean };
export async function leerFotos(imagenes: { tipo: string; datos: string }[]): Promise<{ socios?: SocioLeido[]; error?: string; ejemplo?: boolean }> {
  if (modo.tipo !== "real") {
    await new Promise((r) => setTimeout(r, 2200));
    const e = (nombre: string, apellido: string, dni: string, telefono: string, plan: string, pago: string, notas = "", dudoso = false): SocioLeido => ({ nombre, apellido, dni, telefono, nacimiento: "", plan, pago, notas, dudoso });
    return {
      ejemplo: true,
      socios: [
        e("Valentina", "Acosta", "41258963", "3434567812", "3 veces", "dic $26.000"),
        e("Martín", "Benítez", "38741025", "3435129874", "Pase libre", "dic $32.000"),
        e("Carolina", "Ruiz", "", "3436025511", "Funcional", "nov", "Rodilla derecha", true),
        e("Lucas", "Ferreyra", "43002871", "", "2 veces", "dic $22.000"),
      ],
    };
  }
  try {
    const r = await pedir("leer-fotos", { cuerpo: { imagenes } });
    if (!r.ok) return { error: String(r.data.error ?? "No se pudieron leer las fotos") };
    return { socios: (r.data.socios as SocioLeido[]) ?? [] };
  } catch {
    return { error: "Sin conexión o tardó demasiado. Probá con menos fotos." };
  }
}

// ——— Rutina desde fotos (se copia tal cual) ———
export type ItemLeido = { ejercicioId: string; ejercicio: string; grupo: GrupoMuscular; series: number; reps: string; descanso: number; carga: string; nota: string };
export type RutinaLeida = { nombre: string; nivel: Rutina["nivel"]; indicaciones: string; dias: { nombre: string; items: ItemLeido[] }[] };

export async function leerRutinaFotos(imagenes: { tipo: string; datos: string }[]): Promise<{ rutina?: RutinaLeida; error?: string; ejemplo?: boolean }> {
  if (modo.tipo !== "real") {
    await new Promise((r) => setTimeout(r, 2200));
    const i = (ejercicio: string, grupo: GrupoMuscular, reps: string, carga: string, nota = "", descanso = 90): ItemLeido => ({ ejercicioId: "", ejercicio, grupo, series: 1, reps, descanso, carga, nota });
    return {
      ejemplo: true,
      rutina: {
        nombre: "Rutina de ejemplo · superseries",
        nivel: "Avanzado",
        indicaciones: "Superserie: el primero al fallo y sin descansar pasás al segundo.\nDescanso: 1 a 2 minutos entre superseries.",
        dias: [
          { nombre: "A · Pecho y espalda · Lunes", items: [i("Aperturas con mancuernas", "Pecho", "10", "20 kg c/u", "Superserie 1 · sin descanso, seguí con el siguiente", 0), i("Press banca inclinado", "Pecho", "8", "12,5 kg por lado", "Superserie 1 · segundo ejercicio"), i("Abdominales", "Core", "15-25", "Disco de 15 kg")] },
          { nombre: "B · Piernas · Miércoles", items: [i("Extensiones de piernas", "Piernas", "18-20", "45 kg", "Superserie 1 · sin descanso, seguí con el siguiente", 0), i("Sentadilla en Smith con topes", "Piernas", "12 o más", "25 kg por lado", "Superserie 1 · segundo ejercicio")] },
        ],
      },
    };
  }
  try {
    const r = await pedir("leer-rutina", { cuerpo: { imagenes } });
    if (!r.ok) return { error: String(r.data.error ?? "No se pudo leer la rutina") };
    return { rutina: r.data.rutina as RutinaLeida };
  } catch {
    return { error: "Sin conexión o tardó demasiado. Probá de nuevo." };
  }
}

// ——— Rutinas con IA (en el servidor; en la demo se arma con reglas simples) ———
export type PedidoRutina = { objetivo: string; nivel: Rutina["nivel"]; dias: number; minutos: number; lesiones: string; indicaciones: string; persona: string };
export type RutinaIA = { nombre: string; objetivo: string; nivel: Rutina["nivel"]; explicacion: string; dias: Rutina["dias"] };

function rutinaDemo(d: Datos, p: PedidoRutina, variante: number): RutinaIA {
  const evitar: RegExp[] = [];
  const l = p.lesiones.toLowerCase();
  if (/rodilla|menisco|ligamento/.test(l)) evitar.push(/sentadilla|estocada|zancada|salto|búlgara|bulgara/i);
  if (/hombro|manguito/.test(l)) evitar.push(/militar|vuelo|press banca|fondos|dominada/i);
  if (/lumbar|espalda baja|hernia|columna/.test(l)) evitar.push(/peso muerto|buenos días|remo con barra/i);
  const ok = d.ejercicios.filter((e) => !evitar.some((r) => r.test(e.nombre)));
  const SPLITS: Record<number, [string, GrupoMuscular[]][]> = {
    1: [["Full body", ["Piernas", "Espalda", "Pecho", "Glúteos", "Hombros", "Core"]]],
    2: [["Día A · Tren inferior y core", ["Piernas", "Glúteos", "Core", "Piernas"]], ["Día B · Tren superior", ["Espalda", "Pecho", "Hombros", "Brazos"]]],
    3: [["Día A · Piernas y glúteos", ["Piernas", "Glúteos", "Piernas", "Core"]], ["Día B · Espalda y brazos", ["Espalda", "Espalda", "Brazos", "Core"]], ["Día C · Pecho y hombros", ["Pecho", "Hombros", "Pecho", "Brazos", "Cardio"]]],
    4: [["Día A · Tren inferior", ["Piernas", "Glúteos", "Piernas", "Core"]], ["Día B · Tren superior", ["Espalda", "Pecho", "Hombros", "Brazos"]], ["Día C · Glúteos y core", ["Glúteos", "Piernas", "Core", "Cardio"]], ["Día D · Tren superior", ["Pecho", "Espalda", "Hombros", "Brazos"]]],
  };
  const base = SPLITS[Math.min(4, p.dias)] ?? SPLITS[4];
  const dias = Array.from({ length: p.dias }, (_, i) => base[i % base.length]);
  const fuerza = /masa|fuerza|músculo|musculo|hipertrofia/i.test(p.objetivo);
  const bajar = /bajar|grasa|peso|tonific|resistencia/i.test(p.objetivo);
  const series = p.nivel === "Inicial" ? 3 : p.nivel === "Avanzado" ? 4 : fuerza ? 4 : 3;
  const reps = fuerza ? "8-10" : bajar ? "12-15" : "10-12";
  const descanso = fuerza ? 90 : bajar ? 45 : 60;
  const cant = Math.max(3, Math.min(9, Math.round(p.minutos / 8)));
  return {
    nombre: `${p.objetivo ? p.objetivo.split(" ").slice(0, 3).join(" ") : "Rutina"} · ${p.dias} días`,
    objetivo: p.objetivo,
    nivel: p.nivel,
    explicacion: `Rutina de ${p.dias} ${p.dias === 1 ? "día" : "días"} con ${cant} ejercicios por sesión, ${series} series de ${reps} y ${descanso} s de descanso${evitar.length ? ". Se dejaron afuera ejercicios que pueden molestar por la lesión indicada" : ""}.`,
    dias: dias.map(([nombre, grupos], di) => {
      const usados = new Set<string>();
      const items: Rutina["dias"][number]["items"] = [];
      for (let k = 0; items.length < cant && k < cant * 3; k++) {
        const g = grupos[k % grupos.length];
        const del = ok.filter((e) => e.grupo === g && !usados.has(e.id));
        if (!del.length) continue;
        const e = del[(k + di + variante * 3) % del.length];
        usados.add(e.id);
        items.push({ ejercicioId: e.id, series: g === "Cardio" ? 1 : series, reps: g === "Cardio" ? "10 min" : g === "Core" ? "15" : reps, descanso: g === "Cardio" ? 0 : descanso, carga: "", nota: "" });
      }
      return { nombre, items };
    }),
  };
}

export async function armarRutinaIA(d: Datos, p: PedidoRutina, variante = 0): Promise<{ rutina?: RutinaIA; error?: string; ejemplo?: boolean }> {
  if (modo.tipo !== "real") {
    await new Promise((r) => setTimeout(r, 1800));
    return { rutina: rutinaDemo(d, p, variante), ejemplo: true };
  }
  try {
    const r = await pedir("armar-rutina", { cuerpo: p });
    if (!r.ok) return { error: String(r.data.error ?? "No se pudo armar la rutina") };
    return { rutina: r.data.rutina as RutinaIA };
  } catch {
    return { error: "Sin conexión o tardó demasiado. Probá de nuevo." };
  }
}

// ——— Consultas ———
export const nombreCompleto = (s: Socio) => `${s.nombre} ${s.apellido}`;
export const iniciales = (s: { nombre: string; apellido?: string }) => (s.nombre[0] + (s.apellido?.[0] ?? "")).toUpperCase();
export const planDe = (d: Datos, s: Socio): Plan | undefined => d.planes.find((p) => p.id === s.planId);

export type EstadoCuota = {
  tipo: "al-dia" | "pendiente" | "recargo" | "vencido" | "baja";
  texto: string;
  recargo: number;
  adeudados: string[]; // períodos impagos
  aCobrar: number;
  ultimo: string | null;
};

export function estadoCuota(d: Datos, s: Socio, fecha = hoy()): EstadoCuota {
  const P = periodoDe(fecha);
  const pagos = d.pagos.filter((p) => p.socioId === s.id);
  const ultimo = pagos.reduce<string | null>((m, p) => (!m || p.periodo > m ? p.periodo : m), null);
  if (s.baja) return { tipo: "baja", texto: "De baja", recargo: 0, adeudados: [], aCobrar: 0, ultimo };
  const plan = planDe(d, s);
  const precio = plan?.precio ?? 0;
  const pagados = new Set(pagos.map((p) => p.periodo));
  const desde = periodoDe(s.alta);
  const adeudados: string[] = [];
  for (let k = 0; k <= mesesEntre(desde, P); k++) {
    const per = sumarMeses(desde, k);
    if (!pagados.has(per) && (!ultimo || per > ultimo || per === P)) adeudados.push(per);
  }
  if (!adeudados.length) return { tipo: "al-dia", texto: ultimo && ultimo > P ? "Adelantado" : "Al día", recargo: 0, adeudados, aCobrar: 0, ultimo };
  const A = d.ajustes;
  const dia = Number(fecha.slice(8, 10));
  const recargoMes = dia >= A.recargo2.desde ? A.recargo2.pct : dia >= A.recargo1.desde ? A.recargo1.pct : 0;
  const aCobrar = adeudados.reduce((t, per) => t + Math.round((precio * (1 + (per === P ? recargoMes : A.recargo2.pct) / 100)) / 100) * 100, 0);
  if (adeudados.length > 1 || adeudados[0] !== P)
    return { tipo: "vencido", texto: adeudados.length > 1 ? `Debe ${adeudados.length} meses` : "Debe el mes pasado", recargo: A.recargo2.pct, adeudados, aCobrar, ultimo };
  if (recargoMes) return { tipo: "recargo", texto: `Recargo ${recargoMes} %`, recargo: recargoMes, adeudados, aCobrar, ultimo };
  return { tipo: "pendiente", texto: `Vence el ${A.diaLimite}`, recargo: 0, adeudados, aCobrar, ultimo };
}

export function ultimoIngreso(d: Datos, socioId: string) {
  let u: string | null = null;
  for (const i of d.ingresos) if (i.socioId === socioId && (!u || i.fecha > u)) u = i.fecha;
  return u;
}
export function diasSinVenir(d: Datos, s: Socio) {
  const u = ultimoIngreso(d, s.id);
  return u ? diasEntre(u, hoy()) : diasEntre(s.alta, hoy());
}
export function rutinaDe(d: Datos, socioId: string): Rutina | undefined {
  const a = [...d.asignaciones].filter((x) => x.socioId === socioId).sort((x, y) => (x.desde < y.desde ? 1 : -1))[0];
  return a ? d.rutinas.find((r) => r.id === a.rutinaId) : undefined;
}
export function nutricionDe(d: Datos, socioId: string): PlanNutricion | undefined {
  const s = d.socios.find((x) => x.id === socioId);
  if (!s?.nutricionId) return undefined;
  return d.nutricion.find((n) => n.id === s.nutricionId);
}

// Reservas de una clase en un día, por orden de llegada: las primeras `cupo` tienen lugar, el resto espera
export function anotados(d: Datos, claseId: string, fecha: string) {
  const c = d.clases.find((x) => x.id === claseId);
  const lista = d.reservas
    .filter((r) => r.claseId === claseId && r.fecha === fecha)
    .sort((a, b) => ((a.creado ?? a.id) < (b.creado ?? b.id) ? -1 : 1));
  const cupo = c?.cupo ?? 0;
  return { confirmadas: lista.slice(0, cupo), espera: lista.slice(cupo), lista, cupo };
}

// Cuánto avanzó el socio hacia su meta según la última evaluación (0 a 1)
export function progresoMeta(d: Datos, s: Socio) {
  if (!s.meta) return null;
  const evals = d.evaluaciones.filter((e) => e.socioId === s.id).sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  const ult = evals[evals.length - 1];
  const valor = ult ? (s.meta.medida === "peso" ? ult.peso : s.meta.medida === "cintura" ? ult.cintura : ult.grasa) : null;
  const actual = valor ?? s.meta.desde;
  const total = s.meta.objetivo - s.meta.desde;
  const avance = total === 0 ? 1 : Math.max(0, Math.min(1, (actual - s.meta.desde) / total));
  const unidad = s.meta.medida === "grasa" ? "%" : s.meta.medida === "peso" ? "kg" : "cm";
  const nombre = s.meta.medida === "peso" ? "Peso" : s.meta.medida === "cintura" ? "Cintura" : "% de grasa";
  return { actual, avance, unidad, nombre, falta: Math.round((s.meta.objetivo - actual) * 10) / 10 };
}

export function racha(d: Datos, socioId: string) {
  // Semanas seguidas (hasta esta) con al menos un ingreso
  const fechas = new Set(d.ingresos.filter((i) => i.socioId === socioId).map((i) => i.fecha));
  let semanas = 0;
  const h = new Date();
  const lunes = new Date(h);
  lunes.setDate(h.getDate() - ((h.getDay() + 6) % 7));
  for (let w = 0; w < 52; w++) {
    let hay = false;
    for (let k = 0; k < 7; k++) {
      const f = new Date(lunes);
      f.setDate(lunes.getDate() - w * 7 + k);
      const t = `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, "0")}-${String(f.getDate()).padStart(2, "0")}`;
      if (fechas.has(t)) hay = true;
    }
    if (hay) semanas++;
    else if (w > 0) break;
  }
  return semanas;
}
export function ingresosDelMes(d: Datos, periodo = periodoActual()) {
  return d.pagos.filter((p) => periodoDe(p.fecha) === periodo).reduce((t, p) => t + p.monto, 0);
}

export function mensajeRecordatorio(d: Datos, s: Socio, e: EstadoCuota) {
  const alias = d.ajustes.alias ? ` Podés transferir al alias ${d.ajustes.alias}.` : "";
  const monto = "$" + e.aCobrar.toLocaleString("es-AR");
  if (e.tipo === "pendiente") return `¡Hola ${s.nombre}! 💜 Te recordamos que la cuota de ${d.ajustes.gimnasio} se abona hasta el ${d.ajustes.diaLimite}. El valor es ${monto}.${alias} ¡Gracias!`;
  if (e.tipo === "recargo") return `¡Hola ${s.nombre}! 💜 Te escribimos de ${d.ajustes.gimnasio}: la cuota de este mes todavía figura pendiente, con el recargo queda en ${monto}.${alias} Si ya la pagaste, avisanos así la marcamos. ¡Gracias!`;
  return `¡Hola ${s.nombre}! 💜 Te escribimos de ${d.ajustes.gimnasio}: te figuran ${e.adeudados.length > 1 ? e.adeudados.length + " cuotas" : "la cuota del mes pasado"} sin abonar, en total ${monto}.${alias} Cualquier cosa escribinos y lo charlamos. ¡Te esperamos!`;
}
export const linkWhatsapp = (tel: string, texto: string) => {
  const n = tel.replace(/\D/g, "");
  const num = n ? (n.startsWith("54") ? n : "549" + n) : "";
  return `https://wa.me/${num}?text=${encodeURIComponent(texto)}`;
};

export function registrarPago(p: Omit<Pago, "id">) {
  cambiar((d) => {
    d.pagos.push({ ...p, id: uid("pg") });
  });
}
