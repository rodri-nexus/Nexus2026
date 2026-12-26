"use client";
import { useState } from "react";
import { KeyRound, Percent, Plus, RotateCcw, Save, UserPlus, Download } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Ajustes as TAjustes, GrupoPlan, Plan, Profe } from "@/lib/gym/tipos";
import { cambiar, uid, reiniciarDemo, esReal, useAccesos, ponerClave } from "@/lib/gym/store";
import { pesos } from "@/lib/gym/fechas";
import { Avatar, Boton, Campo, Entrada, Etiqueta, Lista, Modal, Seccion, Tarjeta, Titulo, toast } from "../ui";

export default function Ajustes({ d, profeId }: PropsVista) {
  const real = esReal();
  const accesos = useAccesos();
  const [clavePara, setClavePara] = useState<Profe | null>(null);
  const [a, setA] = useState<TAjustes>(d.ajustes);
  const [pct, setPct] = useState("");
  const [plan, setPlan] = useState<Plan | null>(null);
  const [profe, setProfe] = useState<Profe | null>(null);
  const sucio = JSON.stringify(a) !== JSON.stringify(d.ajustes);
  const grupos: GrupoPlan[] = ["Asistencia personalizada", "Resistencia grupal", "Pase libre", "Otros"];

  return (
    <div>
      <Titulo sub="Datos del gimnasio, cuotas, planes y equipo.">Ajustes</Titulo>
      <div className="grid gap-5 lg:grid-cols-2">
        <Tarjeta>
          <Seccion>Gimnasio</Seccion>
          <div className="grid grid-cols-2 gap-3">
            <Campo label="Nombre">
              <Entrada value={a.gimnasio} onChange={(e) => setA({ ...a, gimnasio: e.target.value })} />
            </Campo>
            <Campo label="Ciudad">
              <Entrada value={a.ciudad} onChange={(e) => setA({ ...a, ciudad: e.target.value })} />
            </Campo>
            <Campo label="WhatsApp del gimnasio">
              <Entrada value={a.whatsapp} onChange={(e) => setA({ ...a, whatsapp: e.target.value })} placeholder="343 4…" />
            </Campo>
            <Campo label="Alias para transferencias">
              <Entrada value={a.alias} onChange={(e) => setA({ ...a, alias: e.target.value })} placeholder="power.gym" />
            </Campo>
          </div>
        </Tarjeta>
        <Tarjeta>
          <Seccion>Cuotas y recargos</Seccion>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Campo label="Se paga hasta el día">
              <Entrada type="number" value={a.diaLimite} onChange={(e) => setA({ ...a, diaLimite: Number(e.target.value) })} />
            </Campo>
            <Campo label={`Del ${a.recargo1.desde} al ${a.recargo1.hasta} (%)`}>
              <Entrada type="number" value={a.recargo1.pct} onChange={(e) => setA({ ...a, recargo1: { ...a.recargo1, pct: Number(e.target.value), desde: a.diaLimite + 1 } })} />
            </Campo>
            <Campo label={`Desde el ${a.recargo2.desde} (%)`}>
              <Entrada type="number" value={a.recargo2.pct} onChange={(e) => setA({ ...a, recargo2: { ...a.recargo2, pct: Number(e.target.value) } })} />
            </Campo>
            <Campo label="Segundo recargo desde el día">
              <Entrada type="number" value={a.recargo2.desde} onChange={(e) => setA({ ...a, recargo2: { ...a.recargo2, desde: Number(e.target.value) }, recargo1: { ...a.recargo1, hasta: Number(e.target.value) - 1 } })} />
            </Campo>
            <Campo label="“Sin venir” después de (días)">
              <Entrada type="number" value={a.diasRiesgo} onChange={(e) => setA({ ...a, diasRiesgo: Number(e.target.value) })} />
            </Campo>
          </div>
        </Tarjeta>
        {sucio && (
          <div className="lg:col-span-2">
            <Boton
              className="w-full"
              onClick={() => {
                cambiar((x) => void (x.ajustes = a));
                toast("Ajustes guardados ✓");
              }}
            >
              <Save size={16} /> Guardar cambios
            </Boton>
          </div>
        )}

        <Tarjeta className="lg:col-span-2">
          <Seccion accion={<Boton chico tipo="linea" onClick={() => setPlan({ id: "", nombre: "", grupo: "Pase libre", veces: 3, precio: 0, activo: true })}><Plus size={15} /> Plan</Boton>}>Planes y precios</Seccion>
          <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl bg-pg-card2 p-3">
            <Percent size={17} className="text-pg-lima" />
            <span className="text-sm">Actualizar todos los precios un</span>
            <Entrada type="number" value={pct} onChange={(e) => setPct(e.target.value)} className="h-9 w-20 text-center" placeholder="10" />
            <span className="text-sm">%</span>
            <Boton
              chico
              disabled={!Number(pct)}
              onClick={() => {
                const n = Number(pct);
                if (!confirm(`¿Subir todos los planes un ${n} %? Se redondea a centenas.`)) return;
                cambiar((x) => x.planes.forEach((p) => (p.precio = Math.round((p.precio * (1 + n / 100)) / 100) * 100)));
                setPct("");
                toast("Precios actualizados ✓");
              }}
            >
              Aplicar
            </Boton>
          </div>
          {grupos.map((g) => {
            const ps = d.planes.filter((p) => p.grupo === g);
            if (!ps.length) return null;
            return (
              <div key={g} className="mb-3">
                <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-pg-gris">{g}</div>
                <div className="grid gap-1.5 sm:grid-cols-2">
                  {ps.map((p) => (
                    <button key={p.id} onClick={() => setPlan(p)} className="flex items-center gap-3 rounded-xl border border-pg-line bg-pg-card2 px-3 py-2.5 text-left hover:border-pg-vio">
                      <span className="min-w-0 flex-1 truncate text-sm">{p.nombre}</span>
                      {!p.activo && <Etiqueta color="gris">Oculto</Etiqueta>}
                      <b className="text-pg-lima">{pesos(p.precio)}</b>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </Tarjeta>

        <Tarjeta>
          <Seccion accion={<Boton chico tipo="linea" onClick={() => setProfe({ id: "", nombre: "", corto: "", foto: "", especialidad: "", rol: "profe" })}><UserPlus size={15} /> Sumar</Boton>}>Equipo</Seccion>
          <div className="space-y-1.5">
            {d.profes.map((p) => (
              <div key={p.id} className="flex items-center gap-1.5">
              <button onClick={() => setProfe(p)} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl bg-pg-card2 p-2 text-left hover:bg-white/5">
                <Avatar nombre={p.nombre} foto={p.foto || undefined} tam={36} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold">{p.nombre}</div>
                  <div className="truncate text-xs text-pg-gris">{p.especialidad}</div>
                </div>
                <Etiqueta color={p.rol === "admin" ? "lima" : "gris"}>{p.rol === "admin" ? "Admin" : "Profe"}</Etiqueta>
              </button>
              {real && (
                <button
                  onClick={() => setClavePara(p)}
                  title={accesos.includes(`staff:${p.id}`) ? "Cambiar clave" : "Poner clave"}
                  className={`grid h-[52px] w-11 shrink-0 place-items-center rounded-xl bg-pg-card2 hover:bg-white/5 ${accesos.includes(`staff:${p.id}`) ? "text-pg-lima" : "text-amber-300"}`}
                >
                  <KeyRound size={17} />
                </button>
              )}
              </div>
            ))}
          </div>
          {real && <p className="mt-3 text-xs text-pg-gris">La llave verde indica que ya tiene clave para entrar; la amarilla, que todavía no.</p>}
          <p className="mt-3 text-xs text-pg-gris">Las profes ven socios, ingresos, clases, rutinas y avisos. Cobros, reportes y ajustes son solo para administradoras.</p>
        </Tarjeta>

        <Tarjeta>
          <Seccion>Datos</Seccion>
          <div className="space-y-2">
            <Boton
              tipo="linea"
              className="w-full"
              onClick={() => {
                const a = document.createElement("a");
                a.href = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: "application/json" }));
                a.download = `respaldo-powergym-${new Date().toISOString().slice(0, 10)}.json`;
                a.click();
              }}
            >
              <Download size={16} /> Descargar respaldo
            </Boton>
            {!real && (
              <Boton tipo="peligro" className="w-full" onClick={() => confirm("¿Volver a los datos de ejemplo? Se pierde lo que cargaste en esta demo.") && reiniciarDemo()}>
                <RotateCcw size={16} /> Reiniciar demo
              </Boton>
            )}
          </div>
        </Tarjeta>
      </div>

      <ModalPlan p={plan} d={d} cerrar={() => setPlan(null)} grupos={grupos} />
      <ModalProfe p={profe} cerrar={() => setProfe(null)} />
      <ModalClave p={clavePara} propia={clavePara?.id === profeId} cerrar={() => setClavePara(null)} />
    </div>
  );
}

function ModalPlan({ p, d, cerrar, grupos }: { p: Plan | null; d: PropsVista["d"]; cerrar: () => void; grupos: GrupoPlan[] }) {
  const [f, setF] = useState<Plan | null>(null);
  if (p && f?.id !== p.id) setF(p);
  if (p && !f) setF(p);
  if (!p || !f) return null;
  return (
    <Modal abierto cerrar={() => (setF(null), cerrar())} titulo={f.id ? "Editar plan" : "Nuevo plan"}>
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2">
          <Campo label="Nombre">
            <Entrada value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} />
          </Campo>
        </div>
        <Campo label="Grupo">
          <Lista value={f.grupo} onChange={(e) => setF({ ...f, grupo: e.target.value as GrupoPlan })}>
            {grupos.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </Lista>
        </Campo>
        <Campo label="Veces por semana">
          <Entrada type="number" value={f.veces ?? ""} onChange={(e) => setF({ ...f, veces: e.target.value ? Number(e.target.value) : null })} />
        </Campo>
        <Campo label="Precio por mes">
          <Entrada type="number" value={f.precio || ""} onChange={(e) => setF({ ...f, precio: Number(e.target.value) })} />
        </Campo>
        <Campo label="Profe">
          <Lista value={f.profeId ?? ""} onChange={(e) => setF({ ...f, profeId: e.target.value || undefined })}>
            <option value="">Cualquiera</option>
            {d.profes.map((x) => (
              <option key={x.id} value={x.id}>{x.nombre}</option>
            ))}
          </Lista>
        </Campo>
        <label className="col-span-2 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={f.activo} onChange={(e) => setF({ ...f, activo: e.target.checked })} className="h-4 w-4 accent-[#a6f01e]" /> Disponible para nuevos socios
        </label>
      </div>
      <Boton
        className="mt-4 h-12 w-full"
        disabled={!f.nombre.trim() || !f.precio}
        onClick={() => {
          cambiar((x) => {
            if (f.id) x.planes = x.planes.map((y) => (y.id === f.id ? f : y));
            else x.planes.push({ ...f, id: uid("p") });
          });
          toast("Plan guardado ✓");
          setF(null);
          cerrar();
        }}
      >
        Guardar
      </Boton>
    </Modal>
  );
}

function ModalProfe({ p, cerrar }: { p: Profe | null; cerrar: () => void }) {
  const [f, setF] = useState<Profe | null>(null);
  if (p && f?.id !== p.id) setF(p);
  if (p && !f) setF(p);
  if (!p || !f) return null;
  return (
    <Modal abierto cerrar={() => (setF(null), cerrar())} titulo={f.id ? f.nombre : "Sumar al equipo"}>
      <div className="grid grid-cols-2 gap-3">
        <Campo label="Nombre completo">
          <Entrada value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} />
        </Campo>
        <Campo label="Cómo le dicen">
          <Entrada value={f.corto} onChange={(e) => setF({ ...f, corto: e.target.value })} />
        </Campo>
        <div className="col-span-2">
          <Campo label="Especialidad">
            <Entrada value={f.especialidad} onChange={(e) => setF({ ...f, especialidad: e.target.value })} />
          </Campo>
        </div>
        <div className="col-span-2">
          <Campo label="Permisos">
            <Lista value={f.rol} onChange={(e) => setF({ ...f, rol: e.target.value as Profe["rol"] })}>
              <option value="profe">Profe</option>
              <option value="admin">Administradora (ve cobros y reportes)</option>
            </Lista>
          </Campo>
        </div>
      </div>
      <Boton
        className="mt-4 h-12 w-full"
        disabled={!f.nombre.trim()}
        onClick={() => {
          const datos = { ...f, corto: f.corto || f.nombre.split(" ")[0] };
          cambiar((x) => {
            if (f.id) x.profes = x.profes.map((y) => (y.id === f.id ? datos : y));
            else x.profes.push({ ...datos, id: uid("pr") });
          });
          toast("Guardado ✓");
          setF(null);
          cerrar();
        }}
      >
        Guardar
      </Boton>
    </Modal>
  );
}

function ModalClave({ p, propia, cerrar }: { p: Profe | null; propia: boolean; cerrar: () => void }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const accesos = useAccesos();
  if (!p) return null;
  const tiene = accesos.includes(`staff:${p.id}`);
  const salir = () => (setPin(""), setError(""), cerrar());
  return (
    <Modal abierto titulo={`Clave de ${p.corto || p.nombre}`} cerrar={salir}>
      <p className="text-sm text-pg-gris">Con esta clave de 4 números entra desde “Equipo”. {tiene ? "La anterior deja de funcionar." : ""}</p>
      <div className="mt-4">
        <Campo label="Clave nueva">
          <Entrada type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => (setPin(e.target.value.replace(/\D/g, "")), setError(""))} autoFocus />
        </Campo>
      </div>
      {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
      <div className="mt-4 flex gap-2">
        {tiene && !propia && (
          <Boton
            tipo="peligro"
            onClick={async () => {
              if (!confirm(`¿Quitarle la clave a ${p.corto}? No va a poder entrar.`)) return;
              const e = await ponerClave(`staff:${p.id}`, null);
              if (e) setError(e);
              else (toast("Clave quitada"), salir());
            }}
          >
            Quitar
          </Boton>
        )}
        <Boton
          className="flex-1"
          disabled={ocupado}
          onClick={async () => {
            if (!/^\d{4}$/.test(pin)) return setError("Tienen que ser 4 números.");
            setOcupado(true);
            const e = await ponerClave(`staff:${p.id}`, pin);
            setOcupado(false);
            if (e) setError(e);
            else (toast("Clave guardada"), salir());
          }}
        >
          <KeyRound size={16} /> Guardar clave
        </Boton>
      </div>
    </Modal>
  );
}
