// Accesos de las tiendas que instalan la app Nevux en Tiendanube (solo servidor).
// El token de cada tienda queda guardado en la base y nunca sale del servidor: el puente /api/tn lo usa por dentro.
import { sql } from "@/lib/gym/servidor/db";

let listo: Promise<void> | undefined;
function preparar() {
  if (!listo) {
    const s = sql();
    listo = (async () => {
      await s`create table if not exists tn_tiendas (
        tienda text primary key,
        token text not null,
        permisos text,
        nombre text,
        url text,
        instalada timestamptz not null default now()
      )`;
    })().catch((e) => {
      listo = undefined;
      throw e;
    });
  }
  return listo;
}

export type TiendaTN = { tienda: string; permisos: string | null; nombre: string | null; url: string | null; instalada: string };

export async function guardarTienda(t: { tienda: string; token: string; permisos?: string; nombre?: string; url?: string }) {
  await preparar();
  const s = sql();
  await s`insert into tn_tiendas (tienda, token, permisos, nombre, url)
    values (${t.tienda}, ${t.token}, ${t.permisos ?? null}, ${t.nombre ?? null}, ${t.url ?? null})
    on conflict (tienda) do update set token = excluded.token, permisos = excluded.permisos,
      nombre = coalesce(excluded.nombre, tn_tiendas.nombre), url = coalesce(excluded.url, tn_tiendas.url), instalada = now()`;
}

export async function tokenDe(tienda: string): Promise<string | undefined> {
  await preparar();
  const r = await sql()`select token from tn_tiendas where tienda = ${tienda}`;
  return r[0]?.token as string | undefined;
}

export async function listarTiendas(): Promise<TiendaTN[]> {
  await preparar();
  const r = await sql()`select tienda, permisos, nombre, url, instalada from tn_tiendas order by instalada desc`;
  return r as unknown as TiendaTN[];
}
