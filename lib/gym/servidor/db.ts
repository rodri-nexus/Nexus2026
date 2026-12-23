// Conexión a la base de datos de la app de gimnasios (solo servidor).
// Sirve para varios gimnasios: cada fila lleva el identificador del gimnasio.
import postgres from "postgres";

type Sql = ReturnType<typeof postgres>;
const g = globalThis as unknown as { __gymSql?: Sql; __gymListo?: Promise<void> };

export function urlBase(): string | undefined {
  return (
    process.env.GYM_DATABASE_URL ||
    process.env.GYM_POSTGRES_URL ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    undefined
  );
}

export function sql(): Sql {
  if (!g.__gymSql) {
    const url = urlBase();
    if (!url) throw new Error("Falta la base de datos (GYM_DATABASE_URL)");
    const local = /localhost|127\.0\.0\.1/.test(url);
    g.__gymSql = postgres(url, {
      max: 1,
      prepare: false, // compatible con los conectores agrupados (pooler)
      idle_timeout: 20,
      connect_timeout: 15,
      ssl: local ? false : "require",
      onnotice: () => {},
    });
  }
  return g.__gymSql;
}

// Crea las tablas la primera vez (si ya existen no hace nada)
export function preparar(): Promise<void> {
  if (!g.__gymListo) {
    const s = sql();
    g.__gymListo = (async () => {
      await s`create table if not exists gym_items (
        gym text not null,
        tipo text not null,
        id text not null,
        data jsonb not null,
        borrado boolean not null default false,
        actualizado timestamptz not null default clock_timestamp(),
        primary key (gym, tipo, id)
      )`;
      await s`create index if not exists gym_items_actualizado on gym_items (gym, actualizado)`;
      await s`create table if not exists gym_claves (
        gym text not null,
        quien text not null,
        hash text not null,
        actualizado timestamptz not null default now(),
        primary key (gym, quien)
      )`;
      await s`create table if not exists gym_intentos (
        clave text primary key,
        fallos int not null default 0,
        desde timestamptz not null default now()
      )`;
    })().catch((e) => {
      g.__gymListo = undefined;
      throw e;
    });
  }
  return g.__gymListo;
}
