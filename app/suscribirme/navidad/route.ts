import { linkPlanPromo } from "@/lib/planesMp";
import { PLANES, promoActiva } from "@/lib/planes";

// Botón de pago del Premium con el precio de Navidad: busca o crea el plan de la promo en Mercado Pago y redirige.
// Terminada la promo, va al plan de lista. Si Mercado Pago falla, manda a WhatsApp.
export const dynamic = "force-dynamic";

export async function GET() {
  if (!promoActiva()) return Response.redirect(PLANES.premium.link, 302);
  try {
    return Response.redirect(await linkPlanPromo(), 302);
  } catch {
    const t = encodeURIComponent("Hola! Quiero suscribirme al Premium con el precio de Navidad y no me abrió el link de pago.");
    return Response.redirect(`https://wa.me/5493434163999?text=${t}`, 302);
  }
}
