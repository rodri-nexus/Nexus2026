// API de la app de gimnasios: /api/gym/<gimnasio>/<acción>
import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { sql, preparar, urlBase } from "@/lib/gym/servidor/db";
import {
  firmar, verificar, nombreCookie, hashClave, claveCorrecta, claveValida,
  bloqueado, anotarFallo, limpiarFallos, type SesionServidor,
} from "@/lib/gym/servidor/sesion";
import {
  GIMNASIOS, existe, leer, cambiosDesde, publico, profe, socio, socioPorDni,
  guardar, instalar, accesos, ahora, ErrorPermiso, type Cambio,
} from "@/lib/gym/servidor/datos";
import { leerFotos, leerRutina, armarRutina, verModelos, ErrorIA, type Imagen, type EjercicioCatalogo } from "@/lib/gym/servidor/ia";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 300;

type Ctx = { params: { gym: string; accion: string } };

const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
const error = (mensaje: string, status = 400) => json({ error: mensaje }, status);

function sesionDe(req: NextRequest, gym: string): SesionServidor | null {
  return verificar(req.cookies.get(nombreCookie(gym))?.value, gym);
}

async function esAdmin(gym: string, ses: SesionServidor | null) {
  if (!ses || ses.tipo !== "staff") return false;
  return (await profe(gym, ses.ref))?.rol === "admin";
}

// Comprueba que la sesión siga siendo válida (el profe o el socio no fue borrado o dado de baja)
async function sesionVigente(gym: string, ses: SesionServidor | null) {
  if (!ses) return null;
  if (ses.tipo === "staff") return (await profe(gym, ses.ref)) ? ses : null;
  const s = await socio(gym, ses.ref);
  return s && !s.baja ? ses : null;
}

async function claveDe(gym: string, quien: string): Promise<string | null> {
  const [f] = await sql()`select hash from gym_claves where gym = ${gym} and quien = ${quien}`;
  return (f?.hash as string) ?? null;
}
async function ponerClave(gym: string, quien: string, pin: string | null) {
  if (pin === null) await sql()`delete from gym_claves where gym = ${gym} and quien = ${quien}`;
  else
    await sql()`insert into gym_claves (gym, quien, hash) values (${gym}, ${quien}, ${hashClave(pin)})
      on conflict (gym, quien) do update set hash = excluded.hash, actualizado = now()`;
}

