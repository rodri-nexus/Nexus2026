import { readFile } from "fs/promises";
import { join } from "path";
import { ImageResponse } from "next/og";
import { CLIENTES } from "@/lib/clientes";
import { planDe, precioTexto, PLANES, PROMO, promoActiva, promoCliente, SITIO_WEB } from "@/lib/planes";

// Imagen de vista previa (1200x630) que muestran WhatsApp, Instagram y Facebook al compartir un link de nevux.ar.
// /og?v=suscripcion&c=<cliente> → "Activá Nevux en <tienda>" con el precio. Sin parámetros → imagen general de Nevux.
export const runtime = "nodejs";

// Tipografía Inter 800 guardada junto a esta ruta: bajarla de Google Fonts en cada pedido demoraba la imagen
// y WhatsApp la descartaba. Si no se puede leer, se usa la de por defecto.
async function cargarFuente(): Promise<ArrayBuffer | null> {
  try {
    const b = await readFile(join(process.cwd(), "app/og/inter-800.ttf"));
    return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
  } catch {
    return null;
  }
}

// Logo de Nevux (el mismo de la web) y gorro de Papá Noel, como en nevux.ar hasta Reyes
const FIN_GORRO = Date.parse("2027-01-07T00:00:00-03:00");
const svg = (x: string) => "data:image/svg+xml;base64," + Buffer.from(x).toString("base64");
const LOGO = svg(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="13.5" y1="11.5" x2="28.5" y2="30.5" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><circle cx="20" cy="20" r="20" fill="#000"/><rect x="13.5" y="11.5" width="3.5" height="17" fill="#fff"/><rect x="23" y="11.5" width="3.5" height="9" fill="#fff"/><polygon points="13.5,11.5 17,11.5 28.5,30.5 25,30.5" fill="url(#g)"/></svg>'
);
const GORRO = svg(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 40"><path d="M6 30 C 10 14, 22 4, 34 6 C 40 7, 44 12, 43 20 C 41 16, 37 14, 33 15 C 36 20, 38 25, 38 30 Z" fill="#d62839"/><path d="M22 9 C 30 6, 38 8, 40 14 C 36 12, 31 12, 28 14 Z" fill="#a51d2d" opacity=".55"/><circle cx="43.5" cy="21.5" r="4.6" fill="#fff"/><rect x="3" y="27" width="38" height="9" rx="4.5" fill="#fff"/><rect x="3" y="31.5" width="38" height="4.5" rx="2.2" fill="#e6ecf5"/></svg>'
);

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const suscripcion = q.get("v") === "suscripcion";
  const cliente = q.get("c") ? CLIENTES[q.get("c") as string] : undefined;
  const tienda = cliente?.nombre.replace(/\s*\(.*\)\s*$/, "");
  const sitio = cliente?.servicio === "sitio";
  const plan = sitio ? SITIO_WEB : planDe(q.get("plan") || undefined, cliente?.plan);

  const etiqueta = suscripcion ? "SUSCRIPCIÓN MENSUAL" : "OPTIMIZACIÓN DE FICHAS PARA TIENDANUBE";
  const titulo = suscripcion ? (sitio ? `Tu página de ${tienda}` : tienda ? `Activá Nevux en ${tienda}` : "Activá Nevux en tu tienda") : "No te faltan visitas.";
  const destacado = suscripcion ? plan.nombre : "Te faltan ventas.";

  const navidad = suscripcion && ((!cliente && plan === PLANES.premium && promoActiva()) || promoCliente(cliente));
  const fuente = await cargarFuente();
  const luces = ["#ffd166", "#ef233c", "#06d6a0", "#f8f9fa"];

  const imagen = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          position: "relative",
          backgroundColor: navidad ? "#1a0508" : "#07080a",
          backgroundImage: navidad
            ? "radial-gradient(circle at 50% -10%, #8a1222 0%, #3a0910 45%, #0b0507 100%)"
            : "radial-gradient(circle at 80% 0%, rgba(16,185,129,0.35), rgba(7,8,10,0) 55%)",
          color: "#ffffff",
          fontFamily: fuente ? "Inter" : "sans-serif",
        }}
      >
        {navidad && (
          <div style={{ position: "absolute", top: 22, left: 40, right: 40, display: "flex", justifyContent: "space-between" }}>
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} style={{ width: 14, height: 14, borderRadius: 7, marginTop: i % 2 ? 10 : 0, background: luces[i % 4], boxShadow: `0 0 18px ${luces[i % 4]}` }} />
            ))}
          </div>
        )}
        {navidad &&
          Array.from({ length: 40 }).map((_, i) => (
            <div key={"n" + i} style={{ position: "absolute", left: (i * 97) % 1200, top: 60 + ((i * 53) % 560), width: 3 + (i % 4), height: 3 + (i % 4), borderRadius: 4, background: "rgba(255,255,255," + (0.25 + (i % 4) * 0.15) + ")" }} />
          ))}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ position: "relative", width: 64, height: 64, display: "flex" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} width={64} height={64} alt="" style={{ borderRadius: 32, border: "2px solid rgba(255,255,255,0.15)" }} />
            {Date.now() < FIN_GORRO && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={GORRO} width={68} height={57} alt="" style={{ position: "absolute", left: -8, top: -33, transform: "rotate(-16deg)" }} />
            )}
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>Nevux</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 4, color: navidad ? "#fcd34d" : "#6ee7b7", marginBottom: 20 }}>{navidad ? "EDICIÓN NAVIDAD · SUSCRIPCIÓN MENSUAL" : etiqueta}</div>
          <div style={{ fontSize: tienda && tienda.length > 18 ? 66 : 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>{titulo}</div>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.1, color: navidad ? "#fcd34d" : "#34d399", letterSpacing: -2, marginTop: 6 }}>{destacado}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {suscripcion ? (
            <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
              {navidad && <div style={{ fontSize: 34, color: "#fda4af", textDecoration: "line-through" }}>{precioTexto(plan.precio)}</div>}
              <div style={{ fontSize: 58, fontWeight: 800 }}>{precioTexto(cliente?.cobro.tipo === "transferencia" ? cliente.cobro.precio : (!cliente && plan === PLANES.premium && promoActiva()) || promoCliente(cliente) ? PROMO.precio : plan.precio)}</div>
              <div style={{ fontSize: 28, color: navidad ? "#fecdd3" : "#a1a1aa" }}>{navidad ? "/ mes · fijo para siempre" : sitio ? "/ mes" : "/ mes · Garantía de 7 días"}</div>
            </div>
          ) : (
            <div style={{ fontSize: 30, color: "#a1a1aa" }}>Packs, urgencia, envío y botón de compra fijo. Sin apps.</div>
          )}
          <div style={{ fontSize: 28, fontWeight: 700, color: navidad ? "#fcd34d" : "#6ee7b7" }}>nevux.ar</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: fuente ? [{ name: "Inter", data: fuente, weight: 800, style: "normal" }] : undefined,
    }
  );
  // Se manda la imagen entera, con su tamaño: algunos lectores de vista previa (WhatsApp) descartan imágenes enviadas por partes
  const png = await imagen.arrayBuffer();
  return new Response(png, {
    headers: {
      "Content-Type": "image/png",
      "Content-Length": String(png.byteLength),
      "Cache-Control": "public, max-age=3600, s-maxage=604800, stale-while-revalidate=86400",
    },
  });
}
