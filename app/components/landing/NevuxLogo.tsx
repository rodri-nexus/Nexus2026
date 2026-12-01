"use client";

import { useEffect, useState } from "react";
import { FIN_NAVIDAD } from "@/app/components/navidad/piezas";

export default function NevuxLogo({
  size = "medium",
  showText = true,
  textColor = "#000000",
  gorro,
}: {
  size?: "small" | "medium" | "large";
  showText?: boolean;
  textColor?: string;
  // Navidad: gorro de Papá Noel inclinado sobre el círculo. Sin indicar, se pone solo hasta Reyes (FIN_NAVIDAD).
  gorro?: boolean;
}) {
  const [enFecha, setEnFecha] = useState(false);
  useEffect(() => setEnFecha(Date.now() < FIN_NAVIDAD), []);
  const conGorro = gorro ?? enFecha;
  const sizes = {
    small: { icon: 24, text: "1.1rem", gap: "0.4rem" },
    medium: { icon: 32, text: "1.5rem", gap: "0.5rem" },
    large: { icon: 48, text: "2rem", gap: "0.65rem" },
  };

  const currentSize = sizes[size];

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: currentSize.gap,
        userSelect: "none",
      }}
    >
      {/* Ícono SVG - N Monograma Futurista */}
      <span style={{ position: "relative", display: "inline-block", lineHeight: 0 }}>
      <svg
        width={currentSize.icon}
        height={currentSize.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Degradé para la diagonal de la N que se desvanece hacia la derecha */}
          <linearGradient
            id="nevuxDiagonalGrad"
            x1="13.5"
            y1="11.5"
            x2="28.5"
            y2="30.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Círculo base negro */}
        <circle cx="20" cy="20" r="20" fill="#000000" />

        {/* Trazo vertical izquierdo */}
        <rect x="13.5" y="11.5" width="3.5" height="17" fill="#FFFFFF" />

        {/* Trazo vertical derecho superior */}
        <rect x="23" y="11.5" width="3.5" height="9" fill="#FFFFFF" />

        {/* Trazo diagonal cortante que se desvanece al salir */}
        <polygon
          points="13.5,11.5 17,11.5 28.5,30.5 25,30.5"
          fill="url(#nevuxDiagonalGrad)"
        />
      </svg>
      {conGorro && (
        <svg
          aria-hidden="true"
          viewBox="0 0 48 40"
          width={currentSize.icon * 1.05}
          style={{ position: "absolute", left: currentSize.icon * -0.12, top: currentSize.icon * -0.52, overflow: "visible", pointerEvents: "none", transform: "rotate(-16deg)", transformOrigin: "50% 100%" }}
        >
          {/* Cono rojo con sombra y punta caída */}
          <path d="M6 30 C 10 14, 22 4, 34 6 C 40 7, 44 12, 43 20 C 41 16, 37 14, 33 15 C 36 20, 38 25, 38 30 Z" fill="#d62839" />
          <path d="M22 9 C 30 6, 38 8, 40 14 C 36 12, 31 12, 28 14 Z" fill="#a51d2d" opacity=".55" />
          <circle cx="43.5" cy="21.5" r="4.6" fill="#ffffff" />
          {/* Borde de piel blanca */}
          <rect x="3" y="27" width="38" height="9" rx="4.5" fill="#ffffff" />
          <rect x="3" y="31.5" width="38" height="4.5" rx="2.2" fill="#e6ecf5" />
        </svg>
      )}
      </span>

      {/* Texto Nevux */}
      {showText && (
        <span
          style={{
            fontSize: currentSize.text,
            fontWeight: 800,
            color: textColor,
            letterSpacing: "-0.03em",
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          Nevux
        </span>
      )}
    </div>
  );
        }
