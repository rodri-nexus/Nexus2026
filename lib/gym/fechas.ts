// Fechas en hora local, como texto AAAA-MM-DD (así se comparan y se guardan sin líos de zona horaria).

const p2 = (n: number) => String(n).padStart(2, "0");

export const aTexto = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const deTexto = (s: string) => {
  const [a, m, d] = s.split("-").map(Number);
  return new Date(a, m - 1, d || 1);
};
export const hoy = () => aTexto(new Date());
export const horaAhora = () => {
  const d = new Date();
  return `${p2(d.getHours())}:${p2(d.getMinutes())}`;
};
export const sumarDias = (s: string, n: number) => {
  const d = deTexto(s);
  d.setDate(d.getDate() + n);
  return aTexto(d);
};
export const diasEntre = (a: string, b: string) => Math.round((deTexto(b).getTime() - deTexto(a).getTime()) / 864e5);

export const periodoDe = (s: string) => s.slice(0, 7);
export const periodoActual = () => periodoDe(hoy());
export const sumarMeses = (periodo: string, n: number) => {
  const [a, m] = periodo.split("-").map(Number);
  const d = new Date(a, m - 1 + n, 1);
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}`;
};
export const mesesEntre = (a: string, b: string) => {
  const [a1, m1] = a.split("-").map(Number);
  const [a2, m2] = b.split("-").map(Number);
  return (a2 - a1) * 12 + (m2 - m1);
};

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MESES_C = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
export const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
export const DIAS_C = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export const nombreMes = (periodo: string, corto = false) => {
  const m = Number(periodo.slice(5, 7)) - 1;
  return corto ? MESES_C[m] : MESES[m];
};
export const fechaLarga = (s: string) => {
  const d = deTexto(s);
  return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}`;
};
export const fechaCorta = (s: string) => {
  const d = deTexto(s);
  return `${d.getDate()} ${MESES_C[d.getMonth()]}`;
};
export const fechaNum = (s: string) => {
  const d = deTexto(s);
  return `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${String(d.getFullYear()).slice(2)}`;
};
// Día de la semana 1 (lunes) … 7 (domingo)
export const diaSemana = (s: string) => {
  const d = deTexto(s).getDay();
  return d === 0 ? 7 : d;
};
// Fecha del próximo día de la semana pedido (hoy incluido)
export const proximoDia = (dia: number, desde = hoy()) => {
  const actual = diaSemana(desde);
  return sumarDias(desde, (dia - actual + 7) % 7);
};
export const edad = (nacimiento: string) => {
  const h = new Date();
  const n = deTexto(nacimiento);
  let e = h.getFullYear() - n.getFullYear();
  if (h.getMonth() < n.getMonth() || (h.getMonth() === n.getMonth() && h.getDate() < n.getDate())) e--;
  return e;
};

export const pesos = (n: number) => "$" + Math.round(n).toLocaleString("es-AR");
export const pesosCorto = (n: number) =>
  n >= 1e6 ? "$" + (n / 1e6).toLocaleString("es-AR", { maximumFractionDigits: 2 }) + "M" : n >= 1e3 ? "$" + Math.round(n / 1e3) + "K" : pesos(n);
