// Lectura y escritura de los datos de un gimnasio, con lo que puede ver y cambiar cada persona. Solo servidor.
import type { Datos, Profe } from "../tipos";
import { base } from "../semilla";
import { sql, preparar } from "./db";
import type { SesionServidor } from "./sesion";

export const COLECCIONES = [
  "profes", "planes", "socios", "pagos", "ingresos", "clases", "reservas",
  "ejercicios", "rutinas", "asignaciones", "registros", "evaluaciones", "avisos",
  "nutricion", "productos", "pedidos",
] as const;
export type Coleccion = (typeof COLECCIONES)[number];
export type Tipo = Coleccion | "ajustes";
export type Cambio = { tipo: Tipo; id: string; data: unknown | null };

// Gimnasios habilitados y con qué datos arrancan
export const GIMNASIOS: Record<string, () => Datos> = { "power-gym": base };

type Item = Record<string, unknown>;
export const claveDe = (tipo: Tipo, item: Item): string =>
  tipo === "ajustes" ? "gym" : tipo === "asignaciones" ? String(item.socioId) : String(item.id);

const DIAS_ATRAS = { ingresos: 400, reservas: 60 } as const;
const fechaAtras = (dias: number) => new Date(Date.now() - dias * 86400000).toISOString().slice(0, 10);

type Fila = { tipo: Tipo; id: string; data: Item; borrado: boolean };

export async function existe(gym: string): Promise<boolean> {
  await preparar();
  const [f] = await sql()`select 1 from gym_items where gym = ${gym} and tipo = 'ajustes' limit 1`;
  return !!f;
}

async function filas(gym: string, desde?: string): Promise<Fila[]> {
  await preparar();
  const s = sql();
  const ing = fechaAtras(DIAS_ATRAS.ingresos);
  const res = fechaAtras(DIAS_ATRAS.reservas);
  if (desde)
    return (await s`select tipo, id, data, borrado from gym_items
      where gym = ${gym} and actualizado > ${desde}::timestamptz`) as unknown as Fila[];
  return (await s`select tipo, id, data, borrado from gym_items
    where gym = ${gym} and not borrado
      and not (tipo = 'ingresos' and data->>'fecha' < ${ing})
      and not (tipo = 'reservas' and data->>'fecha' < ${res})`) as unknown as Fila[];
}

export async function ahora(): Promise<string> {
  const [f] = await sql()`select (clock_timestamp() - interval '3 seconds')::text as t`;
  return f.t as string;
}

// ——— Qué puede ver cada uno ———
function visible(f: Fila, ses: SesionServidor): Fila | null {
  if (ses.tipo === "staff") return f;
  const yo = ses.ref;
  const d = f.data;
  switch (f.tipo) {
    case "ajustes": case "profes": case "planes": case "clases": case "ejercicios": case "avisos": case "productos":
      return f;
    case "nutricion":
      return d.tipo === "general" || d.socioId === yo ? f : null;
    case "socios":
      return f.id === yo ? f : null;
    case "rutinas":
      return d.tipo === "general" || d.socioId === yo ? f : null;
    case "reservas":
      // Las reservas de otros solo sirven para contar lugares: se ocultan los nombres
      return d.socioId === yo ? f : { ...f, data: { ...d, socioId: "otro" } };
    default:
      return d.socioId === yo ? f : null;
  }
}

export function vacio(): Datos {
  const d = base();
  for (const c of COLECCIONES) (d as unknown as Record<string, unknown[]>)[c] = [];
  return d;
}

export async function leer(gym: string, ses: SesionServidor): Promise<Datos> {
  const d = vacio();
  const r = d as unknown as Record<string, unknown>;
  for (const f of await filas(gym)) {
    const v = visible(f, ses);
    if (!v) continue;
    if (v.tipo === "ajustes") d.ajustes = v.data as unknown as Datos["ajustes"];
    else (r[v.tipo] as unknown[]).push(v.data);
  }
  return d;
}

export async function cambiosDesde(gym: string, ses: SesionServidor, desde: string): Promise<Cambio[]> {
  const out: Cambio[] = [];
  for (const f of await filas(gym, desde)) {
    if (f.borrado) {
      out.push({ tipo: f.tipo, id: f.id, data: null });
      continue;
    }
    const v = visible(f, ses);
    if (v) out.push({ tipo: v.tipo, id: v.id, data: v.data });
  }
  return out;
}

// Lo mínimo para la pantalla de entrada (sin datos de socios)
export async function publico(gym: string): Promise<Datos> {
  const d = vacio();
  const rows = (await sql()`select tipo, data from gym_items
    where gym = ${gym} and not borrado and tipo in ('ajustes', 'profes')`) as unknown as { tipo: Tipo; data: Item }[];
  for (const f of rows) {
    if (f.tipo === "ajustes") d.ajustes = f.data as unknown as Datos["ajustes"];
    else d.profes.push(f.data as unknown as Profe);
  }
  return d;
}

