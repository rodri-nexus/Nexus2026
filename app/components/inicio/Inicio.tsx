"use client";

// Inicio de nevux.ar: presenta los dos servicios (rediseño de Tiendanube y sitios web), cada uno con su página,
// sus precios y su estructura. Casos reales: páginas web (Power Gym) y rediseños de tiendas (Hogar Digital, Perfumez).
// Regla: nada inventado (ni números de ventas, ni reseñas): solo trabajos y datos reales.

import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, Check, Store, Globe, Sparkles, Wrench, Search, MessageCircle, X, Crown, RotateCw } from "lucide-react";
import { Glow, LazyVideo, Reveal, Tilt } from "@/app/components/landing/fx";
import { PLANES, precioTexto } from "@/lib/planes";
import { trackWhatsApp } from "@/app/components/landing/cta";
import { BotonWA, Cabecera, Celular, PieGeneral, Titulo, WA_GENERAL, WA_TIENDA, WA_WEB, PLANES_WEB, waLink } from "./comun";
import PlanesFlip from "./PlanesFlip";
import Escena from "@/app/components/navidad/Escena";
import { CuentaNavidad, FIN_NAVIDAD, Nieve, Regalo } from "@/app/components/navidad/piezas";

const HERO = { oculto: {}, visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
const ITEM = { oculto: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } } };



const PASOS = [
  { n: "01", t: "Me contás tu idea", d: "Por WhatsApp: qué vendés, cómo trabajás y qué querés lograr." },
  { n: "02", t: "Te armo una muestra", d: "Con tu marca, tus fotos y tus videos. Sin compromiso y sin pagar nada." },
  { n: "03", t: "La ajustamos juntos", d: "Cambiamos lo que quieras hasta que quede como la imaginabas." },
  { n: "04", t: "La publicamos", d: "Y desde ahí me encargo de todo, todos los meses." },
];

const DUDAS = [
  { q: "¿Por qué no cobrás la creación?", r: "Porque prefiero acompañarte mes a mes. Pagás un monto mensual según el plan, y la página o la tienda siempre está actualizada, rápida y funcionando." },
  { q: "¿Tengo que saber algo de páginas web?", r: "No. Vos me pasás la información y yo me encargo del diseño, la publicación y el mantenimiento." },
  { q: "¿Puedo cancelar cuando quiera?", r: "Sí. No hay permanencia: lo das de baja cuando quieras, sin multa." },
  { q: "¿Qué pasa si quiero cambiar algo?", r: "Me escribís por WhatsApp y lo cambio: precios, productos, fotos, horarios o promos. Está incluido." },
  { q: "¿Trabajás con gente de cualquier lugar?", r: "Sí. Trabajo con marcas y tiendas de distintas provincias: todo se hace online." },
];


