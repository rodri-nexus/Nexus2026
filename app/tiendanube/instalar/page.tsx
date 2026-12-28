import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, Sparkles, Smartphone, ShoppingBag, Wrench } from "lucide-react";
import NevuxLogo from "@/app/components/landing/NevuxLogo";
import { guardarTienda } from "@/lib/tiendanube/tiendas";

// Página a la que vuelve la tienda después de instalar la app Nevux desde la Tienda de aplicaciones de Tiendanube
// (la app tiene cargadas https://nevux.ar/api/auth/install y /api/auth/callback, que redirigen acá con el mismo ?code).
// Tiendanube manda ?code=...; si están cargadas TN_CLIENT_ID y TN_CLIENT_SECRET en Vercel, se canjea por el ID de la
// tienda y se busca su nombre, para que el aviso por WhatsApp llegue con los datos. Cada instalación queda en los logs
// de Vercel con la línea "[instalacion]" y el acceso se guarda en la base (tabla tn_tiendas) para el puente /api/tn. Si algo falla, la página se muestra igual.

export const dynamic = "force-dynamic";

const WHATSAPP = "5493434163999";

export const metadata: Metadata = {
  title: "¡Gracias por instalar Nevux!",
  robots: { index: false },
};

type Tienda = { id?: string; nombre?: string; url?: string };

async function leerTienda(code?: string): Promise<Tienda> {
  const secret = process.env.TN_CLIENT_SECRET;
  const clientId = process.env.TN_CLIENT_ID || "37382";
  if (!code || !secret) {
    console.log(`[instalacion] sin canje (code: ${code ? "sí" : "no"}, secret: ${secret ? "sí" : "no"})`);
    return {};
  }
  const t: Tienda = {};
  let tok = "";
  let scope: string | undefined;
  try {
    const r = await fetch("https://www.tiendanube.com/apps/authorize/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: clientId, client_secret: secret, grant_type: "authorization_code", code }),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    const j = await r.json().catch(() => ({}));
    if (!j.access_token || !j.user_id) {
      console.log(`[instalacion] canje fallido (${r.status}): ${j.error_description || j.error || "sin detalle"}`);
      return {};
    }
    t.id = String(j.user_id);
    tok = String(j.access_token);
    scope = j.scope ? String(j.scope) : undefined;
    try {
      const s = await fetch(`https://api.tiendanube.com/v1/${t.id}/store`, {
        headers: { Authentication: `bearer ${j.access_token}`, "User-Agent": "Nevux (soportenevux@gmail.com)" },
        cache: "no-store",
        signal: AbortSignal.timeout(6000),
      });
      if (s.ok) {
        const d = await s.json();
        const n = d.name || {};
        t.nombre = typeof n === "string" ? n : n.es || Object.values(n)[0];
        const dom = (d.domains && d.domains[0]) || d.original_domain;
        if (dom) t.url = String(dom).startsWith("http") ? dom : `https://${dom}`;
      } else console.log(`[instalacion] no se pudo leer la tienda ${t.id} (${s.status})`);
    } catch {
      console.log(`[instalacion] no se pudo leer la tienda ${t.id}`);
    }
  } catch {
    console.log("[instalacion] error al canjear el código");
    return t;
  }
  try {
    await guardarTienda({ tienda: t.id!, token: tok, permisos: scope, nombre: t.nombre, url: t.url });
  } catch {
    console.log(`[instalacion] no se pudo guardar el acceso de la tienda ${t.id}`);
  }
  console.log(`[instalacion] tienda=${t.id} nombre=${t.nombre || "-"} url=${t.url || "-"}`);
  return t;
}

const PASOS = [
  { icon: Sparkles, titulo: "Portada a medida", texto: "Con los colores y las fotos de tu marca, pensada para el celular." },
  { icon: ShoppingBag, titulo: "Fichas y carrito", texto: "Fichas de producto completas y un carrito que acompaña la compra." },
  { icon: Smartphone, titulo: "Sin cambiar de plantilla", texto: "Tus productos, precios y stock siguen igual en tu panel." },
  { icon: Wrench, titulo: "Cambios incluidos", texto: "Cada vez que quieras mover algo, nos escribís y lo hacemos." },
];

export default async function InstalarPage({ searchParams }: { searchParams: { code?: string } }) {
  const t = await leerTienda(searchParams.code);
  const datos = [t.nombre && `mi tienda es ${t.nombre}`, t.url, t.id && `(ID ${t.id})`].filter(Boolean).join(" ");
  const texto = datos
    ? `¡Hola! Instalé la app Nevux, ${datos}. Quiero la vista previa gratis del rediseño.`
    : "¡Hola! Instalé la app Nevux y quiero la vista previa gratis del rediseño. Mi tienda es: ";
  const whatsapp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

  return (
    <div className="min-h-screen bg-[#07080a] text-white font-sans flex flex-col">
      <header className="border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <a href="/tiendanube" aria-label="Nevux">
            <NevuxLogo size="medium" textColor="#ffffff" />
          </a>
        </div>
      </header>
      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 grid place-items-center mb-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            ¡Gracias por instalar Nevux{t.nombre ? `, ${t.nombre}` : ""}!
          </h1>
          <p className="text-neutral-300 leading-relaxed mb-8">
            Rediseñamos tu Tiendanube para que se vea profesional y venda más. Escribinos por WhatsApp y te armamos una{" "}
            <strong className="text-white">vista previa gratis</strong> con tus productos, para que veas cómo quedaría antes de
            decidir.
          </p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-base px-7 py-4 rounded-2xl transition-all shadow-[0_10px_40px_-8px_rgba(16,185,129,0.6)]"
          >
            <MessageCircle className="w-5 h-5" />
            Pedir mi vista previa gratis
          </a>
        </div>

        <div className="mt-12 grid gap-3">
          {PASOS.map(({ icon: Icon, titulo, texto: tx }) => (
            <div key={titulo} className="flex gap-4 items-start rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-white/10 grid place-items-center">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-bold text-white">{titulo}</div>
                <div className="text-sm text-neutral-300 leading-relaxed">{tx}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-neutral-400 mt-10">
          Mirá trabajos y planes en{" "}
          <a href="/tiendanube" className="text-white underline underline-offset-4">
            nevux.ar
          </a>
        </p>
      </main>
    </div>
  );
}
