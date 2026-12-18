import { NextResponse } from "next/server";

// "URL para redirigir después de la instalación" de la app Nevux en el Portal de Partners de Tiendanube.
// Lleva a la página de bienvenida con el mismo ?code=..., que es la que lo canjea.
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const u = new URL(req.url);
  return NextResponse.redirect(new URL(`/tiendanube/instalar${u.search}`, u.origin), 302);
}