// Casos reales. Para sumar uno nuevo: grabar el recorrido en celular (public/casos/<id>/recorrido.mp4 y .jpg) y agregarlo acá.
type Caso = { id: string; etiqueta: string; nombre: string; texto: string; url?: string; video: string; poster: string };
const CASOS_WEB: Caso[] = [
  { id: "power-gym", etiqueta: "Sitio web · Premium", nombre: "Power Gym · Diamante", texto: "Ficha de cada profe, videos, horarios, planes y reservas por WhatsApp.", url: "https://powergym.net.ar", video: "/casos/power-gym/recorrido.mp4", poster: "/casos/power-gym/recorrido.jpg" },
  { id: "cherry", etiqueta: "Sitio web · Catálogo", nombre: "Cherry · Ropa informal", texto: "Catálogo completo por categoría, cada prenda con talle, color y precio, y pedido armado por WhatsApp.", url: "https://cherry-ropa.vercel.app", video: "/casos/cherry/recorrido.mp4?v=2", poster: "/casos/cherry/recorrido.jpg?v=2" },
];
const CASOS_TIENDAS: Caso[] = [
  { id: "galpon", etiqueta: "Tiendanube · Rediseño Integral", nombre: "Galpón Mates · Mates y bombillas", texto: "Portada en video con historias destacadas, colecciones por tipo de mate, su historia y cómo se toma, preguntas frecuentes, ficha con envío, cambios y garantía, y carrito con beneficios.", url: "https://galponmates2.mitiendanube.com", video: "/casos/galpon/recorrido.mp4", poster: "/casos/galpon/recorrido.jpg" },
  { id: "moda-mia", etiqueta: "Tiendanube · Rediseño Integral", nombre: "Moda Mía · Ropa de mujer", texto: "Edición Navidad con cuenta regresiva, precio por transferencia y 6 cuotas en cada prenda, ficha completa y carrito con sugeridos.", url: "https://modamia.ar", video: "/casos/moda-mia/recorrido.mp4?v=2", poster: "/casos/moda-mia/recorrido.jpg?v=2" },
  { id: "nazarena", etiqueta: "Tiendanube · Rediseño Integral", nombre: "Nazarena · Accesorios por mayor", texto: "Edición Fiestas con guirnalda y nieve, guía de regalos, ficha completa y carrito simple con barra de envío gratis.", url: "https://nazarenaaccesoriosmayorista.com", video: "/casos/nazarena/recorrido.mp4?v=2", poster: "/casos/nazarena/recorrido.jpg?v=2" },
  { id: "hogar-digital", etiqueta: "Tiendanube · Rediseño Integral", nombre: "Hogar Digital", texto: "Su Equipo Matero en una página que vende: ficha completa con fotos y videos, llega antes de Nochebuena, comparativa, preguntas y carrito.", url: "https://hogardigital.com.ar", video: "/casos/hogar-digital/recorrido.mp4", poster: "/casos/hogar-digital/recorrido.jpg" },
  { id: "gema-sport", etiqueta: "Tiendanube · Premium", nombre: "Gema Sport · Camisetas importadas", texto: "Portada en video, precio por transferencia y cuotas en cada camiseta, probador de talles interactivo, ficha completa y carrito con sugeridos.", url: "https://gemasport90.mitiendanube.com", video: "/casos/gema-sport/recorrido.mp4", poster: "/casos/gema-sport/recorrido.jpg" },
  { id: "perfumez", etiqueta: "Tiendanube · Rediseño Integral", nombre: "Saffrah · Perfumes árabes", texto: "Intro a pantalla completa con un ambiente por perfume y sus notas, ficha completa con fotos y descripción, y carrito con sugeridos.", video: "/casos/perfumez/recorrido.mp4?v=3", poster: "/casos/perfumez/recorrido.jpg?v=3" },
];

