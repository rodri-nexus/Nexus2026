"use client";

import { Lock } from "lucide-react";

type TrackWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

// Botón al checkout de la suscripción en Mercado Pago. Registra el inicio de pago en Meta Pixel y GA4.
export default function BotonPago({ url, tienda, plan, precio }: { url: string; tienda?: string; plan: string; precio: number }) {
  return (
    <a
      href={url}
      onClick={() => {
        const w = window as TrackWindow;
        w.fbq?.("track", "InitiateCheckout", { value: precio, currency: "ARS", content_name: tienda || plan });
        w.gtag?.("event", "begin_checkout", { value: precio, currency: "ARS", tienda, plan });
      }}
      className="w-full inline-flex items-center justify-center gap-2.5 bg-[linear-gradient(135deg,#f6e2ae_0%,#dcb46a_45%,#b98a3e_100%)] hover:brightness-110 text-[#1a1408] font-black text-base px-7 py-4 rounded-2xl transition-all shadow-[0_12px_40px_-10px_rgba(220,180,106,0.65)] active:scale-95"
    >
      <Lock className="w-5 h-5" />
      Suscribirme con Mercado Pago
    </a>
  );
}
