// Sesiones firmadas y claves (PIN) guardadas con hash. Solo servidor.
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { sql } from "./db";

export type SesionServidor = { gym: string; tipo: "staff" | "socio"; ref: string; exp: number };

const DIAS_SESION = 30;

function secreto(): string {
  const s = process.env.GYM_SESION_SECRETO;
  if (!s || s.length < 24) throw new Error("Falta GYM_SESION_SECRETO");
  return s;
}

export const nombreCookie = (gym: string) => `pgs_${gym.replace(/[^a-z0-9]/g, "")}`;

export function firmar(s: Omit<SesionServidor, "exp">): { valor: string; maxAge: number } {
  const maxAge = DIAS_SESION * 86400;
  const cuerpo = Buffer.from(JSON.stringify({ ...s, exp: Date.now() + maxAge * 1000 })).toString("base64url");
  const firma = createHmac("sha256", secreto()).update(cuerpo).digest("base64url");
  return { valor: `${cuerpo}.${firma}`, maxAge };
}

export function verificar(valor: string | undefined, gym: string): SesionServidor | null {
  if (!valor) return null;
  const [cuerpo, firma] = valor.split(".");
  if (!cuerpo || !firma) return null;
  const esperada = createHmac("sha256", secreto()).update(cuerpo).digest();
  const dada = Buffer.from(firma, "base64url");
  if (dada.length !== esperada.length || !timingSafeEqual(dada, esperada)) return null;
  try {
    const s = JSON.parse(Buffer.from(cuerpo, "base64url").toString()) as SesionServidor;
    if (s.gym !== gym || s.exp < Date.now()) return null;
    return s;
  } catch {
    return null;
  }
}

// ——— Claves ———
export function hashClave(pin: string): string {
  const sal = randomBytes(16);
  const h = scryptSync(pin, sal, 32);
  return `s1$${sal.toString("base64url")}$${h.toString("base64url")}`;
}
export function claveCorrecta(pin: string, guardado: string): boolean {
  const [v, sal, h] = guardado.split("$");
  if (v !== "s1" || !sal || !h) return false;
  const calc = scryptSync(pin, Buffer.from(sal, "base64url"), 32);
  const esp = Buffer.from(h, "base64url");
  return calc.length === esp.length && timingSafeEqual(calc, esp);
}
export const claveValida = (pin: unknown): pin is string => typeof pin === "string" && /^\d{4,6}$/.test(pin);

// ——— Freno a los intentos fallidos (5 errores: 15 minutos de espera) ———
const MAX_FALLOS = 5;
const ESPERA_MIN = 15;

export async function bloqueado(clave: string): Promise<number> {
  const [f] = await sql()`select fallos, desde from gym_intentos where clave = ${clave}`;
  if (!f) return 0;
  const pasaron = (Date.now() - new Date(f.desde).getTime()) / 60000;
  if (pasaron > ESPERA_MIN) return 0;
  return f.fallos >= MAX_FALLOS ? Math.ceil(ESPERA_MIN - pasaron) : 0;
}
export async function anotarFallo(clave: string) {
  await sql()`insert into gym_intentos (clave, fallos, desde) values (${clave}, 1, now())
    on conflict (clave) do update set
      fallos = case when gym_intentos.desde < now() - interval '15 minutes' then 1 else gym_intentos.fallos + 1 end,
      desde = case when gym_intentos.desde < now() - interval '15 minutes' then now() else gym_intentos.desde end`;
}
export async function limpiarFallos(clave: string) {
  await sql()`delete from gym_intentos where clave = ${clave}`;
}
