// Manifiesto para instalar la app en el celular (pantalla completa, ícono propio)
export function manifiesto(inicio: string, id: string, nombre: string, corto = "Power Gym") {
  return new Response(
    JSON.stringify({
      id,
      name: nombre,
      short_name: corto,
      description: "Socios, cuotas, clases y rutinas de Power Gym.",
      start_url: inicio,
      scope: inicio,
      display: "standalone",
      orientation: "portrait",
      background_color: "#07050c",
      theme_color: "#07050c",
      lang: "es-AR",
      icons: [
        { src: "/app-gym/app-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/app-gym/app-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/app-gym/app-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    }),
    { headers: { "Content-Type": "application/manifest+json", "Cache-Control": "public, max-age=3600", "X-Robots-Tag": "noindex" } }
  );
}
