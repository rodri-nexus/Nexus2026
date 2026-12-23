"use client";
// Estado de la app. En la demo se guarda en el navegador (localStorage).
// Para la versión real, `cargar` y `guardar` pasan a hablar con la base de datos y el resto queda igual.

import { useSyncExternalStore } from "react";
import type { Datos, Socio, Plan, Rutina, Pago } from "./tipos";
import { semilla, VERSION } from "./semilla";
import { hoy, periodoActual, periodoDe, mesesEntre, sumarMeses, diasEntre } from "./fechas";

const CLAVE = "powergym-app-v1";
const CLAVE_SESION = "powergym-sesion";

let estado: Datos | null = null;
const oyentes = new Set<() => void>();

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
const avisar = () => oyentes.forEach((f) => f());

export function cambiar(fn: (d: Datos) => void) {
  if (!estado) return;
  const d = structuredClone(estado);
  fn(d);
  estado = d;
  guardar(d);
  avisar();
}

export function reiniciarDemo() {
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
      if (!estado && typeof window !== "undefined") estado = cargar();
      return estado;
    },
    () => null,
  );
}

export const uid = (p = "") => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ——— Sesión ———
export type Sesion = { tipo: "staff"; profeId: string } | { tipo: "socio"; socioId: string };
let sesion: Sesion | null | undefined;
const oyentesSesion = new Set<() => void>();
export function useSesion(): Sesion | null {
  return useSyncExternalStore(
    (f) => {
      oyentesSesion.add(f);
      return () => oyentesSesion.delete(f);
    },
    () => {
      if (sesion === undefined) {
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
  sesion = s;
  try {
    if (s) localStorage.setItem(CLAVE_SESION, JSON.stringify(s));
    else localStorage.removeItem(CLAVE_SESION);
  } catch {}
  oyentesSesion.forEach((f) => f());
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
