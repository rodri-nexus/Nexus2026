"use client";
import { useRef, useState } from "react";
import { Plus, ShoppingBag, Package, Camera, Trash2, Minus, MessageCircle, Check, X, Store, Flame, SprayCan, Sparkles } from "lucide-react";
import type { PropsVista } from "../Admin";
import type { Producto, Pedido, Medio, Datos, ItemPedido } from "@/lib/gym/tipos";
import { cambiar, uid, nombreCompleto, linkWhatsapp } from "@/lib/gym/store";
import { hoy, pesos, fechaCorta, horaAhora, periodoActual } from "@/lib/gym/fechas";
import { Avatar, Boton, Buscador, Campo, Entrada, Area, Lista, Etiqueta, Modal, Pildoras, Tarjeta, Titulo, Vacio, Dato, cx, toast } from "../ui";
import type { Color } from "../ui";

export const ESTADOS: Record<Pedido["estado"], { texto: string; color: Color }> = {
  nuevo: { texto: "Nuevo", color: "vio" },
  listo: { texto: "Listo para retirar", color: "lima" },
  entregado: { texto: "Entregado", color: "gris" },
  cancelado: { texto: "Cancelado", color: "rojo" },
};
const MEDIOS: Medio[] = ["Efectivo", "Transferencia", "Mercado Pago"];

// Achica la foto a 600px para que no pese
export function comprimirFoto(archivo: File, lado = 600): Promise<string> {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, lado / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      ok(c.toDataURL("image/jpeg", 0.78));
    };
    img.onerror = mal;
    img.src = URL.createObjectURL(archivo);
  });
}

// Sin foto: fondo con color e ícono según la categoría, para que no quede un hueco vacío
const ESTILOS = [
  { re: /sahum|incienso|palo santo/i, icono: Flame, fondo: "from-orange-500/35 via-pg-vio/25 to-pg-card2", color: "text-orange-200" },
  { re: /aroma|difus|spray|perfum/i, icono: SprayCan, fondo: "from-cyan-400/30 via-pg-vio/25 to-pg-card2", color: "text-cyan-200" },
  { re: /vela/i, icono: Sparkles, fondo: "from-amber-300/30 via-pg-vio/25 to-pg-card2", color: "text-amber-200" },
];
export function FotoProducto({ p, className }: { p: Pick<Producto, "foto" | "nombre"> & { categoria?: string }; className?: string }) {
  if (p.foto) return <img src={p.foto} alt={p.nombre} className={cx("object-cover", className)} />;
  const e = ESTILOS.find((x) => x.re.test((p.categoria ?? "") + " " + p.nombre));
  const Icono = e?.icono ?? Package;
  return (
    <div className={cx("relative grid place-items-center overflow-hidden bg-gradient-to-br", e?.fondo ?? "from-pg-vio/35 to-pg-card2", className)}>
      <Icono className={cx("absolute -bottom-3 -right-3 h-2/3 w-2/3 opacity-15", e?.color ?? "text-pg-vio2")} strokeWidth={1.2} />
      <Icono className={cx("h-1/3 w-1/3 max-h-12 max-w-12", e?.color ?? "text-pg-vio2")} strokeWidth={1.6} />
    </div>
  );
}

// Descuenta (o devuelve) stock de los productos de un pedido
const moverStock = (x: Datos, items: ItemPedido[], signo: 1 | -1) =>
  items.forEach((it) => {
    const p = x.productos.find((y) => y.id === it.productoId);
    if (p && p.stock !== null) p.stock = Math.max(0, p.stock + signo * it.cantidad);
  });

