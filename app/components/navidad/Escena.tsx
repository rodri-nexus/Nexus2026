"use client";

// Escena navideña de la portada de nevux.ar (diciembre 2026): noche con luna y estrellas, pueblo nevado con ventanas
// encendidas y humo, trineo con renos cruzando la luna y Papá Noel que se mete por la chimenea al bajar.
// Todo es SVG propio y CSS: solo se animan transform y opacity. Con "reducir movimiento" queda la escena quieta.

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

// Estrellas fijas (pseudoaleatorias, iguales en el servidor y en el navegador)
const ESTRELLAS = Array.from({ length: 70 }, (_, i) => {
  const r = (n: number) => { const x = Math.sin(i * 9301 + n * 49297) * 233280; return x - Math.floor(x); };
  return { x: r(1) * 1440, y: r(2) * 430, r: 0.6 + r(3) * 1.6, d: (r(4) * 4).toFixed(2), t: (2.4 + r(5) * 3).toFixed(2) };
});

function Casa({ x, y, w, h, techo, pared, ventanas, chimenea, humo, puerta = true }: {
  x: number; y: number; w: number; h: number; techo: string; pared: string; ventanas: [number, number][]; chimenea?: number; humo?: number; puerta?: boolean;
}) {
  const alto = w * 0.55, cx = x + w / 2;
  return (
    <g>
      {chimenea !== undefined && (
        <g>
          <rect x={x + chimenea} y={y - alto * 0.85} width={w * 0.13} height={alto * 0.7} fill="#5b2a22" />
          <rect x={x + chimenea - 3} y={y - alto * 0.88} width={w * 0.13 + 6} height={8} rx={3} fill="#f4f7ff" />
          {humo !== undefined && [0, 1, 2].map((k) => (
            <circle key={k} className="nvx-humo" cx={x + chimenea + w * 0.065} cy={y - alto * 0.95} r={7 + k * 2} fill="#cfd8ec" style={{ animationDelay: `${humo + k * 1.1}s` }} />
          ))}
        </g>
      )}
      <rect x={x} y={y} width={w} height={h} fill={pared} />
      <rect x={x} y={y} width={w} height={h} fill="url(#nvx-sombra-pared)" />
      {ventanas.map(([vx, vy], k) => (
        <g key={k}>
          <rect x={x + vx - 4} y={y + vy - 4} width={30} height={34} rx={4} fill="#ffcf6b" opacity={0.18} className="nvx-ventana-halo" style={{ animationDelay: `${k * 0.7}s` }} />
          <rect x={x + vx} y={y + vy} width={22} height={26} rx={2} fill="#ffd27a" className="nvx-ventana" style={{ animationDelay: `${k * 0.9}s` }} />
          <path d={`M${x + vx + 11} ${y + vy}v26M${x + vx} ${y + vy + 13}h22`} stroke="#5b3a1e" strokeWidth={2} />
        </g>
      ))}
      {puerta && <rect x={cx - 13} y={y + h - 40} width={26} height={40} rx={12} fill="#3b1f14" />}
      {/* Techo con nieve que cae por los bordes */}
      <path d={`M${x - 14} ${y + 4} L${cx} ${y - alto} L${x + w + 14} ${y + 4} Z`} fill={techo} />
      <path d={`M${x - 16} ${y + 6} L${cx} ${y - alto - 4} L${x + w + 16} ${y + 6} l-6 6 q-6 8 -10 -2 q-8 10 -12 0 L${cx} ${y - alto + 10} L${x + 10} ${y + 6} q-4 10 -12 2 q-4 8 -8 2 Z`} fill="#f4f7ff" />
      <rect x={x - 6} y={y + h - 6} width={w + 12} height={10} rx={5} fill="#eef3ff" />
    </g>
  );
}

