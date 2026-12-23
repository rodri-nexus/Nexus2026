"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Home, Dumbbell, CalendarDays, TrendingUp, CreditCard, LogOut, Flame, Megaphone, Check, PlayCircle, Timer, X, Trophy, MessageCircle, ChevronRight, Pin } from "lucide-react";
import type { Datos, Serie } from "@/lib/gym/tipos";
import { esReal, ponerClave, entrar, estadoCuota, planDe, rutinaDe, racha, cambiar, uid, linkWhatsapp } from "@/lib/gym/store";
import { hoy, diaSemana, proximoDia, fechaCorta, fechaLarga, nombreMes, pesos, sumarDias, DIAS_C, fechaNum, periodoActual, horaAhora } from "@/lib/gym/fechas";
import { Campo, Entrada, Modal, Avatar, Boton, Etiqueta, EtiquetaCuota, Linea, Progreso, Seccion, Tarjeta, Vacio, cx, toast } from "./ui";
import { linkVideo } from "./admin/Ejercicios";

type Tab = "inicio" | "rutina" | "clases" | "progreso" | "cuota";

export default function SocioApp({ d, socioId }: { d: Datos; socioId: string }) {
  const [tab, setTab] = useState<Tab>("inicio");
  const ir = (t: Tab) => {
    setTab(t);
    scrollTo({ top: 0 });
  };
  const TABS: { id: Tab; texto: string; icono: JSX.Element }[] = [
    { id: "inicio", texto: "Inicio", icono: <Home size={20} /> },
    { id: "rutina", texto: "Rutina", icono: <Dumbbell size={20} /> },
    { id: "clases", texto: "Clases", icono: <CalendarDays size={20} /> },
    { id: "progreso", texto: "Progreso", icono: <TrendingUp size={20} /> },
    { id: "cuota", texto: "Cuota", icono: <CreditCard size={20} /> },
  ];
  return (
    <div className="mx-auto min-h-screen max-w-md">
      <header className="sticky top-0 z-30 flex items-center justify-between bg-pg-bg/85 px-4 pb-2.5 pt-[max(12px,env(safe-area-inset-top))] backdrop-blur">
        <img src="/app-gym/logo.png" alt="Power Gym" className="h-7" />
        <button onClick={() => entrar(null)} className="flex items-center gap-1.5 text-xs text-pg-gris">
          <LogOut size={15} /> Salir
        </button>
      </header>
      <main className="pg-brillo min-h-screen px-4 pb-28 pt-2">
        <div key={tab} className="pg-entra">
          {tab === "inicio" && <Inicio d={d} socioId={socioId} ir={ir} />}
          {tab === "rutina" && <Rutina d={d} socioId={socioId} />}
          {tab === "clases" && <Clases d={d} socioId={socioId} />}
          {tab === "progreso" && <Progresos d={d} socioId={socioId} />}
          {tab === "cuota" && <Cuota d={d} socioId={socioId} />}
        </div>
      </main>
      <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto grid max-w-md grid-cols-5 border-t border-pg-line bg-pg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => ir(t.id)} className={cx("flex h-16 flex-col items-center justify-center gap-1 text-[10.5px] font-semibold", tab === t.id ? "text-pg-lima" : "text-pg-gris")}>
            {t.icono}
            {t.texto}
          </button>
        ))}
      </nav>
    </div>
  );
}

type P = { d: Datos; socioId: string };