function conSesion(res: NextResponse, gym: string, ses: Omit<SesionServidor, "exp"> | null) {
  const nombre = nombreCookie(gym);
  if (!ses) res.cookies.set(nombre, "", { path: "/", maxAge: 0 });
  else {
    const { valor, maxAge } = firmar(ses);
    res.cookies.set(nombre, valor, { path: "/", maxAge, httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
  }
  return res;
}

async function cuerpo(req: NextRequest): Promise<Record<string, unknown>> {
  try {
    const b = await req.json();
    return b && typeof b === "object" ? b : {};
  } catch {
    return {};
  }
}

function iguales(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

async function manejar(req: NextRequest, { params }: Ctx, metodo: "GET" | "POST") {
  const { gym, accion } = params;
  if (!GIMNASIOS[gym]) return error("Gimnasio desconocido", 404);
  if (!urlBase()) return error("La base de datos todavía no está conectada", 503);
  await preparar();

  // ——— Estado: datos completos si hay sesión, o lo mínimo para entrar ———
  if (accion === "estado" && metodo === "GET") {
    if (!(await existe(gym))) return json({ instalado: false });
    const ses = await sesionVigente(gym, sesionDe(req, gym));
    const desde = await ahora();
    if (!ses) return conSesion(json({ instalado: true, sesion: null, datos: await publico(gym), desde }), gym, null);
    const datos = await leer(gym, ses);
    const extra = ses.tipo === "staff" ? { accesos: await accesos(gym) } : {};
    return json({
      instalado: true,
      sesion: ses.tipo === "staff" ? { tipo: "staff", profeId: ses.ref } : { tipo: "socio", socioId: ses.ref },
      datos, desde, ...extra,
    });
  }

  if (accion === "cambios" && metodo === "GET") {
    const ses = sesionDe(req, gym);
    if (!ses) return error("Tu sesión terminó", 401);
    const desde = req.nextUrl.searchParams.get("desde");
    if (!desde || isNaN(Date.parse(desde))) return error("Falta desde");
    const nuevo = await ahora();
    const extra = ses.tipo === "staff" ? { accesos: await accesos(gym) } : {};
    return json({ cambios: await cambiosDesde(gym, ses, desde), desde: nuevo, ...extra });
  }

  if (metodo !== "POST") return error("Método no permitido", 405);
  const b = await cuerpo(req);

  // ——— Entrar ———
  if (accion === "entrar") {
    const pin = b.pin;
    if (!claveValida(pin)) return error("Ingresá tu clave");
    let quien: string, ses: Omit<SesionServidor, "exp">;
    if (b.tipo === "staff") {
      const id = String(b.profeId ?? "");
      if (!(await profe(gym, id))) return error("Elegí quién sos");
      quien = `staff:${id}`;
      ses = { gym, tipo: "staff", ref: id };
    } else {
      const dni = String(b.dni ?? "").replace(/\D/g, "");
      const esperaDni = await bloqueado(`${gym}:dni:${dni}`);
      if (esperaDni) return error(`Demasiados intentos. Probá de nuevo en ${esperaDni} minutos.`, 429);
      const s = dni ? await socioPorDni(gym, dni) : null;
      // Mismo mensaje si el DNI no existe o la clave es incorrecta, para no revelar quién es socio
      if (!s) {
        await anotarFallo(`${gym}:dni:${dni}`);
        return error("DNI o clave incorrectos", 401);
      }
      if (s.baja) return error("Tu cuenta está inactiva. Escribinos para volver a activarla.", 403);
      quien = `socio:${s.id}`;
      ses = { gym, tipo: "socio", ref: String(s.id) };
    }
    const llave = `${gym}:${quien}`;
    const espera = await bloqueado(llave);
    if (espera) return error(`Demasiados intentos. Probá de nuevo en ${espera} minutos.`, 429);
    const hash = await claveDe(gym, quien);
    if (!hash) return error(b.tipo === "staff" ? "Todavía no tenés clave. Pedila a la administración." : "Todavía no tenés clave para la app. Pedila en recepción.", 403);
    if (!claveCorrecta(pin, hash)) {
      await anotarFallo(llave);
      return error(b.tipo === "staff" ? "Clave incorrecta" : "DNI o clave incorrectos", 401);
    }
    await limpiarFallos(llave);
    return conSesion(json({ ok: true }), gym, ses);
  }

  if (accion === "salir") return conSesion(json({ ok: true }), gym, null);

  // ——— Instalación inicial (una sola vez, con el código de instalación) ———
  if (accion === "instalar") {
    const codigo = process.env.GYM_CODIGO_INSTALACION;
    if (!codigo || typeof b.codigo !== "string" || !iguales(b.codigo, codigo)) return error("Código incorrecto", 403);
    if (await existe(gym)) return error("Este gimnasio ya está instalado", 409);
    if (!claveValida(b.pin)) return error("La clave tiene que tener de 4 a 6 números");
    const d = GIMNASIOS[gym]();
    const admin = d.profes.find((p) => p.rol === "admin")!;
    await instalar(gym, d);
    await ponerClave(gym, `staff:${admin.id}`, b.pin);
    return json({ ok: true, admin: admin.id });
  }

  const ses = await sesionVigente(gym, sesionDe(req, gym));
  if (!ses) return error("Tu sesión terminó. Volvé a entrar.", 401);
  const admin = await esAdmin(gym, ses);

  // ——— Guardar cambios ———
  if (accion === "guardar") {
    try {
      await guardar(gym, ses, admin, b.cambios as Cambio[]);
    } catch (e) {
      if (e instanceof ErrorPermiso) return error(e.message, 403);
      throw e;
    }
    return json({ ok: true });
  }

  // ——— Claves: la administración pone las del equipo; el equipo, las de los socios; cada uno puede cambiar la suya ———
  if (accion === "clave") {
    const quien = String(b.quien ?? "");
    const pin = b.pin === null ? null : b.pin;
    if (pin !== null && !claveValida(pin)) return error("La clave tiene que tener de 4 a 6 números");
    const m = /^(staff|socio):([\w-]{1,80})$/.exec(quien);
    if (!m) return error("Persona inválida");
    const propia = (ses.tipo === "staff" && quien === `staff:${ses.ref}`) || (ses.tipo === "socio" && quien === `socio:${ses.ref}`);
    if (propia && !admin) {
      const h = await claveDe(gym, quien);
      if (!h || !claveValida(b.actual) || !claveCorrecta(b.actual, h)) return error("La clave actual no es correcta", 403);
      if (pin === null) return error("Tenés que poner una clave");
    } else if (m[1] === "staff") {
      if (!admin) return error("Solo la administración puede cambiar las claves del equipo", 403);
      if (!(await profe(gym, m[2]))) return error("No existe esa persona");
      if (pin === null && m[2] === ses.ref) return error("No podés quitarte tu propia clave");
    } else {
      if (ses.tipo !== "staff") return error("No permitido", 403);
      if (!(await socio(gym, m[2]))) return error("No existe ese socio");
    }
    await ponerClave(gym, quien, pin as string | null);
    return json({ ok: true });
  }

  if (accion === "ia-modelos") {
    if (!admin) return error("No permitido", 403);
    try {
      return json(await verModelos());
    } catch (e) {
      if (e instanceof ErrorIA) return error(e.message, e.status);
      throw e;
    }
  }

  // ——— Armar rutina con IA (solo el equipo) ———
  if (accion === "armar-rutina") {
    if (ses.tipo !== "staff") return error("No permitido", 403);
    const t = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
    const nivel = ["Inicial", "Intermedio", "Avanzado"].includes(String(b.nivel)) ? (b.nivel as "Inicial") : "Inicial";
    const dias = Math.max(1, Math.min(6, Math.round(Number(b.dias)) || 3));
    const minutos = Math.max(20, Math.min(120, Math.round(Number(b.minutos)) || 60));
    const catalogo = await catalogoDe(gym);
    if (catalogo.length < 6) return error("Primero cargá ejercicios en la biblioteca");
    const forzar = admin && typeof b.modelo === "string" && /^[\w.-]{3,60}$/.test(b.modelo) ? { modelo: b.modelo, pensar: "nivel" as const } : undefined;
    try {
      const res = await armarRutina(gym, { objetivo: t(b.objetivo, 120), nivel, dias, minutos, lesiones: t(b.lesiones, 300), indicaciones: t(b.indicaciones, 400), persona: t(b.persona, 120) }, catalogo, forzar);
      return json(admin ? res : { rutina: res.rutina });
    } catch (e) {
      if (e instanceof ErrorIA) return json({ error: e.message, ...(admin ? { intentos: e.intentos } : {}) }, e.status);
      throw e;
    }
  }

  // ——— Leer fotos del cuaderno con IA (solo el equipo) ———
  if (accion === "leer-fotos" || accion === "leer-rutina") {
    if (ses.tipo !== "staff") return error("No permitido", 403);
    const lista = Array.isArray(b.imagenes) ? (b.imagenes as Imagen[]) : [];
    if (!lista.length) return error("Mandá al menos una foto");
    if (lista.length > (accion === "leer-rutina" ? 12 : 6)) return error("Demasiadas fotos por vez");
    for (const im of lista) {
      if (!im || !/^image\/(jpeg|png|webp|heic|heif)$/.test(String(im.tipo)) || typeof im.datos !== "string" || im.datos.length > 1_400_000 || !/^[A-Za-z0-9+/=]+$/.test(im.datos.slice(0, 200)))
        return error("Alguna foto no es válida o es muy grande");
    }
    try {
      // La administración puede probar un modelo puntual (para comparar velocidad)
      const forzar = admin && typeof b.modelo === "string" && /^[\w.-]{3,60}$/.test(b.modelo) ? { modelo: b.modelo, pensar: (["nivel", "presupuesto"].includes(String(b.pensar)) ? b.pensar : null) as "nivel" | "presupuesto" | null } : undefined;
      const imgs = lista.map((im) => ({ tipo: im.tipo, datos: im.datos }));
      if (accion === "leer-rutina") {
        const res = await leerRutina(gym, imgs, await catalogoDe(gym), forzar);
        return json(admin ? res : { rutina: res.rutina });
      }
      const res = await leerFotos(gym, imgs, forzar);
      return json(admin ? res : { socios: res.socios });
    } catch (e) {
      if (e instanceof ErrorIA) return json({ error: e.message, ...(admin ? { intentos: e.intentos } : {}) }, e.status);
      throw e;
    }
  }

  return error("Acción desconocida", 404);
}

async function catalogoDe(gym: string): Promise<EjercicioCatalogo[]> {
  const filas = await sql()`select data from gym_items where gym = ${gym} and tipo = 'ejercicios' and not borrado`;
  return filas
    .map((f) => f.data as Record<string, string>)
    .map((e) => ({ id: String(e.id), nombre: String(e.nombre ?? ""), grupo: String(e.grupo ?? ""), equipo: String(e.equipo ?? "") }))
    .filter((e) => e.id && e.nombre)
    .slice(0, 400);
}

const envolver = (metodo: "GET" | "POST") => async (req: NextRequest, ctx: Ctx) => {
  try {
    return await manejar(req, ctx, metodo);
  } catch (e) {
    console.error("[api gym]", e);
    return error("Hubo un problema en el servidor. Probá de nuevo.", 500);
  }
};
export const GET = envolver("GET");
export const POST = envolver("POST");