function Pino({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const luces = ["#ff4d6d", "#ffd166", "#5ee6a8", "#7cc7ff"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-5} y={-8} width={10} height={16} fill="#4a2c1a" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <path d={`M${-46 + k * 9} ${-10 - k * 34} L0 ${-62 - k * 34} L${46 - k * 9} ${-10 - k * 34} Z`} fill={k % 2 ? "#13553f" : "#0f4a36"} />
          <path d={`M${-46 + k * 9} ${-10 - k * 34} q12 -8 22 2 q12 -9 24 0 q12 -9 24 -2 L${46 - k * 9} ${-10 - k * 34} q-10 6 -20 0 q-12 7 -26 0 q-12 7 -24 0 Z`} fill="#eef3ff" opacity={0.9} />
          {[-1, 0, 1].map((j) => (
            <circle key={j} cx={j * (22 - k * 6)} cy={-24 - k * 34} r={3} fill={luces[(k + j + 4) % 4]} className="nvx-luz" style={{ animationDelay: `${(k + j + 3) * 0.37}s` }} />
          ))}
        </g>
      ))}
      <path d="M0 -112 l4 9 10 1 -8 6 3 10 -9 -6 -9 6 3 -10 -8 -6 10 -1z" fill="#ffd166" />
    </g>
  );
}

function Reno({ x, nariz = false, d = 0 }: { x: number; nariz?: boolean; d?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="nvx-pata" style={{ animationDelay: `${d}s` }}><path d="M-12 6 l-6 16" stroke="#6b4226" strokeWidth={4} strokeLinecap="round" /></g>
      <g className="nvx-pata-b" style={{ animationDelay: `${d}s` }}><path d="M14 6 l8 15" stroke="#6b4226" strokeWidth={4} strokeLinecap="round" /></g>
      <ellipse cx={0} cy={0} rx={22} ry={10} fill="#9a6232" />
      <ellipse cx={-4} cy={3} rx={14} ry={5} fill="#c48a54" opacity={0.6} />
      <path d="M-20 -3 q-8 -4 -10 2" stroke="#9a6232" strokeWidth={5} strokeLinecap="round" fill="none" />
      <g className="nvx-pata-b" style={{ animationDelay: `${d + 0.15}s` }}><path d="M-6 7 l2 16" stroke="#7a4b2a" strokeWidth={4} strokeLinecap="round" /></g>
      <g className="nvx-pata" style={{ animationDelay: `${d + 0.15}s` }}><path d="M18 5 l2 16" stroke="#7a4b2a" strokeWidth={4} strokeLinecap="round" /></g>
      <path d="M16 -4 q8 -10 14 -20" stroke="#9a6232" strokeWidth={9} strokeLinecap="round" fill="none" />
      <ellipse cx={34} cy={-25} rx={10} ry={7} fill="#a86c38" transform="rotate(18 34 -25)" />
      <path d="M30 -32 l-4 -14 M27 -42 l-7 -4 M27 -40 l4 -9 M36 -32 l2 -14 M37 -42 l6 -5" stroke="#e9d3a6" strokeWidth={2.6} strokeLinecap="round" fill="none" />
      <circle cx={36} cy={-27} r={1.8} fill="#1b1b1b" />
      {nariz ? (
        <g><circle cx={44} cy={-22} r={9} fill="#ff3b5c" opacity={0.35} className="nvx-nariz" /><circle cx={44} cy={-22} r={4.2} fill="#ff3b5c" /></g>
      ) : <circle cx={43} cy={-22} r={3} fill="#3a2414" />}
    </g>
  );
}

