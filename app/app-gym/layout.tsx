import type { Metadata, Viewport } from "next";
import { Anton, Inter, Kaushan_Script } from "next/font/google";

// Demo privada de la app de gestión de Power Gym. No se indexa ni se enlaza desde ningún lado.
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--pg-t", display: "swap" });
const kaushan = Kaushan_Script({ subsets: ["latin"], weight: "400", variable: "--pg-s", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--pg-b", display: "swap" });

export function generateMetadata(): Metadata {
  return {
  title: "Power Gym · App",
  description: "Gestión de socios, cuotas, clases y rutinas.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: null,
  twitter: null,
  appleWebApp: { capable: true, title: "Power Gym", statusBarStyle: "black-translucent" },
  icons: { icon: "/app-gym/app-192.png", apple: "/app-gym/apple-180.png" },
  manifest: "/app-gym/manifest.webmanifest",
  };
}

export const viewport: Viewport = { themeColor: "#07050c", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${anton.variable} ${kaushan.variable} ${inter.variable} pg-raiz min-h-screen bg-pg-bg text-white antialiased`} style={{ fontFamily: "var(--pg-b), system-ui, sans-serif" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        body{background:#07050c}
        .pg-raiz{overflow-x:clip}
        .pg-escaneo{background:linear-gradient(180deg,transparent 0%,rgba(166,240,30,.0) 40%,rgba(166,240,30,.45) 50%,rgba(166,240,30,0) 60%,transparent 100%);background-size:100% 220%;animation:pg-esc 1.6s linear infinite}
        @keyframes pg-esc{from{background-position:0 100%}to{background-position:0 -120%}}
        .pg-raiz .grid>*{min-width:0}
        @keyframes pgSube{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        .pg-sube{animation:pgSube .28s cubic-bezier(.2,.8,.2,1) both}
        @keyframes pgEntra{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        .pg-entra{animation:pgEntra .35s ease both}
        .pg-brillo{background:radial-gradient(60% 50% at 15% 0%,rgba(157,60,255,.28),transparent 70%),radial-gradient(50% 40% at 100% 10%,rgba(166,240,30,.10),transparent 70%)}
        input[type=number]::-webkit-inner-spin-button{opacity:.3}
        select option{background:#0e0a18}
      ` }} />
      {children}
      <div id="pg-capa" />
    </div>
  );
}