export async function profe(gym: string, id: string): Promise<Profe | null> {
  const [f] = await sql()`select data from gym_items where gym = ${gym} and tipo = 'profes' and id = ${id} and not borrado`;
  return (f?.data as Profe) ?? null;
}
export async function socioPorDni(gym: string, dni: string): Promise<Item | null> {
  const [f] = await sql()`select data from gym_items where gym = ${gym} and tipo = 'socios' and not borrado and data->>'dni' = ${dni} limit 1`;
  return (f?.data as Item) ?? null;
}
export async function socio(gym: string, id: string): Promise<Item | null> {
  const [f] = await sql()`select data from gym_items where gym = ${gym} and tipo = 'socios' and id = ${id} and not borrado`;
  return (f?.data as Item) ?? null;
}

// ——— Qué puede cambiar cada uno ———
const SOLO_ADMIN: Tipo[] = ["planes", "ajustes", "profes"];
const DEL_SOCIO: Tipo[] = ["reservas", "registros", "ingresos", "pedidos"];

export class ErrorPermiso extends Error {}

export async function guardar(gym: string, ses: SesionServidor, esAdmin: boolean, cambios: Cambio[]) {
  if (!Array.isArray(cambios) || cambios.length === 0) return;
  if (cambios.length > 3000) throw new ErrorPermiso("Demasiados cambios juntos");
  for (const c of cambios) {
    if (!c || (c.tipo !== "ajustes" && !COLECCIONES.includes(c.tipo as Coleccion))) throw new ErrorPermiso("Tipo desconocido");
    if (typeof c.id !== "string" || !c.id || c.id.length > 80) throw new ErrorPermiso("Identificador inválido");
    if (c.data !== null) {
      if (typeof c.data !== "object" || Array.isArray(c.data)) throw new ErrorPermiso("Dato inválido");
      if (claveDe(c.tipo, c.data as Item) !== c.id) throw new ErrorPermiso("Identificador inválido");
      if (JSON.stringify(c.data).length > 200_000) throw new ErrorPermiso("Dato demasiado grande");
    }
    if (c.tipo === "ajustes" && c.data === null) throw new ErrorPermiso("No se pueden borrar los ajustes");
    if (ses.tipo === "staff" && !esAdmin && SOLO_ADMIN.includes(c.tipo)) throw new ErrorPermiso("Solo la administración puede cambiar esto");
    if (ses.tipo === "socio") {
      if (!DEL_SOCIO.includes(c.tipo)) throw new ErrorPermiso("No permitido");
      if (c.data !== null && (c.data as Item).socioId !== ses.ref) throw new ErrorPermiso("No permitido");
      // Un socio solo puede hacer pedidos nuevos o cancelarlos
      if (c.tipo === "pedidos" && c.data !== null && !["nuevo", "cancelado"].includes(String((c.data as Item).estado))) throw new ErrorPermiso("No permitido");
      if (c.tipo === "pedidos" && c.data === null) throw new ErrorPermiso("No permitido");
    }
  }
  const s = sql();
  await s.begin(async (tx) => {
    if (ses.tipo === "socio") {
      // Solo puede tocar lo suyo: se revisa lo que ya estaba guardado
      for (const c of cambios) {
        const [prev] = await tx`select data from gym_items where gym = ${gym} and tipo = ${c.tipo} and id = ${c.id}`;
        if (prev && (prev.data as Item).socioId !== ses.ref) throw new ErrorPermiso("No permitido");
        if (prev && c.tipo === "pedidos" && (prev.data as Item).estado !== "nuevo") throw new ErrorPermiso("Ese pedido ya lo está preparando el gimnasio");
      }
    }
    for (const c of cambios) {
      if (c.data === null)
        await tx`update gym_items set borrado = true, actualizado = clock_timestamp()
          where gym = ${gym} and tipo = ${c.tipo} and id = ${c.id}`;
      else
        await tx`insert into gym_items (gym, tipo, id, data, borrado, actualizado)
          values (${gym}, ${c.tipo}, ${c.id}, ${tx.json(c.data as never)}, false, clock_timestamp())
          on conflict (gym, tipo, id) do update set data = excluded.data, borrado = false, actualizado = clock_timestamp()`;
    }
  });
}

// Carga inicial de un gimnasio nuevo
export async function instalar(gym: string, d: Datos) {
  const cambios: Cambio[] = [{ tipo: "ajustes", id: "gym", data: d.ajustes }];
  const r = d as unknown as Record<string, Item[]>;
  for (const c of COLECCIONES) for (const it of r[c]) cambios.push({ tipo: c, id: claveDe(c, it), data: it });
  await guardar(gym, { gym, tipo: "staff", ref: "sistema", exp: 0 }, true, cambios);
}

export async function accesos(gym: string): Promise<string[]> {
  const rows = await sql()`select quien from gym_claves where gym = ${gym}`;
  return rows.map((r) => r.quien as string);
}
