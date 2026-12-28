import { NextResponse } from "next/server";
import { listarTiendas, tokenDe } from "@/lib/tiendanube/tiendas";

// Puente privado de Nevux a la API de Tiendanube. Solo responde con la cabecera x-nevux-key = TN_PUENTE_CLAVE.
//   GET /api/tn/tiendas                    → tiendas que instalaron la app (sin tokens)
//   *   /api/tn/<tienda>/<ruta de la API>  → reenvía a https://api.tiendanube.com/v1/<tienda>/<ruta> con el token guardado
//   (cabecera opcional x-tn-version, p. ej. 2025-03, para los recursos que no existen en v1)
export const dynamic = "force-dynamic";

const UA = "Nevux (soportenevux@gmail.com)";

function autorizado(req: Request) {
  const clave = process.env.TN_PUENTE_CLAVE;
  return !!clave && req.headers.get("x-nevux-key") === clave;
}

async function puente(req: Request, { params }: { params: { ruta: string[] } }) {
  if (!autorizado(req)) return NextResponse.json({ error: "no autorizado" }, { status: 401 });
  const [tienda, ...resto] = params.ruta;
  if (tienda === "tiendas" && resto.length === 0) return NextResponse.json(await listarTiendas());
  if (!/^\d+$/.test(tienda || "")) return NextResponse.json({ error: "tienda inválida" }, { status: 400 });
  const token = await tokenDe(tienda);
  if (!token) return NextResponse.json({ error: "esa tienda no instaló la app" }, { status: 404 });
  const u = new URL(req.url);
  const ver = req.headers.get("x-tn-version") || "v1";
  if (!/^(v1|\d{4}-\d{2})$/.test(ver)) return NextResponse.json({ error: "versión inválida" }, { status: 400 });
  const destino = `https://api.tiendanube.com/${ver}/${tienda}/${resto.map(encodeURIComponent).join("/")}${u.search}`;
  const cuerpo = req.method === "GET" || req.method === "HEAD" ? undefined : await req.text();
  const r = await fetch(destino, {
    method: req.method,
    headers: { Authentication: `bearer ${token}`, "User-Agent": UA, "Content-Type": "application/json" },
    body: cuerpo,
    cache: "no-store",
  });
  const texto = await r.text();
  const h = new Headers({ "Content-Type": r.headers.get("content-type") || "application/json" });
  for (const k of ["link", "x-total-count", "x-rate-limit-remaining"]) {
    const v = r.headers.get(k);
    if (v) h.set(k, v);
  }
  return new NextResponse(texto, { status: r.status, headers: h });
}

export { puente as GET, puente as POST, puente as PUT, puente as DELETE };
