import { linkPlanIntegral } from "@/lib/planesMp";

// Botón de pago del Rediseño Integral ($54.000/mes): busca o crea el plan en Mercado Pago y redirige.
// Si Mercado Pago falla, manda a WhatsApp.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return Response.redirect(await linkPlanIntegral(), 302);
  } catch {
    const t = encodeURIComponent("Hola! Quiero suscribirme al Rediseño Integral y no me abrió el link de pago.");
    return Response.redirect(`https://wa.me/5493434163999?text=${t}`, 302);
  }
}
