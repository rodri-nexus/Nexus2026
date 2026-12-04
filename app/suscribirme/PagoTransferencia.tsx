"use client";

import { useState } from "react";
import { Copy, Check, MessageCircle } from "lucide-react";

// Pago por transferencia: alias para copiar y botón para mandar el comprobante por WhatsApp
export default function PagoTransferencia({ alias, precio, tienda, whatsapp }: { alias: string; precio: string; tienda?: string; whatsapp: string }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(alias);
    } catch {
      const t = document.createElement("textarea");
      t.value = alias;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2200);
  };
  const texto = `Hola! Ya transferí ${precio} de la suscripción a Nevux${tienda ? ` de ${tienda}` : ""}. Te paso el comprobante.`;
  return (
    <div>
      <div className="rounded-2xl border border-[#c9a45c]/40 bg-[linear-gradient(135deg,rgba(246,226,174,0.08),rgba(185,138,62,0.04))] p-4">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-neutral-400">Transferí {precio} al alias</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="text-2xl font-black tracking-tight select-all text-[#f6e2ae]">{alias}</span>
          <button
            type="button"
            onClick={copiar}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/15 px-3.5 py-2.5 text-sm font-bold transition-colors"
          >
            {copiado ? <Check className="w-4 h-4 text-[#e6c47a]" /> : <Copy className="w-4 h-4" />}
            {copiado ? "Copiado" : "Copiar"}
          </button>
        </div>
      </div>
      <a
        href={`${whatsapp.split("?")[0]}?text=${encodeURIComponent(texto)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 w-full inline-flex items-center justify-center gap-2.5 bg-[linear-gradient(135deg,#f6e2ae_0%,#dcb46a_45%,#b98a3e_100%)] hover:brightness-110 text-[#1a1408] font-black text-base px-7 py-4 rounded-2xl transition-all shadow-[0_12px_40px_-10px_rgba(220,180,106,0.65)] active:scale-95"
      >
        <MessageCircle className="w-5 h-5" />
        Ya transferí: mandar comprobante
      </a>
    </div>
  );
}
