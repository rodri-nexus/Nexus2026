// App de gestión para Power Gym (demo privada en nevux.ar/app-gym).
// Los datos viven en el navegador (localStorage) mientras sea una demo. Para usarla de verdad,
// store.ts se conecta a una base de datos sin tocar las pantallas.

export type Rol = "admin" | "profe";

export type Profe = {
  id: string;
  nombre: string;
  corto: string;
  foto: string;
  especialidad: string;
  rol: Rol;
};

export type GrupoPlan = "Asistencia personalizada" | "Resistencia grupal" | "Pase libre" | "Otros";

export type Plan = {
  id: string;
  nombre: string;
  grupo: GrupoPlan;
  veces: number | null; // veces por semana (null: por clase o sin límite)
  precio: number;
  profeId?: string;
  activo: boolean;
};

export type Socio = {
  id: string;
  nombre: string;
  apellido: string;
  dni: string;
  tel: string;
  email: string;
  nacimiento: string; // AAAA-MM-DD
  alta: string; // AAAA-MM-DD
  planId: string;
  profeId?: string;
  objetivo: string;
  notas: string;
  salud: string; // lesiones o indicaciones médicas
  baja?: string; // AAAA-MM-DD si se dio de baja
};

export type Medio = "Efectivo" | "Transferencia" | "Mercado Pago";

export type Pago = {
  id: string;
  socioId: string;
  fecha: string; // AAAA-MM-DD
  periodo: string; // AAAA-MM (mes que cubre)
  concepto: string;
  monto: number;
  recargo: number; // porcentaje aplicado
  medio: Medio;
  por: string; // id del profe que lo registró
};

export type Ingreso = { id: string; socioId: string; fecha: string; hora: string };

export type Clase = {
  id: string;
  nombre: string;
  dia: number; // 1 lunes … 6 sábado
  hora: string; // HH:MM
  duracion: number; // minutos
  profeId: string;
  cupo: number;
  color: "vio" | "lima" | "rosa" | "cian";
};

export type Reserva = { id: string; claseId: string; socioId: string; fecha: string };

export type GrupoMuscular = "Piernas" | "Glúteos" | "Espalda" | "Pecho" | "Hombros" | "Brazos" | "Core" | "Cardio";

export type Ejercicio = {
  id: string;
  nombre: string;
  grupo: GrupoMuscular;
  equipo: string;
  indicaciones: string;
  video: string; // link propio (YouTube/Instagram); vacío: se busca en YouTube
};

export type ItemRutina = {
  ejercicioId: string;
  series: number;
  reps: string;
  descanso: number; // segundos
  carga: string;
  nota: string;
};

export type DiaRutina = { nombre: string; items: ItemRutina[] };

export type Rutina = {
  id: string;
  nombre: string;
  tipo: "general" | "personalizada";
  socioId?: string; // personalizada: de quién es
  baseId?: string; // si se copió de una general
  objetivo: string;
  nivel: "Inicial" | "Intermedio" | "Avanzado";
  dias: DiaRutina[];
  creada: string;
  autor: string;
  vence?: string; // las planificaciones son bimestrales
};

export type Asignacion = { socioId: string; rutinaId: string; desde: string };

export type Serie = { ejercicioId: string; kg: number; reps: number };

export type Registro = { id: string; socioId: string; rutinaId: string; dia: number; fecha: string; series: Serie[] };

export type Evaluacion = {
  id: string;
  socioId: string;
  fecha: string;
  peso: number;
  grasa: number | null;
  cintura: number | null;
  cadera: number | null;
  brazo: number | null;
  muslo: number | null;
  nota: string;
};

export type Aviso = { id: string; fecha: string; titulo: string; texto: string; fijado: boolean };

export type Ajustes = {
  gimnasio: string;
  ciudad: string;
  whatsapp: string; // número del gimnasio, para los mensajes que mandan los socios
  alias: string; // alias para transferencias
  diaLimite: number; // la cuota se paga del 1 al diaLimite
  recargo1: { desde: number; hasta: number; pct: number };
  recargo2: { desde: number; pct: number };
  diasRiesgo: number; // días sin venir para marcar "en riesgo"
};

export type Datos = {
  version: number;
  ajustes: Ajustes;
  profes: Profe[];
  planes: Plan[];
  socios: Socio[];
  pagos: Pago[];
  ingresos: Ingreso[];
  clases: Clase[];
  reservas: Reserva[];
  ejercicios: Ejercicio[];
  rutinas: Rutina[];
  asignaciones: Asignacion[];
  registros: Registro[];
  evaluaciones: Evaluacion[];
  avisos: Aviso[];
};
