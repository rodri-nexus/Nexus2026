import type { Metadata } from "next";
import { Check, ShieldCheck, MessageCircle, CreditCard, Wrench, Rocket, Crown } from "lucide-react";
import NevuxLogo from "@/app/components/landing/NevuxLogo";
import { CLIENTES } from "@/lib/clientes";
import BotonPago from "./BotonPago";
import PagoTransferencia from "./PagoTransferencia";
import { planDe, precioTexto, PLANES, PROMO, promoActiva, promoCliente, SITIO_WEB } from "@/lib/planes";
import { CuentaPromo } from "@/app/components/PrecioPremium";

export const dynamic = "force-dynamic";

// Página de suscripción: lo que se le manda al cliente en lugar del link pelado de Mercado Pago.
// Con ?c=<cliente> se personaliza con el nombre de su tienda y su plan (ver lib/clientes.ts y lib/planes.ts). ?plan=premium sin cliente.

const WHATSAPP = "5493434163999";

// Título, descripción e imagen que muestran WhatsApp e Instagram al compartir el link (personalizados con ?c=)
export function generateMetadata({ searchParams }: { searchParams: { c?: string; plan?: string } }): Metadata {
  const c = searchParams.c && CLIENTES[searchParams.c] ? searchParams.c : undefined;
  const tienda = c ? CLIENTES[c].nombre.replace(/\s*\(.*\)\s*$/, "") : undefined;
  const sitio = !!c && CLIENTES[c].servicio === "sitio";
  const titulo = sitio ? `Tu página de ${tienda}` : tienda ? `Activá Nevux en ${tienda}` : "Activá Nevux en tu tienda";
  const plan = sitio ? SITIO_WEB : planDe(searchParams.plan, c ? CLIENTES[c].plan : undefined);
  const promo = (!c && plan === PLANES.premium && promoActiva()) || (!!c && promoCliente(CLIENTES[c]));
  const cobroT = c ? CLIENTES[c].cobro : undefined;
  const tr = cobroT?.tipo === "transferencia" ? cobroT : undefined;
  const descripcion = tr
    ? `${plan.nombre} · ${precioTexto(tr.precio)} por mes, pagando por transferencia al alias ${tr.alias}.${sitio ? "" : " Garantía de 7 días."}`
    : promo
    ? `${plan.nombre} · ${PROMO.nombre}: ${precioTexto(PROMO.precio)} por mes (antes ${precioTexto(plan.precio)}), fijo para siempre si te suscribís antes de Navidad. Cobro automático por Mercado Pago.`
    : `${plan.nombre} · ${precioTexto(plan.precio)} por mes con cobro automático por Mercado Pago. Cancelás cuando quieras. Garantía de 7 días.`;
  const extra = c ? `?c=${c}` : searchParams.plan ? `?plan=${searchParams.plan}` : "";
  const url = c ? `/pagar/${c}` : `/suscribirme${extra}`;
  const imagen = `/og?v=suscripcion&g=1${c ? `&c=${c}` : searchParams.plan ? `&plan=${searchParams.plan}` : ""}`;
  return {
    title: `${titulo} · Nevux`,
    description: descripcion,
    robots: { index: false },
    openGraph: {
      title: titulo,
      description: descripcion,
      url,
      siteName: "Nevux",
      locale: "es_AR",
      type: "website",
      images: [{ url: imagen, secureUrl: `https://nevux.ar${imagen}`, type: "image/png", width: 1200, height: 630, alt: titulo }],
    },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: [imagen] },
  };
}

const PASOS = [
  { icon: CreditCard, t: "Te suscribís", d: "Pagás con tarjeta en Mercado Pago. Se cobra solo cada mes, el mismo día." },
  { icon: Wrench, t: "Lo configuramos", d: "Te escribimos por WhatsApp y dejamos Nevux armado con los datos de tu tienda." },
  { icon: Rocket, t: "Tu tienda vende más", d: "Pegás una línea en tu Tiendanube (te guiamos) y queda funcionando." },
];