export default function Tienda(props: PropsVista) {
  const { d, admin } = props;
  const [tab, setTab] = useState<"pedidos" | "productos">("pedidos");
  const [venta, setVenta] = useState(false);
  const P = periodoActual();
  const delMes = d.pedidos.filter((p) => p.estado === "entregado" && p.fecha.startsWith(P));
  const pendientes = d.pedidos.filter((p) => p.estado === "nuevo" || p.estado === "listo");
  const sinStock = d.productos.filter((p) => p.activo && p.stock !== null && p.stock <= 3);

  return (
    <div>
      <Titulo sub="Los socios ven los productos en su app y te hacen el pedido para retirar en el gym." accion={<Boton onClick={() => setVenta(true)}><Store size={17} /> <span className="hidden sm:inline">Venta de mostrador</span></Boton>}>
        Tienda
      </Titulo>
      <div className="mb-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Dato titulo="Ventas del mes" valor={pesos(delMes.reduce((t, p) => t + p.total, 0))} detalle={`${delMes.length} ventas`} color="text-pg-lima" />
        <Dato titulo="Pedidos pendientes" valor={pendientes.length} detalle={`${d.pedidos.filter((p) => p.estado === "nuevo").length} nuevos`} color="text-pg-vio2" />
        <Dato titulo="Productos" valor={d.productos.filter((p) => p.activo).length} detalle="a la venta" />
        <Dato titulo="Poco stock" valor={sinStock.length} detalle={sinStock.length ? sinStock.map((p) => p.nombre).slice(0, 2).join(", ") : "Todo bien"} color={sinStock.length ? "text-amber-300" : "text-white"} />
      </div>
      <div className="mb-3">
        <Pildoras
          valor={tab}
          cambiar={setTab}
          opciones={[
            { id: "pedidos", texto: `Pedidos ${pendientes.length ? "· " + pendientes.length : ""}` },
            { id: "productos", texto: `Productos ${d.productos.length}` },
          ]}
        />
      </div>
      {tab === "pedidos" ? <Pedidos {...props} /> : <Productos d={d} admin={admin} />}
      <ModalVenta d={d} profeId={props.profeId} abierto={venta} cerrar={() => setVenta(false)} />
    </div>
  );
}

