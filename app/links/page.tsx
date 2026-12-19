import type { Metadata } from "next";
import { Instagram } from "lucide-react";
import NevuxLogo from "@/app/components/landing/NevuxLogo";
import LinkCard from "./LinkCard";

// Página de links para la bio de Instagram (@nevux.app): nevux.ar/links

const WHATSAPP = `https://wa.me/5493434163999?text=${encodeURIComponent("Hola! Vengo de Instagram y quiero el análisis gratis de mi negocio: ")}`;

export const metadata: Metadata = {
  title: "Nevux · Links",
  description: "Tiendas Tiendanube y páginas web para negocios. Trabajos reales, precios y análisis gratis.",
};

export default function LinksPage() {
  return (
    <div className="min-h-screen bg-[#07080a] text-white relative overflow-hidden">
      <div className="absolute -top-60 left-1/2 -translate-x-1/2 w-[700px] h-[600px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none" />
      <main className="relative max-w-md mx-auto px-4 pt-12 pb-16">
        <div className="text-center">
          <div className="flex justify-center">
            <div className="rounded-full p-1 bg-gradient-to-b from-emerald-300 to-emerald-600 shadow-[0_0_60px_-10px_rgba(52,211,153,0.7)]">
              <div className="rounded-full bg-black p-1 flex">
                <NevuxLogo size="large" showText={false} />
              </div>
            </div>
          </div>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Nevux</h1>
          <p className="text-sm text-neutral-400 mt-1">Tiendanube que vende · Páginas web para negocios</p>
          <p className="text-[15px] text-neutral-200 mt-4 leading-relaxed">
            Tu negocio ya tiene clientes buscándolo.
            <br />
            <b className="text-emerald-300">Hacemos que te elijan.</b>
          </p>
        </div>

        <div className="mt-8 space-y-3">
          <LinkCard
            href={WHATSAPP}
            origen="whatsapp"
            destacado
            imagen="/links/whatsapp.jpg"
            titulo="Análisis gratis de tu tienda o web"
            texto="Por WhatsApp · Sin compromiso"
          />
          <LinkCard
            href="/#casos"
            origen="casos"
            imagen="/casos/hogar-digital/recorrido.jpg"
            titulo="Trabajos reales"
            texto="Hogar Digital, Power Gym, Cherry y más"
          />
          <LinkCard
            href="/sitios-web"
            origen="sitios-web"
            imagen="/casos/power-gym/landing.jpg"
            titulo="Páginas web para tu negocio"
            texto="Sin costo de creación · desde $38.900/mes"
          />
          <LinkCard
            href="/disenos"
            origen="disenos"
            imagen="/links/disenos.jpg"
            titulo="Tu Tiendanube, lista para vender"
            texto="Diseños con efectos · desde $49.900/mes"
          />
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-xs text-neutral-500">
          <a href="https://instagram.com/nevux.app" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
            <Instagram className="w-4 h-4" /> @nevux.app
          </a>
          <span>Sin costo de creación · Sin permanencia</span>
        </div>
      </main>
    </div>
  );
}
