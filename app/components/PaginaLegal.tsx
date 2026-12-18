import type { ReactNode } from "react";
import NevuxLogo from "@/app/components/landing/NevuxLogo";

// Estructura simple para Privacidad y Soporte (las que pide la ficha de la app en la Tienda de aplicaciones de Tiendanube).
export default function PaginaLegal({ titulo, bajada, children }: { titulo: string; bajada?: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#07080a] text-white font-sans flex flex-col">
      <header className="border-b border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <a href="/" aria-label="Inicio">
            <NevuxLogo size="medium" textColor="#ffffff" />
          </a>
        </div>
      </header>
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">{titulo}</h1>
        {bajada && <p className="text-neutral-300 leading-relaxed mb-8">{bajada}</p>}
        <div className="space-y-8 text-neutral-300 leading-relaxed [&_h2]:text-white [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mb-2 [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
          {children}
        </div>
      </main>
      <footer className="border-t border-white/5 py-6 text-center text-sm text-neutral-400">Nevux · nevux.ar</footer>
    </div>
  );
}