export default function SuscribirmePage({ searchParams }: { searchParams: { c?: string; plan?: string } }) {
  const cliente = searchParams.c ? CLIENTES[searchParams.c] : undefined;
  // Cliente de sitio web (no Tiendanube): plan Sitio web y textos de su página
  const sitio = cliente?.servicio === "sitio";
  const plan = sitio ? SITIO_WEB : planDe(searchParams.plan, cliente?.plan);
  // Cliente con plan propio: el botón pasa por /pagar/<id>/ir, que busca o crea su plan en Mercado Pago y redirige.
  // Así la página carga sin esperar a Mercado Pago (WhatsApp arma bien la vista previa).
  const link =
    cliente && searchParams.c && cliente.cobro.tipo === "mercadopago" && cliente.cobro.planPropio ? `/pagar/${searchParams.c}/ir` : plan.link;
  // Promo de Navidad: el Premium sin cliente va al plan de $54.000 (queda fijo para siempre)
  const promoGeneral = !cliente && plan === PLANES.premium && promoActiva();
  const promo = promoGeneral || promoCliente(cliente);
  const linkFinal = promoGeneral ? "/suscribirme/navidad" : link;
  const tr = cliente?.cobro.tipo === "transferencia" ? cliente.cobro : undefined;
  const precio = tr ? tr.precio : promo ? PROMO.precio : plan.precio;
  // El tachado solo cuando el precio que paga es menor al de lista
  const lista = tr?.antes ?? plan.precio;
  const tachado = precio < lista;
  const pasos = tr && sitio
    ? [
        { ...PASOS[0], t: "Transferís", d: `Transferís ${precioTexto(tr.precio)} al alias ${tr.alias} y nos mandás el comprobante por WhatsApp. Se paga una vez por mes.` },
        { icon: Wrench, t: "Confirmamos el pago", d: "Te avisamos por WhatsApp y tu página sigue activa un mes más." },
        { icon: Rocket, t: "Seguimos mejorándola", d: "Pedime los cambios que quieras por WhatsApp: están incluidos en el mes." },
      ]
    : tr
    ? [{ ...PASOS[0], d: `Transferís ${precioTexto(tr.precio)} al alias ${tr.alias} y nos mandás el comprobante por WhatsApp. Se paga una vez por mes.` }, ...PASOS.slice(1)]
    : PASOS;
  const tienda = cliente?.nombre.replace(/\s*\(.*\)\s*$/, "");
  const whatsapp = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Hola! Tengo una consulta sobre la suscripción a Nevux${tienda ? ` para ${tienda}` : ""}.`
  )}`;

  return (
    <div className="min-h-screen bg-[#07080a] text-white font-sans">
      <header className="border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="/" aria-label="Inicio">
            <NevuxLogo size="medium" textColor="#ffffff" />
          </a>
          <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
            <ShieldCheck className="w-4 h-4 text-[#e6c47a]" /> Pago seguro
          </span>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 sm:px-6 py-10">
        {promo ? (
          // Portada navideña mientras dura el Precio Navidad: guirnalda de luces, nieve y la tienda en dorado
          <section className="relative -mx-4 sm:-mx-6 mb-8 overflow-hidden rounded-3xl border border-amber-300/25 bg-[radial-gradient(120%_90%_at_50%_0%,#7a0f1c_0%,#3a0910_45%,#0b0507_100%)] px-5 sm:px-8 pt-12 pb-8">
            <style>{`@keyframes nvxNieve{0%{transform:translateY(-12px)}100%{transform:translateY(420px)}}@keyframes nvxLuz{0%,100%{opacity:.35}50%{opacity:1}}`}</style>
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-3 flex justify-between px-3">
              {Array.from({ length: 13 }).map((_, i) => (
                <span key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: ["#ffd166", "#ef233c", "#06d6a0", "#f8f9fa"][i % 4], boxShadow: `0 0 12px ${["#ffd166", "#ef233c", "#06d6a0", "#f8f9fa"][i % 4]}`, animation: `nvxLuz 1.6s ease-in-out ${(i % 4) * 0.4}s infinite`, marginTop: i % 2 ? 6 : 0 }} />
              ))}
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {Array.from({ length: 22 }).map((_, i) => (
                <span key={i} className="absolute rounded-full bg-white/80" style={{ left: `${(i * 37) % 100}%`, top: -10, width: 2 + (i % 3), height: 2 + (i % 3), opacity: 0.35 + (i % 4) * 0.15, animation: `nvxNieve ${6 + (i % 5)}s linear ${-(i * 0.9)}s infinite` }} />
              ))}
            </div>
            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-200">🎄 Edición Navidad · Suscripción mensual</p>
              <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">
                {tienda ? (
                  <>
                    Activá Nevux en{" "}
                    <span className="bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent">{tienda}</span>
                  </>
                ) : (
                  "Activá Nevux en tu tienda"
                )}
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-rose-100/80">{plan.bajada}</p>
              <p className="mt-5 text-sm font-bold text-amber-200">🎁 Tu tienda lista para vender en Navidad, con {PROMO.nombre} fijo para siempre.</p>
            </div>
          </section>
        ) : (
          <>
        <p className="text-xs font-bold text-[#e6c47a] uppercase tracking-[0.18em] mb-3">{sitio ? "Mensualidad · Sitio web" : "Suscripción mensual · Premium"}</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            {sitio ? (
              <>
                Tu página de <span className="bg-gradient-to-r from-[#f6e2ae] via-[#dcb46a] to-[#b98a3e] bg-clip-text text-transparent">{tienda}</span>
              </>
            ) : tienda ? (
              <>
                Activá Nevux en <span className="bg-gradient-to-r from-[#f6e2ae] via-[#dcb46a] to-[#b98a3e] bg-clip-text text-transparent">{tienda}</span>
              </>
            ) : (
              "Activá Nevux en tu tienda"
            )}
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed mb-8">
            {plan.bajada}
          </p>
          </>
        )}

        <div className="relative overflow-hidden bg-[linear-gradient(180deg,#14120e_0%,#0c0b09_100%)] border border-[#c9a45c]/45 rounded-3xl p-6 sm:p-8 shadow-[0_0_90px_-24px_rgba(220,180,106,0.45)] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#f6e2ae] before:to-transparent">
          <div className="flex items-center justify-between gap-3 mb-1">
            <h2 className="text-lg font-extrabold">{plan.nombre}</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#dcb46a]/50 bg-[#dcb46a]/10 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#f1d699]"><Crown className="w-3.5 h-3.5" /> Premium</span>
          </div>
          {promo && (
            <div className="mb-3">
              <span className="inline-flex rounded-full bg-[#d62839] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">🎄 {PROMO.nombre}</span>
            </div>
          )}
          <div className="flex flex-wrap items-end gap-x-2 mb-1">
            {tachado && <s className="text-xl font-bold text-neutral-500 mb-2">{precioTexto(lista)}</s>}
            <span className="text-5xl font-black tracking-tight">{precioTexto(precio)}</span>
            <span className="text-neutral-400 text-sm font-semibold mb-2 whitespace-nowrap">ARS / mes</span>
          </div>
          {promo && (
            <div className="mb-4 rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-4">
              <p className="text-sm font-bold text-amber-200">{PROMO.nota}: pagás {precioTexto(PROMO.precio)} todos los meses, aunque después el precio suba.</p>
              <p className="mt-3 text-[10.5px] font-bold uppercase tracking-[0.14em] text-neutral-400">La promo termina en</p>
              <CuentaPromo className="mt-1.5 justify-start text-[15px]" />
            </div>
          )}
          <p className="text-xs text-neutral-500 mb-6">{tr ? "Precio final por mes. Pagás por transferencia, sin recargos. Dejás cuando quieras." : "Precio final. Se cobra automáticamente cada mes. Cancelás cuando quieras."}</p>

          <ul className="space-y-2.5 text-sm text-neutral-300 mb-8">
            {plan.incluye.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Check className="w-4 h-4 text-[#e6c47a] shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>

          {tr ? (
            <PagoTransferencia alias={tr.alias} precio={precioTexto(tr.precio)} tienda={tienda} whatsapp={whatsapp} />
          ) : linkFinal ? (
            <BotonPago url={linkFinal} tienda={tienda} plan={promo ? `${plan.nombre} · ${PROMO.nombre}` : plan.nombre} precio={precio} />
          ) : (
            <a
              href={whatsapp}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[linear-gradient(135deg,#f6e2ae_0%,#dcb46a_45%,#b98a3e_100%)] hover:brightness-110 text-[#1a1408] font-black text-base px-7 py-4 rounded-2xl transition-all shadow-[0_12px_40px_-10px_rgba(220,180,106,0.65)] active:scale-95"
            >
              Escribinos y te pasamos el link de pago
            </a>
          )}
          <p className="text-[11px] text-neutral-500 text-center mt-3">
            {tr
              ? `Apenas confirmamos la transferencia, tu ${sitio ? "página" : "tienda"} queda activa por un mes.`
              : "Vas a ir a Mercado Pago para cargar tu tarjeta de forma segura. Nevux nunca ve los datos de tu tarjeta."}
          </p>

          {!sitio && <div className="mt-6 pt-5 border-t border-white/5 flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#e6c47a] shrink-0" />
            <p className="text-xs text-neutral-400 leading-relaxed">
              <b className="text-white">Garantía de 7 días.</b> Si en los primeros 7 días no te convence cómo quedó tu tienda, te devolvemos
              el 100% de lo que pagaste.
            </p>
          </div>}
        </div>

        <h2 className="text-xl font-extrabold mt-12 mb-5">{sitio ? "Cómo pagar" : "Qué pasa después de suscribirte"}</h2>
        <div className="space-y-3">
          {pasos.map((p, i) => (
            <div key={p.t} className="flex gap-4 bg-[#101114] border border-white/[0.07] rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-[#dcb46a]/10 border border-[#dcb46a]/30 grid place-items-center shrink-0">
                <p.icon className="w-5 h-5 text-[#e6c47a]" />
              </div>
              <div>
                <span className="text-[11px] font-black text-neutral-600">PASO {i + 1}</span>
                <h3 className="font-bold">{p.t}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{p.d}</p>
              </div>
            </div>
          ))}
        </div>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 w-full inline-flex items-center justify-center gap-2 border border-white/15 text-white font-bold text-sm py-3.5 rounded-xl hover:bg-white/5 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#e6c47a]" /> ¿Dudas? Escribinos por WhatsApp
        </a>

        <footer className="mt-12 pt-6 border-t border-white/5 text-center text-xs text-neutral-500 space-y-2">
          <p>{tr ? "© 2026 Nevux" : "Pago procesado por Mercado Pago · © 2026 Nevux"}</p>
          <p className="flex items-center justify-center gap-3">
            <a href="/arrepentimiento" className="underline hover:text-white">Botón de arrepentimiento</a>
            <span>·</span>
            <a href="/arrepentimiento?tipo=baja" className="underline hover:text-white">Botón de baja</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
