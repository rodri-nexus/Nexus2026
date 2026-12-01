import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"], 
  display: "swap",
  preload: true,
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
});

// Lo que muestran WhatsApp, Instagram, Facebook y Google al compartir o buscar nevux.ar.
// La imagen es un archivo fijo (public/compartir.jpg, ver scripts/compartir/): WhatsApp descarta las imágenes que tardan en generarse.
const TITULO = "Nevux | No te faltan visitas. Te faltan ventas.";
const DESCRIPCION =
  "Convertimos las fichas de tu Tiendanube en páginas que venden. Análisis gratis de tu tienda por WhatsApp. Sin apps y sin cambiar de plantilla.";
const IMAGEN = {
  // Navidad 2026: imagen con el pueblo nevado (scripts/compartir/navidad.js). Después de Reyes volver a compartir.jpg
  url: "https://nevux.ar/compartir-navidad.jpg",
  secureUrl: "https://nevux.ar/compartir-navidad.jpg",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Nevux en Navidad · Tu marca, a otro nivel",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://nevux.ar"),
  title: TITULO,
  description: DESCRIPCION,
  applicationName: "Nevux",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: ["/icon-192.png"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    url: "https://nevux.ar",
    siteName: "Nevux",
    locale: "es_AR",
    type: "website",
    images: [IMAGEN],
  },
  twitter: { card: "summary_large_image", title: TITULO, description: DESCRIPCION, images: [IMAGEN.url] },
  // SEO adicional
  keywords: ["tiendanube", "diseño", "conversión", "ventas", "ecommerce", "argentina", "ficha de producto"],
  authors: [{ name: "Rodrigo, Nevux" }],
  creator: "Nevux",
  publisher: "Nevux",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        {/* Preconnect y DNS prefetch para recursos críticos */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        
        {/* Preload recursos críticos del hero */}
        <link rel="preload" href="/landing/hero-ficha.jpg" as="image" type="image/jpeg" />
        <link rel="preload" href="/casos/premium/demo.jpg" as="image" type="image/jpeg" />
        
        {/* Prefetch para videos (solo el poster al inicio) */}
        <link rel="prefetch" href="/casos/premium/demo.mp4" as="video" type="video/mp4" />

        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-HTK0Y1WNRZ"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-HTK0Y1WNRZ', {
            page_path: window.location.pathname,
            send_page_view: true
          });
        `,
          }}
        />

        {/* Facebook Pixel. Sin el <noscript> de respaldo: React lo renderiza igual y la imagen
            sumaba un segundo PageView en cada carga. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1814965146452140');
          fbq('track', 'PageView');
        `,
          }}
        />
      </head>
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
