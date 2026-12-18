import { NextResponse } from "next/server";

// "Página de la aplicación" de la app Nevux en el Portal de Partners de Tiendanube: es la que se abre cuando la tienda
// entra a la app desde su administrador. Lleva a la página de bienvenida.
export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const u = new URL(req.url);
  return NextResponse.redirect(new URL(`/tiendanube/instalar${u.search}`, u.origin), 302);
}