function Trineo() {
  return (
    <g>
      {/* Riendas doradas */}
      <path d="M52 -6 C 90 -18, 130 -12, 160 -14 S 230 -16, 262 -14" stroke="#ffd166" strokeWidth={1.6} fill="none" opacity={0.9} />
      {[0, 1, 2, 3].map((k) => <Reno key={k} x={90 + k * 58} nariz={k === 3} d={k * 0.11} />)}
      {/* Trineo con regalos */}
      <rect x={-2} y={-34} width={22} height={20} rx={2} fill="#2fb57d" /><rect x={7} y={-34} width={4} height={20} fill="#ffd166" />
      <rect x={18} y={-42} width={20} height={28} rx={2} fill="#4c7dff" /><rect x={26} y={-42} width={4} height={28} fill="#ffffff" />
      <rect x={-12} y={-26} width={14} height={12} rx={2} fill="#ffd166" />
      <path d="M-24 -16 H56 Q60 -16 58 -10 L52 6 H-16 Q-28 6 -28 -6 Z" fill="#d62839" />
      <path d="M-24 -16 H56" stroke="#ffd166" strokeWidth={3} />
      <path d="M-30 14 H52 Q66 14 66 2" stroke="#ffd166" strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d="M-14 6 v8 M40 6 v8" stroke="#ffd166" strokeWidth={3} />
      {/* Estela de brillos */}
      {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} className="nvx-estela" cx={-40 - k * 22} cy={6 + (k % 2) * 6} r={2.6 - k * 0.3} fill="#ffe39a" style={{ animationDelay: `${k * 0.12}s` }} />)}
    </g>
  );
}

// Papá Noel saludando, dibujado con el borde de la chimenea en y = 0 (lo de abajo queda adentro)
function PapaNoel() {
  return (
    <g>
      <ellipse cx={-24} cy={-26} rx={17} ry={22} fill="#8a5a2b" /><path d="M-32 -46 q8 -8 16 0" stroke="#5e3b1a" strokeWidth={3} fill="none" />
      <ellipse cx={0} cy={-4} rx={24} ry={30} fill="#d62839" />
      <rect x={-3} y={-34} width={6} height={36} fill="#f6f6f6" />
      <rect x={-24} y={-10} width={48} height={8} fill="#1f1f1f" /><rect x={-6} y={-12} width={12} height={12} rx={2} fill="none" stroke="#ffd166" strokeWidth={3} />
      {/* Brazo que saluda */}
      <g className="nvx-saludo">
        <path d="M18 -22 q16 -8 20 -30" stroke="#d62839" strokeWidth={11} strokeLinecap="round" fill="none" />
        <circle cx={38} cy={-54} r={7} fill="#f6f6f6" /><circle cx={39} cy={-60} r={6.5} fill="#1f1f1f" />
      </g>
      <path d="M-18 -20 q-10 8 -6 18" stroke="#d62839" strokeWidth={10} strokeLinecap="round" fill="none" />
      {/* Cara, barba y gorro */}
      <circle cx={0} cy={-46} r={12} fill="#f2c4a0" />
      <path d="M-15 -46 q0 26 15 28 q15 -2 15 -28 q-6 8 -15 8 q-9 0 -15 -8z" fill="#f6f6f6" />
      <path d="M-8 -42 q8 -6 16 0 q-8 4 -16 0z" fill="#ffffff" />
      <circle cx={0} cy={-45} r={3} fill="#e8957a" />
      <circle cx={-5} cy={-50} r={1.6} fill="#2b1a10" /><circle cx={5} cy={-50} r={1.6} fill="#2b1a10" />
      <path d="M-13 -56 q2 -20 18 -22 q14 2 18 22 l-6 4 q-2 -12 -12 -14 q-10 2 -12 14z" fill="#d62839" transform="rotate(-8 0 -56)" />
      <path d="M8 -76 q14 -6 20 6" stroke="#d62839" strokeWidth={7} strokeLinecap="round" fill="none" />
      <circle cx={29} cy={-68} r={5.5} fill="#f6f6f6" />
      <rect x={-15} y={-60} width={30} height={7} rx={3.5} fill="#f6f6f6" />
    </g>
  );
}