// Trabajo en la grilla: celular chico con el recorrido y, abajo, la etiqueta, el nombre, qué se hizo y el link
function CasoCel({ caso, delay }: { caso: Caso; delay: number }) {
  return (
    <Reveal delay={delay}>
      <div className="relative w-full rounded-[1.7rem] bg-[#0c0d10] p-[5px] ring-1 ring-white/15 shadow-[0_24px_50px_-18px_rgba(0,0,0,.95)]">
        <div className="relative overflow-hidden rounded-[1.4rem] bg-black" style={{ aspectRatio: "390 / 844" }}>
          <LazyVideo src={caso.video} poster={caso.poster} label={`Recorrido de ${caso.nombre}`} className="absolute inset-0 h-full w-full object-cover object-top" />
        </div>
      </div>
      <div className="mt-5 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">{caso.etiqueta}</span>
        <p className="mt-1 text-lg font-bold">{caso.nombre}</p>
        <p className="mx-auto max-w-[300px] text-sm text-neutral-400">{caso.texto}</p>
        {caso.url && <a href={caso.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-bold text-emerald-300 hover:text-emerald-200">Visitar →</a>}
      </div>
    </Reveal>
  );
}

function Proximo({ texto, detalle, origen }: { texto: string; detalle: string; origen: string }) {
  return (
    <Reveal delay={0.16}>
      <div className="flex w-full flex-col items-center justify-center rounded-[1.7rem] border border-dashed border-emerald-300/30 bg-emerald-300/[0.03] p-4 text-center" style={{ aspectRatio: "390 / 844" }}>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-400/15 text-xl text-emerald-300">+</span>
        <p className="mt-4 text-[15px] font-extrabold leading-tight sm:text-lg">{texto}</p>
        <p className="mt-2 text-[12.5px] leading-snug text-neutral-400 sm:text-sm">{detalle}</p>
        <div className="mt-5 [&_a]:px-4 [&_a]:py-2.5 [&_a]:text-[13px]"><BotonWA href={WA_GENERAL} origen={origen}>Quiero la mía</BotonWA></div>
      </div>
    </Reveal>
  );
}

// Dos columnas escalonadas en el celular (cuatro en computadora): la segunda columna arranca más abajo
function Grilla({ children, etiqueta }: { children: React.ReactNode; etiqueta: string }) {
  return (
    <div role="list" aria-label={etiqueta} className="grid grid-cols-2 gap-x-4 gap-y-7 pb-10 sm:gap-x-6 lg:grid-cols-4 [&>*:nth-child(even)]:mt-12">
      {children}
    </div>
  );
}

function HeroTexto({ navidad = false }: { navidad?: boolean }) {
  return (
            <motion.div variants={HERO} initial="oculto" animate="visible" className={`mx-auto max-w-4xl text-center ${navidad ? "lg:mx-0 lg:max-w-[600px] lg:text-left" : ""}`}>
              {navidad && <motion.div variants={ITEM} className="mb-5"><CuentaNavidad /></motion.div>}
              <motion.span variants={ITEM} className={`mb-6 ${navidad ? "hidden" : "inline-flex"} items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-neutral-200`}>
                <Sparkles className="h-3.5 w-3.5 text-emerald-300" /> Tiendas Tiendanube y sitios web a medida
              </motion.span>
              <motion.h1 variants={ITEM} className={`mb-5 text-[2.6rem] drop-shadow-[0_4px_30px_rgba(5,8,22,.9)] font-extrabold leading-[0.98] tracking-[-0.05em] sm:text-6xl ${navidad ? "lg:text-[4.3rem]" : "lg:text-[5rem]"}`}>
                Tu marca,
                <br />
                <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-300 bg-[length:200%_100%] bg-clip-text text-transparent animate-[nvx-grad_6s_ease-in-out_infinite] motion-reduce:animate-none">
                  a otro nivel.
                </span>
              </motion.h1>
              {navidad && <motion.p variants={ITEM} className="mx-auto mb-6 max-w-xs text-[15px] leading-relaxed text-neutral-300 drop-shadow-[0_2px_14px_rgba(5,8,22,1)] sm:hidden">Rediseño tiendas de <b className="font-semibold text-white">Tiendanube</b> y creo <b className="font-semibold text-white">sitios web a medida</b>. Sin costo de creación.</motion.p>}
              <motion.p variants={ITEM} className={`mx-auto mb-7 ${navidad ? "hidden sm:block lg:mx-0" : ""} max-w-2xl drop-shadow-[0_2px_14px_rgba(5,8,22,1)] text-[15px] leading-relaxed text-neutral-400 sm:text-lg`}>
                Rediseño tiendas de <b className="font-semibold text-white">Tiendanube</b> para que vendan más y creo <b className="font-semibold text-white">sitios web a medida</b> para marcas, emprendedores y comercios. Sin costo de creación: un monto mensual y me encargo de todo.
              </motion.p>
              <motion.div variants={ITEM} className={`flex items-center justify-center gap-3 sm:flex-row ${navidad ? "flex-row lg:justify-start" : "flex-col"}`}>
                <a href={WA_TIENDA} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp("hero-inicio-analisis")} className={`nvx-press nvx-shine inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 ${navidad ? "px-3 py-3.5 text-[13.5px] sm:px-6 sm:py-4 sm:text-[15px]" : "px-6 py-4 text-[15px]"} font-extrabold text-black shadow-[0_12px_40px_-10px_rgba(52,211,153,0.7)] hover:bg-emerald-300 sm:w-auto`}>
                  <Store className="h-5 w-5" /> Analizá mi tienda
                </a>
                <a href="/sitios-web" className={`nvx-press inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-300/40 bg-emerald-400/[0.08] font-extrabold text-emerald-200 hover:bg-emerald-400/[0.15] sm:w-auto ${navidad ? "px-3 py-3.5 text-[13.5px] sm:px-6 sm:py-4 sm:text-[15px]" : "px-6 py-4 text-[15px]"}`}>
                  <Globe className="h-5 w-5 shrink-0" /> {navidad ? <><span className="sm:hidden">Quiero mi web</span><span className="hidden sm:inline">Quiero un sitio web</span></> : "Quiero un sitio web"}
                </a>
              </motion.div>
              <motion.ul variants={ITEM} className={`mt-6 ${navidad ? "hidden" : "flex"} flex-wrap justify-center gap-2 text-xs text-neutral-300`}>
                {["Muestra gratis antes de pagar", "Sin costo de creación", "Mantenimiento incluido", "Cancelás cuando quieras"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> {t}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
  );
}

export default function Inicio() {
  // Navidad 2026: escena con Papá Noel, nieve y luces hasta Reyes; después vuelve sola a la portada normal
  const [navidad, setNavidad] = useState(true);
  useEffect(() => setNavidad(Date.now() < FIN_NAVIDAD), []);
  return (
    <MotionConfig reducedMotion="user">
      <div className={`min-h-screen overflow-x-clip text-white selection:bg-emerald-400 selection:text-black ${navidad ? "nvx-xmas bg-[#070b18]" : "bg-[#07080a]"}`}>
        {navidad && <Nieve className="fixed inset-0 z-40 h-full w-full" />}
        <Cabecera activa="inicio" navidad={navidad} />

        {/* 1. Portada (en Navidad, dentro de la escena del pueblo nevado) */}
        {navidad ? (
          <Escena>
            <div className="mx-auto max-w-6xl px-4 pt-7 sm:px-6 md:pt-12"><HeroTexto navidad /></div>
          </Escena>
        ) : (
        <section className="nvx-grain relative overflow-hidden">
          <div className="nvx-grid-bg pointer-events-none absolute inset-0" />
          <Glow className="-top-72 left-[30%] h-[900px] w-[1100px] -translate-x-1/2" color="rgba(16,185,129,0.16)" />
          <Glow className="-top-60 left-[75%] h-[900px] w-[1000px] -translate-x-1/2" color="rgba(16,185,129,0.15)" />
          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-24">
            <HeroTexto />
          </div>
        </section>
        )}

        {/* 2. Los dos servicios */}
        <section id="servicios" className="scroll-mt-20 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Titulo eyebrow="Elegí lo que necesitás">Dos servicios, <span className="text-neutral-500">un mismo objetivo:</span> que vendas más.</Titulo>
            <div className="grid items-start gap-5 md:grid-cols-2">
              <Reveal>
                <PlanesFlip
                  etiqueta="Rediseño de Tiendanube"
                  icono={<Store className="h-6 w-6" />}
                  basico={PLANES.basico}
                  premium={PLANES.premium}
                  hrefBasico="/suscribirme?plan=basico"
                  hrefPremium="/suscribirme?plan=premium"
                  promo
                  nota="Sin apps · Sin cambiar de plantilla · Cancelás cuando quieras"
                  link={{ href: "/tiendanube", texto: "Ver todo sobre el rediseño de tiendas" }}
                />
              </Reveal>
              <Reveal delay={0.1}>
                <PlanesFlip
                  etiqueta="Sitios web a medida"
                  icono={<Globe className="h-6 w-6" />}
                  basico={PLANES_WEB.basico}
                  premium={PLANES_WEB.premium}
                  hrefBasico={waLink(`Hola Rodrigo! Quiero el ${PLANES_WEB.basico.nombre} para mi marca: `)}
                  hrefPremium={waLink(`Hola Rodrigo! Quiero el ${PLANES_WEB.premium.nombre} para mi marca: `)}
                  whatsapp
                  nota="Sin costo de creación · Mantenimiento incluido · Sin permanencia"
                  link={{ href: "/sitios-web", texto: "Ver todo sobre los sitios web" }}
                />
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. Casos reales: rediseños de tiendas y páginas web, cada uno recorrido completo en celular */}
        <section id="casos" className="scroll-mt-20 border-y border-white/5 bg-white/[0.015] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Titulo eyebrow="Trabajos reales" bajada="Recorridos completos, en celular, de tiendas y páginas funcionando hoy.">Así quedan <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">mis trabajos.</span></Titulo>

            {/* Rediseños de tiendas */}
            <div id="casos-tiendas" className="scroll-mt-24">
              <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Tiendanube</span>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">Rediseños de tiendas</h3>
                </div>
                <a href="/tiendanube" className="shrink-0 text-sm font-bold text-emerald-300 hover:text-emerald-200">Ver el servicio →</a>
              </div>
              <Grilla etiqueta="Rediseños de tiendas">
                {CASOS_TIENDAS.map((c, i) => <CasoCel key={c.id} caso={c} delay={i * 0.08} />)}
                <Proximo texto="Tu tienda puede ser la próxima" detalle="Pasame el link de tu Tiendanube y te muestro cómo quedaría." origen="casos-tiendas-proximo" />
              </Grilla>
            </div>
            {/* Páginas web */}
            <div id="casos-web" className="mt-20 scroll-mt-24">
              <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Sitios web a medida</span>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">Páginas web</h3>
                </div>
                <a href="/sitios-web" className="shrink-0 text-sm font-bold text-emerald-300 hover:text-emerald-200">Ver el servicio →</a>
              </div>
              <Grilla etiqueta="Páginas web">
                {CASOS_WEB.map((c, i) => <CasoCel key={c.id} caso={c} delay={i * 0.08} />)}
                <Proximo texto="Tu página puede ser la próxima" detalle="Con tu marca, tus fotos y tus videos. Te armo una muestra sin cargo." origen="casos-web-proximo" />
              </Grilla>
            </div>

          </div>
        </section>

        {/* 4. Por qué no cobro la creación */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Titulo eyebrow="Por qué trabajo así">No te cobro la creación. <span className="text-neutral-500">Y no desaparezco.</span></Titulo>
            <div className="grid gap-5 md:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-[24px] border border-white/10 bg-white/[0.02] p-6 sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-500">Lo común</span>
                  <ul className="mt-4 space-y-3 text-[15px] text-neutral-400">
                    {[
                      "Te cobran entre $500.000 y $800.000 por hacer la página.",
                      "Te la entregan y no se ocupan más.",
                      "Sin mantenimiento, se pone lenta y queda desactualizada.",
                      "Si nadie se ocupa del alojamiento y el dominio, deja de verse.",
                      "Para que la arreglen: otro pago, más el mantenimiento por mes.",
                    ].map((t) => (
                      <li key={t} className="flex gap-3"><X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />{t}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="h-full rounded-[24px] border border-emerald-400/30 bg-gradient-to-b from-emerald-500/[0.1] to-transparent p-6 sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Con Nevux</span>
                  <ul className="mt-4 space-y-3 text-[15px] text-neutral-200">
                    {[
                      "No pagás la creación: un monto mensual según tu plan.",
                      "Antes de pagar, ves una muestra con tu marca.",
                      "Cambios de precios, productos y promos cuando quieras.",
                      "Siempre rápida, online, actualizada y con copia de seguridad.",
                      "Sin permanencia: la das de baja cuando quieras.",
                    ].map((t) => (
                      <li key={t} className="flex gap-3"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />{t}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { i: Wrench, t: "Mantenimiento mensual", d: "Velocidad, actualizaciones y cambios incluidos." },
                  { i: Search, t: "Preparada para Google", d: "Títulos, descripciones y fotos optimizadas." },
                  { i: MessageCircle, t: "Hablás conmigo", d: "Por WhatsApp, sin bots ni tickets." },
                ].map(({ i: I, t, d }) => (
                  <div key={t} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                    <I className="h-5 w-5 shrink-0 text-emerald-300" />
                    <div><p className="font-bold">{t}</p><p className="mt-1 text-sm text-neutral-400">{d}</p></div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. Cómo trabajo */}
        <section id="como" className="scroll-mt-20 border-y border-white/5 bg-white/[0.015] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Titulo eyebrow="Cómo trabajo">De la idea a tu página, <span className="text-neutral-500">en 4 pasos.</span></Titulo>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PASOS.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.08}>
                  <div className="h-full rounded-[24px] border border-white/10 bg-[#0d0f12] p-6">
                    <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-4xl font-extrabold text-transparent">{p.n}</span>
                    <p className="mt-4 text-lg font-bold">{p.t}</p>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">{p.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Preguntas */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Titulo eyebrow="Preguntas">Antes de arrancar</Titulo>
            <div className="space-y-3">
              {DUDAS.map((d) => (
                <details key={d.q} className="group rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 open:bg-white/[0.04]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                    {d.q}
                    <span className="text-xl text-emerald-300 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{d.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Cierre */}
        <section className="nvx-grain relative overflow-hidden py-20 md:py-28">
          <Glow className="-bottom-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2" color={navidad ? "rgba(214,40,57,0.16)" : "rgba(16,185,129,0.14)"} />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal>
              {navidad && <Regalo className="mx-auto mb-6 h-28 w-28 sm:h-36 sm:w-36" />}
              <h2 className="mb-5 text-[2.2rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                ¿Arrancamos con <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">tu marca?</span>
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-[15px] text-neutral-400 sm:text-lg">{navidad ? "Este año, el regalo es para tu marca: contame qué tenés y te armo una muestra sin compromiso." : "Contame qué tenés y qué querés lograr. Te armo una muestra sin compromiso."}</p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <BotonWA href={WA_TIENDA} origen="cierre-inicio-tienda" className="w-full sm:w-auto">Analizá mi tienda</BotonWA>
                <BotonWA href={WA_WEB} origen="cierre-inicio-web" variante="linea" className="w-full sm:w-auto">Quiero un sitio web</BotonWA>
              </div>
              <p className="mt-5 text-xs text-neutral-500">Te responde Rodrigo, creador de Nevux. Una persona, no un bot.</p>
            </Reveal>
          </div>
        </section>

        <PieGeneral />
      </div>
    </MotionConfig>
  );
}