function Pedidos({ d, profeId, ir }: PropsVista) {
  const [filtro, setFiltro] = useState<"pendientes" | "todos">("pendientes");
  const [entregar, setEntregar] = useState<Pedido | null>(null);
  const lista = d.pedidos
    .filter((p) => filtro === "todos" || p.estado === "nuevo" || p.estado === "listo")
    .sort((a, b) => (a.fecha + a.hora < b.fecha + b.hora ? 1 : -1));

  const estado = (p: Pedido, e: Pedido["estado"], medio?: Medio) =>
    cambiar((x) => {
      const o = x.pedidos.find((y) => y.id === p.id)!;
      // El stock se descuenta al entregar y se devuelve si se cancela algo ya entregado
      if (e === "entregado" && o.estado !== "entregado") moverStock(x, o.items, -1);
      if (e === "cancelado" && o.estado === "entregado") moverStock(x, o.items, 1);
      o.estado = e;
      if (medio) o.medio = medio;
      o.por = profeId;
    });

  return (
    <div>
      <div className="mb-3 flex gap-2">
        {(["pendientes", "todos"] as const).map((f) => (
          <button key={f} onClick={() => setFiltro(f)} className={cx("h-8 rounded-full border px-3 text-xs font-bold", filtro === f ? "border-pg-vio bg-pg-vio/20 text-white" : "border-pg-line text-pg-gris")}>
            {f === "pendientes" ? "Pendientes" : "Todos"}
          </button>
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {lista.map((p) => {
          const s = d.socios.find((x) => x.id === p.socioId);
          const e = ESTADOS[p.estado];
          return (
            <Tarjeta key={p.id}>
              <div className="flex items-start gap-3">
                {s ? <Avatar nombre={nombreCompleto(s)} tam={40} /> : <span className="grid h-10 w-10 place-items-center rounded-full bg-pg-card2 text-pg-gris"><Store size={18} /></span>}
                <div className="min-w-0 flex-1">
                  <button onClick={() => s && ir("socio/" + s.id)} className="truncate text-left font-bold">
                    {s ? nombreCompleto(s) : "Venta de mostrador"}
                  </button>
                  <div className="text-xs text-pg-gris">
                    {fechaCorta(p.fecha)} · {p.hora}
                    {p.medio && ` · ${p.medio}`}
                  </div>
                </div>
                <Etiqueta color={e.color}>{e.texto}</Etiqueta>
              </div>
              <ul className="mt-3 space-y-1 text-sm">
                {p.items.map((it, i) => (
                  <li key={i} className="flex justify-between gap-2">
                    <span className="truncate">
                      {it.cantidad} × {it.nombre}
                    </span>
                    <span className="text-pg-gris">{pesos(it.precio * it.cantidad)}</span>
                  </li>
                ))}
              </ul>
              {p.nota && <p className="mt-2 rounded-lg bg-pg-card2 px-3 py-2 text-xs text-pg-gris">“{p.nota}”</p>}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-pg-line pt-3">
                <b className="font-pgt text-xl tracking-wide text-pg-lima">{pesos(p.total)}</b>
                <div className="flex flex-wrap gap-2">
                  {p.estado === "nuevo" && (
                    <>
                      {s?.tel && (
                        <Boton chico tipo="linea" href={linkWhatsapp(s.tel, `¡Hola ${s.nombre}! Tu pedido de ${p.items.map((i) => i.nombre).join(", ")} ya está listo para retirar en ${d.ajustes.gimnasio}. Total: ${pesos(p.total)} 💜`)}>
                          <MessageCircle size={15} />
                        </Boton>
                      )}
                      <Boton chico tipo="linea" onClick={() => { estado(p, "listo"); toast("Pedido marcado como listo"); }}>
                        Listo
                      </Boton>
                    </>
                  )}
                  {(p.estado === "nuevo" || p.estado === "listo") && (
                    <>
                      <Boton chico tipo="fantasma" onClick={() => confirm("¿Cancelar este pedido?") && estado(p, "cancelado")}>
                        <X size={15} />
                      </Boton>
                      <Boton chico onClick={() => setEntregar(p)}>
                        <Check size={15} /> Entregar
                      </Boton>
                    </>
                  )}
                  {p.estado === "entregado" && (
                    <Boton chico tipo="fantasma" onClick={() => confirm("¿Anular esta venta? El stock vuelve.") && estado(p, "cancelado")}>
                      Anular
                    </Boton>
                  )}
                </div>
              </div>
            </Tarjeta>
          );
        })}
      </div>
      {!lista.length && <Vacio icono={<ShoppingBag size={28} />}>{filtro === "pendientes" ? "No hay pedidos pendientes." : "Todavía no hay pedidos."}</Vacio>}
      <Modal abierto={!!entregar} cerrar={() => setEntregar(null)} titulo="¿Cómo pagó?">
        <p className="mb-3 text-sm text-pg-gris">Total {entregar && pesos(entregar.total)}</p>
        <div className="grid gap-2">
          {MEDIOS.map((m) => (
            <Boton key={m} tipo="linea" onClick={() => { estado(entregar!, "entregado", m); setEntregar(null); toast("Venta registrada"); }}>
              {m}
            </Boton>
          ))}
        </div>
      </Modal>
    </div>
  );
}

const productoVacio = (): Producto => ({ id: uid("pr"), nombre: "", categoria: "", descripcion: "", precio: 0, foto: "", stock: null, activo: true });

function Productos({ d, admin }: { d: Datos; admin: boolean }) {
  const [q, setQ] = useState("");
  const [edit, setEdit] = useState<Producto | null>(null);
  const lista = d.productos.filter((p) => !q || (p.nombre + p.categoria).toLowerCase().includes(q.toLowerCase()));
  const cats = Array.from(new Set(lista.map((p) => p.categoria || "Otros")));
  return (
    <div>
      <div className="mb-3 flex gap-2">
        <div className="flex-1">
          <Buscador valor={q} cambiar={setQ} placeholder="Buscar producto…" />
        </div>
        {admin && (
          <Boton onClick={() => setEdit(productoVacio())}>
            <Plus size={17} /> <span className="hidden sm:inline">Producto</span>
          </Boton>
        )}
      </div>
      {cats.map((c) => (
        <div key={c} className="mb-5">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-pg-gris">{c}</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {lista
              .filter((p) => (p.categoria || "Otros") === c)
              .map((p) => (
                <button key={p.id} onClick={() => admin && setEdit(structuredClone(p))} className={cx("overflow-hidden rounded-2xl border border-pg-line bg-pg-card text-left transition", admin && "hover:border-pg-vio/60", !p.activo && "opacity-50")}>
                  <FotoProducto p={p} className="aspect-square w-full" />
                  <div className="p-3">
                    <div className="truncate text-sm font-bold">{p.nombre}</div>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="font-pgt text-lg tracking-wide text-pg-lima">{pesos(p.precio)}</span>
                      {p.stock !== null && <span className={cx("text-[11px] font-semibold", p.stock <= 3 ? "text-amber-300" : "text-pg-gris")}>{p.stock === 0 ? "Sin stock" : `Stock ${p.stock}`}</span>}
                    </div>
                    {!p.activo && <div className="mt-1 text-[11px] text-pg-gris">Oculto</div>}
                  </div>
                </button>
              ))}
          </div>
        </div>
      ))}
      {!lista.length && <Vacio icono={<Package size={28} />}>Todavía no hay productos. {admin && "Cargá el primero con “Producto”."}</Vacio>}
      {edit && <EditarProducto d={d} p={edit} cerrar={() => setEdit(null)} />}
    </div>
  );
}

function EditarProducto({ d, p: inicial, cerrar }: { d: Datos; p: Producto; cerrar: () => void }) {
  const [p, setP] = useState(inicial);
  const archivo = useRef<HTMLInputElement>(null);
  const nuevo = !d.productos.some((x) => x.id === p.id);
  const cats = Array.from(new Set(d.productos.map((x) => x.categoria).filter(Boolean)));
  const guardar = () => {
    if (!p.nombre.trim()) return toast("Poné el nombre del producto");
    cambiar((x) => {
      const i = x.productos.findIndex((y) => y.id === p.id);
      if (i >= 0) x.productos[i] = p;
      else x.productos.push(p);
    });
    toast(nuevo ? "Producto agregado" : "Producto guardado");
    cerrar();
  };
  return (
    <Modal abierto cerrar={cerrar} titulo={nuevo ? "Nuevo producto" : "Editar producto"}>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <button onClick={() => archivo.current?.click()} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-pg-line">
            <FotoProducto p={p} className="h-full w-full" />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-black/60 py-1 text-[10px] font-bold">
              <Camera size={12} /> Foto
            </span>
          </button>
          <input
            ref={archivo}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) setP({ ...p, foto: await comprimirFoto(f) });
              e.target.value = "";
            }}
          />
          <div className="flex-1 space-y-2">
            <Entrada placeholder="Nombre" value={p.nombre} onChange={(e) => setP({ ...p, nombre: e.target.value })} />
            <Entrada placeholder="Categoría (ej: Sahumerios)" list="pg-cats" value={p.categoria} onChange={(e) => setP({ ...p, categoria: e.target.value })} />
            <datalist id="pg-cats">{cats.map((c) => <option key={c} value={c} />)}</datalist>
          </div>
        </div>
        <Campo label="Descripción">
          <Area rows={2} value={p.descripcion} onChange={(e) => setP({ ...p, descripcion: e.target.value })} placeholder="Tamaño, aroma, cantidad…" />
        </Campo>
        <div className="grid grid-cols-2 gap-3">
          <Campo label="Precio">
            <Entrada inputMode="numeric" value={p.precio || ""} onChange={(e) => setP({ ...p, precio: Math.max(0, Number(e.target.value.replace(/\D/g, "")) || 0) })} />
          </Campo>
          <Campo label="Stock (vacío = no controlar)">
            <Entrada inputMode="numeric" value={p.stock ?? ""} onChange={(e) => setP({ ...p, stock: e.target.value.trim() === "" ? null : Math.max(0, Number(e.target.value.replace(/\D/g, "")) || 0) })} />
          </Campo>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={p.activo} onChange={(e) => setP({ ...p, activo: e.target.checked })} className="h-4 w-4 accent-[#a6f01e]" />
          Mostrar en la app de los socios
        </label>
        <div className="flex gap-2 pt-1">
          {!nuevo && (
            <Boton
              tipo="peligro"
              onClick={() => {
                if (!confirm(`¿Borrar “${p.nombre}”?`)) return;
                cambiar((x) => void (x.productos = x.productos.filter((y) => y.id !== p.id)));
                cerrar();
              }}
            >
              <Trash2 size={16} />
            </Boton>
          )}
          <Boton className="flex-1" onClick={guardar}>
            Guardar
          </Boton>
        </div>
      </div>
    </Modal>
  );
}

