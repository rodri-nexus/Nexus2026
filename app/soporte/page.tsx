import type { Metadata } from "next";
import { MessageCircle, Mail } from "lucide-react";
import PaginaLegal from "@/app/components/PaginaLegal";

export const metadata: Metadata = {
  title: "Soporte · Nevux",
  description: "Ayuda con el rediseño de tu Tiendanube y la aplicación Nevux.",
  alternates: { canonical: "https://nevux.ar/soporte" },
};

const WA = `https://wa.me/5493434163999?text=${encodeURIComponent("¡Hola! Necesito ayuda con Nevux. Mi tienda es: ")}`;

const PREGUNTAS = [
  { p: "¿Qué hace Nevux?", r: "Rediseñamos tu Tiendanube: portada, fichas de producto, carrito y pie de página, con los colores y las fotos de tu marca." },
  { p: "¿Tengo que cambiar de plantilla?", r: "No. El diseño se suma a tu tienda actual. Tus productos, precios y stock los seguís manejando igual desde tu panel." },
  { p: "¿Cómo se instala?", r: "Te pasamos una línea de código que pegás en Tienda online → Editar diseño → Pie de página → Sellos personalizados, y tocás Publicar cambios. Si te trabás, te acompañamos por WhatsApp." },
  { p: "¿Puedo pedir cambios?", r: "Sí, están incluidos en el plan. Nos escribís qué querés mover o cambiar y lo hacemos." },
  { p: "¿Toca los pagos o el checkout?", r: "No. El diseño no interviene en el checkout, los pagos ni los datos de tus clientes." },
  { p: "¿Cómo lo saco?", r: "Borrás la línea de código del pie de página y la tienda vuelve a como estaba." },
];

export default function SoportePage() {
  return (
    <PaginaLegal titulo="Soporte" bajada="Te ayudamos con el rediseño de tu tienda y con la aplicación Nevux.">
      <div className="grid sm:grid-cols-2 gap-3">
        <a href={WA} target="_blank" rel="noopener noreferrer" className="!no-underline flex items-center gap-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-5 py-4 transition">
          <MessageCircle className="w-5 h-5" /> WhatsApp +54 9 343 416-3999
        </a>
        <a href="mailto:soportenevux@gmail.com" className="!no-underline flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] text-white font-bold px-5 py-4">
          <Mail className="w-5 h-5" /> soportenevux@gmail.com
        </a>
      </div>
      <p className="text-sm">Respondemos de lunes a viernes.</p>
      <section className="space-y-3">
        <h2>Preguntas frecuentes</h2>
        {PREGUNTAS.map(({ p, r }) => (
          <div key={p} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="font-bold text-white mb-1">{p}</div>
            <div className="text-sm">{r}</div>
          </div>
        ))}
      </section>
    </PaginaLegal>
  );
}