export default function Escena({ children }: { children?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Papá Noel se mete por la chimenea entre el 10 % y el 55 % del recorrido; después salen chispas y se prenden las luces
  const bajar = useTransform(p, [0.08, 0.55], [0, 165]);
  const chispas = useTransform(p, [0.5, 0.58, 0.8], [0, 1, 0.15]);
  const luzCasa = useTransform(p, [0.5, 0.65], [0, 1]);
  const regalo = useTransform(p, [0.62, 0.78], [0, 1]);
  const textoY = useTransform(p, [0, 1], [0, -60]);

  // Casa del centro: chimenea en (769, 470)
  const CH = { x: 752, y: 470, w: 34 };

  return (
    <section ref={ref} className="relative h-[175vh] md:h-[190vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-gradient-to-b from-[#050816] via-[#0a1535] to-[#0d1a3f]">
        <svg className="absolute bottom-0 left-1/2 h-auto w-[205vw] max-w-none -translate-x-1/2 sm:w-[150vw] lg:left-[62%] lg:w-[max(128vw,165vh)]" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <defs>
            <linearGradient id="nvx-cielo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0d1a3f" stopOpacity="0" /><stop offset=".3" stopColor="#0d1a3f" /><stop offset="1" stopColor="#1b3266" />
            </linearGradient>
            <radialGradient id="nvx-luna-halo"><stop offset="0" stopColor="#fff3c4" stopOpacity=".55" /><stop offset=".35" stopColor="#ffe6a0" stopOpacity=".18" /><stop offset="1" stopColor="#ffe6a0" stopOpacity="0" /></radialGradient>
            <linearGradient id="nvx-sombra-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".35" /><stop offset=".3" stopColor="#000" stopOpacity="0" /></linearGradient>
            <linearGradient id="nvx-nieve" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4f7ff" /><stop offset="1" stopColor="#c9d6f2" /></linearGradient>
            <radialGradient id="nvx-calido"><stop offset="0" stopColor="#ffb648" stopOpacity=".55" /><stop offset="1" stopColor="#ffb648" stopOpacity="0" /></radialGradient>
            <clipPath id="nvx-boca-chimenea"><rect x="0" y="-200" width="1440" height={CH.y + 200} /></clipPath>
          </defs>
          <rect width="1440" height="900" fill="url(#nvx-cielo)" />
          {ESTRELLAS.map((e, i) => <circle key={i} cx={e.x} cy={e.y} r={e.r} fill="#fff" className="nvx-estrella" style={{ animationDelay: `${e.d}s`, animationDuration: `${e.t}s` }} />)}
          {/* Luna */}
          <circle cx="980" cy="210" r="230" fill="url(#nvx-luna-halo)" />
          <circle cx="980" cy="210" r="78" fill="#fff4d2" />
          <circle cx="952" cy="190" r="12" fill="#f1e2b5" /><circle cx="1004" cy="236" r="16" fill="#f1e2b5" /><circle cx="1010" cy="182" r="7" fill="#f1e2b5" />
          {/* Trineo cruzando el cielo */}
          {!quieto && (
            <g className="nvx-vuelo"><g className="nvx-ola"><Trineo /></g></g>
          )}
          {/* Montañas lejanas */}
          <path d="M0 620 L140 520 L260 600 L400 480 L560 610 L700 520 L860 600 L1010 470 L1160 590 L1300 500 L1440 580 V900 H0 Z" fill="#22396d" />
          <path d="M140 520 l40 30 -22 -4 -18 16 -16 -16 -24 6z M400 480 l46 40 -24 -6 -22 18 -18 -18 -26 8z M1010 470 l50 44 -26 -6 -24 20 -20 -20 -28 8z M1300 500 l42 36 -22 -6 -20 16 -16 -16 -24 6z" fill="#e7eeff" opacity=".85" />
          <path d="M0 680 Q260 610 520 670 T1040 660 T1440 650 V900 H0 Z" fill="#2c4a86" />
          {/* Pueblo */}
          <Pino x={300} y={772} s={1.15} />
          <Casa x={330} y={660} w={130} h={110} techo="#2f3f6e" pared="#7b4a32" ventanas={[[22, 30], [84, 30]]} chimenea={86} humo={0.4} />
          <Pino x={500} y={778} s={0.9} />
          <Casa x={520} y={680} w={96} h={90} techo="#5a2235" pared="#8c5a3c" ventanas={[[36, 26]]} />
          {/* Casa del centro: la de Papá Noel */}
          <circle cx="720" cy="690" r="210" fill="url(#nvx-calido)" opacity=".5" />
          <motion.circle cx="720" cy="690" r="220" fill="url(#nvx-calido)" style={{ opacity: quieto ? 0.6 : luzCasa }} />
          <g>
            <rect x={CH.x} y={CH.y} width={CH.w} height={110} fill="#6a2f25" />
            <path d={`M${CH.x} ${CH.y + 22}h${CH.w}M${CH.x} ${CH.y + 44}h${CH.w}M${CH.x} ${CH.y + 66}h${CH.w}M${CH.x + 17} ${CH.y}v22M${CH.x + 8} ${CH.y + 22}v22M${CH.x + 26} ${CH.y + 22}v22M${CH.x + 17} ${CH.y + 44}v22`} stroke="#4a1f18" strokeWidth={2} />
          </g>
          {/* Papá Noel: se recorta en la boca de la chimenea mientras baja */}
          <g clipPath="url(#nvx-boca-chimenea)">
            <motion.g style={{ y: quieto ? 0 : bajar }}>
              <g transform={`translate(${CH.x + CH.w / 2} ${CH.y + 2}) scale(1.35)`}><PapaNoel /></g>
            </motion.g>
          </g>
          <rect x={CH.x - 5} y={CH.y - 6} width={CH.w + 10} height={12} rx={4} fill="#f4f7ff" />
          <Casa x={630} y={600} w={180} h={170} techo="#3a1d2a" pared="#8f3b2f" ventanas={[[26, 40], [132, 40], [79, 92]]} />
          {/* Chispas al entrar */}
          <motion.g style={{ opacity: quieto ? 0 : chispas }}>
            {[[-22, -30], [0, -46], [24, -28], [-12, -60], [16, -66], [34, -48], [-34, -50]].map(([dx, dy], k) => (
              <path key={k} d={`M${CH.x + 17 + dx} ${CH.y + dy} l2 -6 2 6 6 2 -6 2 -2 6 -2 -6 -6 -2z`} fill={k % 2 ? "#ffd166" : "#ffffff"} />
            ))}
          </motion.g>
          {/* Regalo que aparece en la puerta */}
          <motion.g style={{ opacity: quieto ? 1 : regalo }}>
            <rect x="742" y="748" width="30" height="22" rx="3" fill="#d62839" /><rect x="754" y="748" width="6" height="22" fill="#ffd166" />
            <rect x="739" y="742" width="36" height="8" rx="2" fill="#e8364a" /><path d="M757 742 q-12 -14 -14 -2 q8 4 14 2 q6 2 14 -2 q-2 -12 -14 2" fill="#ffd166" />
          </motion.g>
          <Casa x={840} y={672} w={110} h={98} techo="#244a3c" pared="#7a4c33" ventanas={[[20, 28], [68, 28]]} chimenea={18} humo={1.2} />
          <Pino x={985} y={778} s={1} />
          <Casa x={1010} y={650} w={140} h={120} techo="#3a2d5c" pared="#865236" ventanas={[[24, 32], [94, 32]]} chimenea={98} humo={2} />
          <Pino x={1190} y={774} s={1.2} />
          {/* Nieve del suelo */}
          <path d="M0 770 Q200 750 420 772 T860 768 T1440 760 V900 H0 Z" fill="url(#nvx-nieve)" />
          <path d="M0 830 Q300 800 640 828 T1440 818 V900 H0 Z" fill="#ffffff" opacity=".75" />
          {/* Fundido con la página */}
          <rect y="860" width="1440" height="40" fill="#070b18" opacity=".0" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#070b18]" />
        {/* En computadora, sombra suave detrás del texto para que se lea sobre el pueblo */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-[#050816]/80 via-[#050816]/40 to-transparent lg:block" />
        <motion.div style={{ y: quieto ? 0 : textoY }} className="relative z-10 h-full">{children}</motion.div>
      </div>
    </section>
  );
}