function ModalVenta({ d, profeId, abierto, cerrar }: { d: Datos; profeId: string; abierto: boolean; cerrar: () => void }) {
  const [carro, setCarro] = useState<Record<string, number>>({});
  const [socioId, setSocioId] = useState("");
  const [medio, setMedio] = useState<Medio>("Efectivo");
  const prods = d.productos.filter((p) => p.activo);
  const items: ItemPedido[] = prods.filter((p) => carro[p.id]).map((p) => ({ productoId: p.id, nombre: p.nombre, precio: p.precio, cantidad: carro[p.id] }));
  const total = items.reduce((t, i) => t + i.precio * i.cantidad, 0);
  const sumar = (id: string, n: number) => setCarro((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + n) }));
  const registrar = () => {
    cambiar((x) => {
      x.pedidos.push({ id: uid("pd"), socioId, fecha: hoy(), hora: horaAhora(), items, total, estado: "entregado", medio, nota: "", por: profeId });
      moverStock(x, items, -1);
    });
    toast(`Venta registrada · ${pesos(total)}`);
    setCarro({});
    setSocioId("");
    cerrar();
  };
  return (
    <Modal abierto={abierto} cerrar={cerrar} titulo="Venta de mostrador">
      <div className="max-h-[42vh] space-y-1.5 overflow-y-auto">
        {prods.map((p) => (
          <div key={p.id} className="flex items-center gap-3 rounded-xl bg-pg-card2 p-2">
            <FotoProducto p={p} className="h-11 w-11 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold">{p.nombre}</div>
              <div className="text-xs text-pg-gris">{pesos(p.precio)}{p.stock !== null && ` · stock ${p.stock}`}</div>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => sumar(p.id, -1)} className="grid h-8 w-8 place-items-center rounded-lg bg-white/5"><Minus size={14} /></button>
              <span className="w-6 text-center text-sm font-bold">{carro[p.id] ?? 0}</span>
              <button onClick={() => sumar(p.id, 1)} className="grid h-8 w-8 place-items-center rounded-lg bg-pg-vio/30"><Plus size={14} /></button>
            </div>
          </div>
        ))}
        {!prods.length && <Vacio>Primero cargá productos.</Vacio>}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Campo label="Socio (opcional)">
          <Lista value={socioId} onChange={(e) => setSocioId(e.target.value)}>
            <option value="">Sin socio</option>
            {d.socios.filter((s) => !s.baja).sort((a, b) => nombreCompleto(a).localeCompare(nombreCompleto(b))).map((s) => (
              <option key={s.id} value={s.id}>{nombreCompleto(s)}</option>
            ))}
          </Lista>
        </Campo>
        <Campo label="Medio de pago">
          <Lista value={medio} onChange={(e) => setMedio(e.target.value as Medio)}>
            {MEDIOS.map((m) => <option key={m}>{m}</option>)}
          </Lista>
        </Campo>
      </div>
      <Boton className="mt-4 w-full" disabled={!items.length} onClick={registrar}>
        Registrar venta {total > 0 && `· ${pesos(total)}`}
      </Boton>
    </Modal>
  );
}
