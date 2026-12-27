// Carrusel del jueves 24/12, Nochebuena (@nevux.app): Gracias 2026, los trabajos reales del año (los que están en nevux.ar).
// Solo casos reales cargados en el sitio, con captura de su recorrido. Sin cifras.
// Uso: node scripts/instagram/generar.js gracias-2026
const HASHTAGS = "#tiendanube #emprendedoresargentinos #paginasweb #navidad #emprender";
const N = { navidad: true };
const C = "../../public/casos/";
const caso = (num, titulo, texto, id) => ({ ...N, tipo: "foto", clase: "despues", etiqueta: num, titulo, texto, img: `${C}${id}/recorrido.jpg` });

module.exports = [
  {
    carpeta: "28-gracias-2026",
    nombre: "Gracias 2026: lo que hicimos este año",
    placas: [
      { ...N, tipo: "portada", eyebrow: "Nochebuena 🎄",
        titulo: 'Gracias por <span class="oro">confiar</span> este 2026',
        sub: "Estas son las tiendas y páginas que hicimos este año. Deslizá →" },
      caso("TIENDANUBE · EQUIPOS MATEROS", 'Hogar <span class="oro">Digital</span>', "", "hogar-digital"),
      caso("TIENDANUBE · ROPA DE MUJER", 'Moda <span class="oro">Mía</span>', "", "moda-mia"),
      caso("TIENDANUBE · ACCESORIOS POR MAYOR", '<span class="oro">Nazarena</span>', "", "nazarena"),
      caso("TIENDANUBE · CAMISETAS", 'Gema <span class="oro">Sport</span>', "", "gema-sport"),
      caso("TIENDANUBE · PERFUMES ÁRABES", '<span class="oro">Perfumez</span>', "", "perfumez"),
      caso("PÁGINA WEB · GIMNASIO EN DIAMANTE", 'Power <span class="oro">Gym</span>', "", "power-gym"),
      caso("PÁGINA WEB · ROPA", '<span class="oro">Cherry</span>', "", "cherry"),
      { ...N, tipo: "cta", ultima: true, eyebrow: "Feliz Navidad 🎄",
        titulo: 'En 2027, <span class="oro">¿la tuya?</span>',
        texto: 'Gracias a cada persona que me confió su negocio. Que estas fiestas vengan con muchas ventas.<br><br>Si querés arrancar el año con tu tienda o tu página, comentá <span class="palabra">2027</span>.' },
    ],
    caption: `🎄 Gracias por confiar este 2026.

Estas son las tiendas y páginas que hicimos este año, cada una con su estilo:

🧉 Hogar Digital · Tiendanube
👗 Moda Mía · Tiendanube
💍 Nazarena · Tiendanube
⚽ Gema Sport · Tiendanube
🌙 Perfumez · Tiendanube
💪 Power Gym · página web
👕 Cherry · página web

Gracias a cada persona que me confió su negocio. Que estas fiestas vengan con muchas ventas y con tiempo para descansar ✨

👉 Si querés arrancar el 2027 con tu tienda o tu página lista, comentá 2027 y te escribo.

¡Feliz Navidad! 🎁

${HASHTAGS}`,
  },
];