function Inicio({ d, socioId, ir }: P & { ir: (t: Tab) => void }) {
  const s = d.socios.find((x) => x.id === socioId)!;
  const e = estadoCuota(d, s);
  const r = rutinaDe(d, s.id);
  const H = hoy();
  const sem = racha(d, s.id);
  const delMes = d.ingresos.filter((i) => i.socioId === s.id && i.fecha.slice(0, 7) === H.slice(0, 7)).length;
  const plan = planDe(d, s);
  const meta = (plan?.veces ?? 3) * 4;
  const proximas = d.reservas
    .filter((x) => x.socioId === s.id && x.fecha >= H)
    .map((x) => ({ x, c: d.clases.find((c) => c.id === x.claseId)! }))
    .filter((t) => t.c && (t.x.fecha > H || t.c.hora >= horaAhora()))
    .sort((a, b) => (a.x.fecha + a.c.hora < b.x.fecha + b.c.hora ? -1 : 1));
  const regs = d.registros.filter((x) => x.socioId === s.id && x.rutinaId === r?.id).sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
  const diaSig = r ? (regs.length ? (regs[0].dia + 1) % r.dias.length : 0) : 0;
  const avisos = [...d.avisos].sort((a, b) => Number(b.fijado) - Number(a.fijado) || (a.fecha < b.fecha ? 1 : -1)).slice(0, 2);
  const hora = new Date().getHours();

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-pg-gris first-letter:uppercase">{fechaLarga(H)}</p>
        <h1 className="font-pgt text-[34px] uppercase leading-tight tracking-wide">
          {hora < 13 ? "Buen día" : hora < 20 ? "Buenas tardes" : "Buenas noches"}, <span className="text-pg-lima">{s.nombre}</span>
        </h1>
      </div>

      {e.tipo !== "al-dia" && (
        <button onClick={() => ir("cuota")} className={cx("flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left", e.tipo === "pendiente" ? "border-amber-400/40 bg-amber-400/10" : "border-red-500/40 bg-red-500/10")}>
          <CreditCard size={20} className={e.tipo === "pendiente" ? "text-amber-300" : "text-red-300"} />
          <span className="flex-1 text-sm">
            {e.tipo === "pendiente" ? `Tu cuota vence el ${d.ajustes.diaLimite}` : "Tenés la cuota pendiente"} · <b>{pesos(e.aCobrar)}</b>
          </span>
          <ChevronRight size={17} />
        </button>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Tarjeta className="relative overflow-hidden">
          <Flame className="absolute -right-2 -top-2 h-16 w-16 text-orange-500/15" />
          <div className="text-xs font-semibold text-pg-gris">Racha</div>
          <div className="font-pgt text-4xl leading-tight text-orange-300">{sem}</div>
          <div className="text-[11px] text-pg-gris">{sem === 1 ? "semana" : "semanas"} seguidas</div>
        </Tarjeta>
        <Tarjeta>
          <div className="text-xs font-semibold text-pg-gris">Este mes</div>
          <div className="font-pgt text-4xl leading-tight text-pg-lima">
            {delMes}
            <span className="font-sans text-sm text-pg-gris">/{meta}</span>
          </div>
          <Progreso valor={(delMes / meta) * 100} />
        </Tarjeta>
      </div>

      {r && (
        <Tarjeta onClick={() => ir("rutina")} className="relative overflow-hidden border-pg-vio/40">
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-pg-vio/25 blur-2xl" />
          <div className="relative">
            <div className="text-xs font-bold uppercase tracking-widest text-pg-vio2">Te toca hoy</div>
            <div className="mt-1 font-pgt text-3xl uppercase tracking-wide">{r.dias[diaSig].nombre}</div>
            <div className="text-sm text-pg-gris">
              {r.dias[diaSig].items.length} ejercicios · {r.nombre}
            </div>
            <Boton className="mt-3 w-full">
              <PlayCircle size={18} /> Empezar a entrenar
            </Boton>
          </div>
        </Tarjeta>
      )}

      <div>
        <Seccion accion={<button onClick={() => ir("clases")} className="text-xs font-semibold text-pg-gris">Reservar</button>}>Mis próximas clases</Seccion>
        {proximas.length ? (
          <div className="space-y-2">
            {proximas.slice(0, 3).map(({ x, c }) => (
              <div key={x.id} className="flex items-center gap-3 rounded-2xl border border-pg-line bg-pg-card p-3">
                <div className="w-12 text-center">
                  <div className="text-[10px] font-bold uppercase text-pg-gris">{x.fecha === H ? "Hoy" : DIAS_C[diaSemana(x.fecha) % 7]}</div>
                  <div className="font-pgt text-xl leading-none text-pg-lima">{c.hora}</div>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-bold">{c.nombre}</div>
                  <div className="text-xs text-pg-gris">con {d.profes.find((p) => p.id === c.profeId)?.corto}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Vacio>No tenés clases reservadas.</Vacio>
        )}
      </div>

      <div>
        <Seccion>Novedades</Seccion>
        <div className="space-y-2">
          {avisos.map((a) => (
            <Tarjeta key={a.id}>
              <div className="flex items-start gap-3">
                <Megaphone size={18} className="mt-0.5 shrink-0 text-pg-vio2" />
                <div>
                  <div className="flex items-center gap-1.5 font-bold">
                    {a.titulo} {a.fijado && <Pin size={12} className="text-pg-lima" />}
                  </div>
                  <p className="mt-0.5 text-sm text-pg-gris">{a.texto}</p>
                </div>
              </div>
            </Tarjeta>
          ))}
        </div>
      </div>
    </div>
  );
}

function Rutina({ d, socioId }: P) {
  const r = rutinaDe(d, socioId);
  const regs = useMemo(() => d.registros.filter((x) => x.socioId === socioId).sort((a, b) => (a.fecha < b.fecha ? 1 : -1)), [d.registros, socioId]);
  const sig = r ? (regs.find((x) => x.rutinaId === r.id) ? (regs.find((x) => x.rutinaId === r.id)!.dia + 1) % r.dias.length : 0) : 0;
  const [dia, setDia] = useState(sig);
  const [entrenando, setEntrenando] = useState(false);
  const [hechas, setHechas] = useState<Record<string, { kg: string; reps: string; ok: boolean }>>({});
  const [descanso, setDescanso] = useState<{ fin: number; total: number } | null>(null);
  const [ahora, setAhora] = useState(Date.now());
  const inicio = useRef(0);
  useEffect(() => {
    if (!descanso) return;
    const t = setInterval(() => {
      setAhora(Date.now());
      if (Date.now() >= descanso.fin) {
        setDescanso(null);
        try {
          navigator.vibrate?.([200, 100, 200]);
        } catch {}
      }
    }, 250);
    return () => clearInterval(t);
  }, [descanso]);

  if (!r) return <Vacio icono={<Dumbbell className="text-pg-vio2" />}>Todavía no tenés rutina asignada. Pedísela a tu profe 💪</Vacio>;
  const D = r.dias[dia] ?? r.dias[0];
  const ultimoDe = (ejId: string) => {
    for (const g of regs) {
      const ss = g.series.filter((x) => x.ejercicioId === ejId);
      if (ss.length) return ss;
    }
    return null;
  };
  const totalSeries = D.items.reduce((t, x) => t + x.series, 0);
  const listas = Object.entries(hechas).filter(([k, v]) => k.startsWith(dia + "-") && v.ok).length;

  const terminar = () => {
    const series: Serie[] = [];
    D.items.forEach((it, j) => {
      for (let k = 0; k < it.series; k++) {
        const h = hechas[`${dia}-${j}-${k}`];
        if (h?.ok) series.push({ ejercicioId: it.ejercicioId, kg: Number(h.kg.replace(",", ".")) || 0, reps: Number(h.reps) || parseInt(it.reps) || 0 });
      }
    });
    if (!series.length) return setEntrenando(false);
    const minutos = Math.max(1, Math.round((Date.now() - inicio.current) / 60000));
    cambiar((x) => {
      x.registros.push({ id: uid("rg"), socioId, rutinaId: r.id, dia, fecha: hoy(), series });
      if (!x.ingresos.some((i) => i.socioId === socioId && i.fecha === hoy())) x.ingresos.push({ id: uid("i"), socioId, fecha: hoy(), hora: horaAhora() });
    });
    setEntrenando(false);
    setHechas({});
    toast(`¡Entrenamiento guardado! ${series.length} series en ${minutos} min 💪`);
  };

  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Etiqueta color={r.tipo === "personalizada" ? "lima" : "vio"}>{r.tipo === "personalizada" ? "Hecha para vos" : "Rutina general"}</Etiqueta>
          <Etiqueta color="gris">{r.nivel}</Etiqueta>
        </div>
        <h1 className="mt-2 font-pgt text-[30px] uppercase leading-tight tracking-wide">{r.nombre}</h1>
        <p className="text-sm text-pg-gris">{r.objetivo}</p>
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {r.dias.map((x, i) => (
          <button key={i} disabled={entrenando} onClick={() => setDia(i)} className={cx("h-10 shrink-0 rounded-xl border px-3.5 text-sm font-bold disabled:opacity-40", i === dia ? "border-pg-lima bg-pg-lima text-black" : "border-pg-line bg-pg-card text-pg-gris")}>
            {x.nombre}
            {i === sig && i !== dia && <span className="ml-1 text-pg-lima">•</span>}
          </button>
        ))}
      </div>

      {entrenando && (
        <Tarjeta className="sticky top-[58px] z-20 border-pg-lima/40 bg-pg-card/95 backdrop-blur">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-bold">
              {listas} de {totalSeries} series
            </span>
            <button onClick={terminar} className="font-bold text-pg-lima">
              Terminar
            </button>
          </div>
          <Progreso valor={(listas / totalSeries) * 100} />
        </Tarjeta>
      )}

      <div className="space-y-3">
        {D.items.map((it, j) => {
          const ej = d.ejercicios.find((x) => x.id === it.ejercicioId);
          const ult = ultimoDe(it.ejercicioId);
          const sinPeso = /seg|min/.test(it.reps);
          return (
            <Tarjeta key={j}>
              <div className="flex items-start gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-pg-vio/25 text-xs font-bold text-pg-vio2">{j + 1}</span>
                <div className="min-w-0 flex-1">
                  <div className="font-bold">{ej?.nombre}</div>
                  <div className="text-sm text-pg-lima">
                    {it.series} × {it.reps}
                    {it.carga && <span className="text-pg-gris"> · {it.carga}</span>}
                    <span className="text-pg-gris"> · {it.descanso}s descanso</span>
                  </div>
                  {(it.nota || ej?.indicaciones) && <p className="mt-1 text-xs text-pg-gris">{it.nota || ej?.indicaciones}</p>}
                  {ult && !sinPeso && ult[0].kg > 0 && <p className="mt-1 text-[11px] text-pg-vio2">La última vez: {ult.map((x) => `${x.kg}kg×${x.reps}`).slice(0, 4).join(" · ")}</p>}
                </div>
                {ej && (
                  <a href={linkVideo(ej)} target="_blank" rel="noopener" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/5 text-pg-gris hover:text-pg-lima" title="Ver cómo se hace">
                    <PlayCircle size={19} />
                  </a>
                )}
              </div>
              {entrenando && (
                <div className="mt-3 space-y-1.5">
                  {Array.from({ length: it.series }, (_, k) => {
                    const key = `${dia}-${j}-${k}`;
                    const h = hechas[key] ?? { kg: ult?.[k]?.kg ? String(ult[k].kg) : "", reps: String(parseInt(it.reps) || ""), ok: false };
                    const set = (v: Partial<typeof h>) => setHechas((x) => ({ ...x, [key]: { ...h, ...v } }));
                    return (
                      <div key={k} className={cx("flex items-center gap-2 rounded-xl p-1.5 transition", h.ok ? "bg-pg-lima/10" : "bg-pg-card2")}>
                        <span className="w-8 text-center text-xs font-bold text-pg-gris">S{k + 1}</span>
                        {!sinPeso && (
                          <label className="flex flex-1 items-center gap-1 text-xs text-pg-gris">
                            <input inputMode="decimal" value={h.kg} onChange={(e) => set({ kg: e.target.value })} placeholder="0" className="h-10 w-full rounded-lg border border-pg-line bg-pg-bg text-center text-base font-bold text-white outline-none focus:border-pg-vio" />
                            kg
                          </label>
                        )}
                        <label className="flex flex-1 items-center gap-1 text-xs text-pg-gris">
                          <input inputMode="numeric" value={sinPeso ? it.reps : h.reps} readOnly={sinPeso} onChange={(e) => set({ reps: e.target.value })} className="h-10 w-full rounded-lg border border-pg-line bg-pg-bg text-center text-base font-bold text-white outline-none focus:border-pg-vio" />
                          {sinPeso ? "" : "rep"}
                        </label>
                        <button
                          onClick={() => {
                            set({ ok: !h.ok });
                            if (!h.ok && it.descanso) setDescanso({ fin: Date.now() + it.descanso * 1000, total: it.descanso });
                          }}
                          className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-lg transition", h.ok ? "bg-pg-lima text-black" : "bg-white/5 text-pg-gris")}
                        >
                          <Check size={20} strokeWidth={3} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </Tarjeta>
          );
        })}
      </div>

      {!entrenando ? (
        <Boton
          className="h-14 w-full text-base"
          onClick={() => {
            inicio.current = Date.now();
            setEntrenando(true);
          }}
        >
          <PlayCircle size={20} /> Empezar {D.nombre}
        </Boton>
      ) : (
        <Boton className="h-14 w-full text-base" onClick={terminar}>
          <Check size={20} /> Terminar entrenamiento
        </Boton>
      )}

      {descanso && (
        <div className="fixed inset-x-0 bottom-20 z-40 mx-auto max-w-md px-4">
          <div className="pg-sube flex items-center gap-3 rounded-2xl border border-pg-vio/50 bg-pg-card p-3 shadow-2xl">
            <Timer className="text-pg-vio2" />
            <div className="flex-1">
              <div className="text-xs text-pg-gris">Descanso</div>
              <div className="font-pgt text-3xl leading-none">{Math.max(0, Math.ceil((descanso.fin - ahora) / 1000))}s</div>
            </div>
            <button onClick={() => setDescanso({ ...descanso, fin: descanso.fin + 15000 })} className="h-9 rounded-lg bg-white/5 px-3 text-xs font-bold">
              +15s
            </button>
            <button onClick={() => setDescanso(null)} className="grid h-9 w-9 place-items-center rounded-lg bg-white/5">
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Clases({ d, socioId }: P) {
  const H = hoy();
  const [dia, setDia] = useState(diaSemana(H) === 7 ? 1 : diaSemana(H));
  const fecha = proximoDia(dia);
  const clases = d.clases.filter((c) => c.dia === dia).sort((a, b) => (a.hora < b.hora ? -1 : 1));
  return (
    <div className="space-y-4">
      <h1 className="font-pgt text-[30px] uppercase tracking-wide">Reservá tu lugar</h1>
      <div className="grid grid-cols-6 gap-1.5">
        {[1, 2, 3, 4, 5, 6].map((n) => {
          const f = proximoDia(n);
          return (
            <button key={n} onClick={() => setDia(n)} className={cx("rounded-2xl border py-2 text-center", dia === n ? "border-pg-vio bg-pg-vio text-white" : "border-pg-line bg-pg-card text-pg-gris")}>
              <div className="text-[10px] font-bold uppercase">{DIAS_C[n]}</div>
              <div className="font-pgt text-lg leading-tight">{f.slice(8)}</div>
            </button>
          );
        })}
      </div>
      <p className="text-sm text-pg-gris first-letter:uppercase">{fechaLarga(fecha)}</p>
      <div className="space-y-2">
        {clases.map((c) => {
          const anot = d.reservas.filter((r) => r.claseId === c.id && r.fecha === fecha);
          const mia = anot.find((r) => r.socioId === socioId);
          const llena = anot.length >= c.cupo;
          const paso = fecha === H && c.hora < horaAhora();
          const p = d.profes.find((x) => x.id === c.profeId);
          return (
            <div key={c.id} className={cx("flex items-center gap-3 rounded-2xl border p-3", mia ? "border-pg-lima/50 bg-pg-lima/5" : "border-pg-line bg-pg-card", paso && "opacity-40")}>
              <div className="w-12 text-center font-pgt text-xl leading-none text-pg-lima">{c.hora}</div>
              {p && <Avatar nombre={p.nombre} foto={p.foto} tam={36} />}
              <div className="min-w-0 flex-1">
                <div className="truncate font-bold">{c.nombre}</div>
                <div className="text-xs text-pg-gris">
                  {p?.corto} · {llena ? "Completa" : `${c.cupo - anot.length} lugares`}
                </div>
              </div>
              {!paso &&
                (mia ? (
                  <button
                    onClick={() => {
                      cambiar((x) => void (x.reservas = x.reservas.filter((r) => r.id !== mia.id)));
                      toast("Reserva cancelada");
                    }}
                    className="h-9 rounded-xl border border-pg-line px-3 text-xs font-bold text-pg-gris"
                  >
                    Cancelar
                  </button>
                ) : (
                  <Boton
                    chico
                    disabled={llena}
                    onClick={() => {
                      cambiar((x) => void x.reservas.push({ id: uid("rv"), claseId: c.id, socioId, fecha }));
                      toast(`¡Listo! Te esperamos a las ${c.hora} 💜`);
                    }}
                  >
                    Reservar
                  </Boton>
                ))}
            </div>
          );
        })}
        {!clases.length && <Vacio>No hay clases este día.</Vacio>}
      </div>
    </div>
  );
}

function Progresos({ d, socioId }: P) {
  const evals = d.evaluaciones.filter((x) => x.socioId === socioId).sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  const regs = d.registros.filter((x) => x.socioId === socioId);
  const records = useMemo(() => {
    const m = new Map<string, { kg: number; reps: number; fecha: string }>();
    regs.forEach((g) => g.series.forEach((x) => {
      if (!x.kg) return;
      const a = m.get(x.ejercicioId);
      if (!a || x.kg > a.kg) m.set(x.ejercicioId, { kg: x.kg, reps: x.reps, fecha: g.fecha });
    }));
    return Array.from(m.entries()).sort((a, b) => b[1].kg - a[1].kg).slice(0, 6);
  }, [regs]);
  const H = hoy();
  const semanas = Array.from({ length: 8 }, (_, i) => {
    const desde = sumarDias(H, -(diaSemana(H) - 1) - (7 - i) * 7 + 7);
    return { etiqueta: fechaCorta(desde).split(" ")[0], valor: d.ingresos.filter((x) => x.socioId === socioId && x.fecha >= desde && x.fecha < sumarDias(desde, 7)).length };
  });
  const primera = evals[0];
  const ultima = evals[evals.length - 1];
  return (
    <div className="space-y-4">
      <h1 className="font-pgt text-[30px] uppercase tracking-wide">Tu progreso</h1>
      {ultima && primera && evals.length > 1 && (
        <div className="grid grid-cols-3 gap-2">
          {([["Peso", ultima.peso - primera.peso, "kg"], ["Cintura", (ultima.cintura ?? 0) - (primera.cintura ?? 0), "cm"], ["% grasa", (ultima.grasa ?? 0) - (primera.grasa ?? 0), "%"]] as const).map(([t, v, u]) => (
            <Tarjeta key={t} className="p-3 text-center">
              <div className="text-[11px] text-pg-gris">{t}</div>
              <div className={cx("font-pgt text-2xl", v <= 0 ? "text-pg-lima" : "text-pg-vio2")}>
                {v > 0 ? "+" : ""}
                {v.toFixed(1)}
                <span className="font-sans text-xs">{u}</span>
              </div>
            </Tarjeta>
          ))}
        </div>
      )}
      <Tarjeta>
        <Seccion>Peso</Seccion>
        {evals.length ? <Linea datos={evals.map((x) => ({ etiqueta: fechaCorta(x.fecha), valor: x.peso }))} /> : <p className="py-4 text-center text-sm text-pg-gris">Tu profe va a cargar tus evaluaciones acá.</p>}
      </Tarjeta>
      <Tarjeta>
        <Seccion>Veces por semana</Seccion>
        <div className="flex h-28 items-end gap-2">
          {semanas.map((x, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <span className="text-[10px] font-bold text-pg-gris">{x.valor}</span>
              <div className={cx("w-full rounded-t-md", i === semanas.length - 1 ? "bg-pg-lima" : "bg-pg-vio/70")} style={{ height: `${(x.valor / 6) * 100}%`, minHeight: 4 }} />
              <span className="text-[9px] text-pg-gris">{x.etiqueta}</span>
            </div>
          ))}
        </div>
      </Tarjeta>
      <Tarjeta>
        <Seccion>Tus récords</Seccion>
        {records.length ? (
          <div className="space-y-2">
            {records.map(([id, x]) => (
              <div key={id} className="flex items-center gap-3 rounded-xl bg-pg-card2 p-2.5">
                <Trophy size={18} className="text-amber-300" />
                <span className="min-w-0 flex-1 truncate text-sm">{d.ejercicios.find((e) => e.id === id)?.nombre}</span>
                <b className="text-pg-lima">{x.kg} kg</b>
                <span className="text-xs text-pg-gris">× {x.reps}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-4 text-center text-sm text-pg-gris">Entrená con la app y anotá tus pesos para ver tus récords.</p>
        )}
      </Tarjeta>
    </div>
  );
}

function Cuota({ d, socioId }: P) {
  const s = d.socios.find((x) => x.id === socioId)!;
  const e = estadoCuota(d, s);
  const plan = planDe(d, s);
  const pagos = d.pagos.filter((p) => p.socioId === socioId).sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
  const A = d.ajustes;
  return (
    <div className="space-y-4">
      <h1 className="font-pgt text-[30px] uppercase tracking-wide">Tu cuota</h1>
      <Tarjeta className={cx("relative overflow-hidden", e.tipo === "al-dia" ? "border-pg-lima/40" : "border-amber-400/40")}>
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-pg-vio/25 blur-2xl" />
        <div className="relative">
          <EtiquetaCuota e={e} />
          <div className="mt-2 text-sm text-pg-gris">{plan?.nombre}</div>
          <div className="font-pgt text-4xl tracking-wide">{pesos(e.tipo === "al-dia" ? plan?.precio ?? 0 : e.aCobrar)}</div>
          <p className="mt-1 text-sm">{e.tipo === "al-dia" ? <span className="text-pg-lima">Pagaste {e.ultimo && nombreMes(e.ultimo)}. ¡Gracias! 💜</span> : <span className="text-amber-200">Pendiente: {e.adeudados.map((p) => nombreMes(p)).join(" y ")}</span>}</p>
        </div>
      </Tarjeta>
      <Tarjeta>
        <Seccion>Cómo se paga</Seccion>
        <ul className="space-y-1.5 text-sm text-pg-gris">
          <li>• Del 1 al {A.diaLimite} de cada mes.</li>
          <li>
            • Del {A.recargo1.desde} al {A.recargo1.hasta}: {A.recargo1.pct} % de recargo. Desde el {A.recargo2.desde}: {A.recargo2.pct} %.
          </li>
          <li>• En efectivo en recepción, por transferencia{A.alias ? ` (alias ${A.alias})` : ""} o Mercado Pago.</li>
        </ul>
        {e.tipo !== "al-dia" && (
          <Boton tipo="vio" className="mt-3 w-full" href={linkWhatsapp(A.whatsapp, `¡Hola! Soy ${s.nombre} ${s.apellido} (DNI ${s.dni}). Ya transferí la cuota de ${nombreMes(periodoActual())}, te paso el comprobante 💜`)}>
            <MessageCircle size={17} /> Avisar que transferí
          </Boton>
        )}
      </Tarjeta>
      <Tarjeta>
        <Seccion>Tus pagos</Seccion>
        <div className="divide-y divide-pg-line">
          {pagos.slice(0, 12).map((p) => (
            <div key={p.id} className="flex items-center justify-between py-2.5 text-sm">
              <div>
                <div className="font-semibold capitalize">{nombreMes(p.periodo)} {p.periodo.slice(0, 4)}</div>
                <div className="text-xs text-pg-gris">
                  {fechaNum(p.fecha)} · {p.medio}
                </div>
              </div>
              <b>{pesos(p.monto)}</b>
            </div>
          ))}
          {!pagos.length && <p className="py-3 text-center text-sm text-pg-gris">Todavía no hay pagos.</p>}
        </div>
      </Tarjeta>
      {esReal() && <CambiarClave socioId={socioId} />}
    </div>
  );
}

function CambiarClave({ socioId }: { socioId: string }) {
  const [abierto, setAbierto] = useState(false);
  const [actual, setActual] = useState("");
  const [nueva, setNueva] = useState("");
  const [error, setError] = useState("");
  const cerrar = () => (setAbierto(false), setActual(""), setNueva(""), setError(""));
  return (
    <>
      <button onClick={() => setAbierto(true)} className="w-full py-2 text-center text-sm text-pg-gris hover:text-white">
        Cambiar mi clave
      </button>
      <Modal abierto={abierto} titulo="Cambiar mi clave" cerrar={cerrar}>
        <div className="space-y-3">
          <Campo label="Clave actual">
            <Entrada type="password" inputMode="numeric" maxLength={6} value={actual} onChange={(e) => setActual(e.target.value.replace(/\D/g, ""))} />
          </Campo>
          <Campo label="Clave nueva (4 números)">
            <Entrada type="password" inputMode="numeric" maxLength={4} value={nueva} onChange={(e) => setNueva(e.target.value.replace(/\D/g, ""))} />
          </Campo>
          {error && <p className="text-sm text-red-300">{error}</p>}
          <Boton
            className="w-full"
            onClick={async () => {
              if (!/^\d{4}$/.test(nueva)) return setError("La clave nueva tiene que tener 4 números.");
              const e = await ponerClave(`socio:${socioId}`, nueva, actual);
              if (e) setError(e);
              else (toast("Listo, tu clave cambió"), cerrar());
            }}
          >
            Guardar
          </Boton>
        </div>
      </Modal>
    </>
  );
}
